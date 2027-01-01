// 파이썬 실행기(Web Worker): 화면과 분리된 곳에서 사용자의 코드를 실행합니다.
// 화면 → {id, code, stdin, calls}   실행기 → {ready} / {progress} / {id, ...결과}
importScripts('py/pyodide.js');

// 1) 내려받은 양을 세어 화면에 진행률로 알려 줍니다.
const TOTAL = 13e6, realFetch = self.fetch.bind(self);
let got = 0;
self.fetch = async (...a) => {
  const r = await realFetch(...a);
  if (!r.ok || !r.body || typeof TransformStream === 'undefined') return r;
  const count = new TransformStream({transform(chunk, c) {
    got += chunk.byteLength;
    postMessage({progress: Math.min(99, Math.round(got / TOTAL * 100))});
    c.enqueue(chunk);
  }});
  return new Response(r.body.pipeThrough(count), {status: r.status, headers: r.headers});
};

// 2) 표준 라이브러리 소스(stdlib.json)를 파이썬이 읽는 묶음 파일로 조립합니다.
function crc32(b) {
  if (!crc32.t) crc32.t = Uint32Array.from({length: 256}, (_, n) => {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
    return n >>> 0;
  });
  let c = ~0;
  for (let i = 0; i < b.length; i++) c = crc32.t[(c ^ b[i]) & 255] ^ (c >>> 8);
  return ~c >>> 0;
}
function bundle(files) {
  const enc = new TextEncoder(), out = [], dir = [];
  let at = 0, dirSize = 0, n = 0;
  for (const [name, text] of Object.entries(files)) {
    const nm = enc.encode(name), data = enc.encode(text), crc = crc32(data);
    const head = (size, sig, skip) => {
      const v = new DataView(new ArrayBuffer(size));
      v.setUint32(0, sig, true);
      let o = 4 + skip;                                  // 묶음 목록에는 버전 칸이 하나 더 있습니다
      if (skip) v.setUint16(4, 20, true);
      v.setUint16(o, 20, true);
      v.setUint16(o + 8, 0x21, true);                    // 날짜: 1980-01-01
      v.setUint32(o + 10, crc, true);
      v.setUint32(o + 14, data.length, true);
      v.setUint32(o + 18, data.length, true);
      v.setUint16(o + 22, nm.length, true);
      return v;
    };
    out.push(new Uint8Array(head(30, 0x04034b50, 0).buffer), nm, data);
    const d = head(46, 0x02014b50, 2);
    d.setUint32(42, at, true);
    dir.push(new Uint8Array(d.buffer), nm);
    at += 30 + nm.length + data.length;
    dirSize += 46 + nm.length;
    n++;
  }
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true);
  e.setUint16(8, n, true);
  e.setUint16(10, n, true);
  e.setUint32(12, dirSize, true);
  e.setUint32(16, at, true);
  return new Blob([...out, ...dir, new Uint8Array(e.buffer)]);
}

// 3) 코드를 실행하고 출력, 에러, 채점용 값을 모으는 파이썬 함수입니다.
const HARNESS = `
import sys, json

class _TooLong(BaseException):
    pass

class _Out:
    encoding = "utf-8"
    def __init__(self):
        self.show, self.only, self.size = [], [], 0
    def write(self, s):
        self.show.append(s)
        self.only.append(s)
        self.size += len(s)
        if self.size > 20000:
            raise _TooLong()
        return len(s)
    def flush(self):
        pass
    def isatty(self):
        return False

def _run(src, stdin, calls):
    out, lines = _Out(), stdin.split("\\n") if stdin else []
    res = {"values": [], "err": None}

    def _input(prompt=""):
        out.show.append(str(prompt))
        if not lines:
            raise EOFError("no input")
        v = lines.pop(0)
        out.show.append(v + "\\n")
        return v

    g = {"__name__": "__main__", "input": _input}
    old = sys.stdout, sys.stderr
    sys.stdout = sys.stderr = out
    try:
        exec(compile(src, "main.py", "exec"), g)
        for c in json.loads(calls):
            res["values"].append(repr(eval(c, g)))
    except _TooLong:
        res["err"] = {"type": "TooLong", "msg": "", "line": 0}
    except SystemExit:
        pass
    except BaseException as e:
        line, tb = 0, e.__traceback__
        while tb:
            if tb.tb_frame.f_code.co_filename == "main.py":
                line = tb.tb_lineno
            tb = tb.tb_next
        if isinstance(e, SyntaxError) and e.filename == "main.py":
            line = e.lineno or 0
        msg = e.msg if isinstance(e, SyntaxError) else str(e)
        res["err"] = {"type": type(e).__name__, "msg": str(msg), "line": line}
    finally:
        sys.stdout, sys.stderr = old
    res["show"] = "".join(out.show)[:20000]
    res["out"] = "".join(out.only)[:20000]
    return json.dumps(res)
`;

let run;
const boot = (async () => {
  const base = new URL('py/', self.location.href).href;
  const r = await fetch(base + 'stdlib.json');
  if (!r.ok) throw new Error('stdlib ' + r.status);
  const lib = URL.createObjectURL(bundle(await r.json()));
  const py = await loadPyodide({indexURL: base, stdLibURL: lib});
  URL.revokeObjectURL(lib);
  py.runPython(HARNESS);
  run = py.globals.get('_run');
  postMessage({ready: true});
})().catch(e => postMessage({failed: String(e?.message || e)}));

self.onmessage = async ({data: d}) => {
  await boot;
  if (run) postMessage({id: d.id, ...JSON.parse(run(d.code, d.stdin || '', JSON.stringify(d.calls || [])))});
};
