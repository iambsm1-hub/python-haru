// 파이썬 실행기(Web Worker): 화면과 분리된 곳에서 사용자의 코드를 실행합니다.
// 화면 → {id, code, stdin, calls, walk(한 줄씩 기록할지)}   실행기 → {ready} / {progress} / {id, ...결과}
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
import sys, json, re, types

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

class _Enough(BaseException):
    pass

def _peek(v, deep=0):
    try:
        kind = {list: "리스트", tuple: "튜플", dict: "딕셔너리", set: "집합", str: "글자"}.get(type(v))
        if kind and len(v) > 40:
            return f"{kind} (값 {len(v)}개)"
        mine = type(v).__module__ == "__main__" and " at 0x" in repr(v)
        if mine and deep < 2:
            return type(v).__name__ + "(" + ", ".join(k + "=" + _peek(x, deep + 1) for k, x in vars(v).items()) + ")"
        r = re.sub(r"<(?:__main__[.])?([^ <>]+)(?: [^<>]*(?:<[^<>]*>)?[^<>]*)? at 0x[0-9a-f]+>", r"<\\1>", repr(v))
    except BaseException:
        r = "<" + type(v).__name__ + ">"
    return r if len(r) <= 160 else r[:160] + "…"

# 한 줄을 실행할 때마다 변수와 출력을 적어 둡니다. 300걸음까지만 봅니다.
def _tracer(out, steps):
    now, bad = [0], [False]
    hide = (types.ModuleType, types.FunctionType, types.BuiltinFunctionType, type)

    def ours(f):
        c = f.f_code
        return c.co_filename == "main.py" and (c.co_name == "<module>" or c.co_flags & 1 and c.co_name[0] != "<")

    def up(f):
        while f and not ours(f):
            f = f.f_back
        return f

    def rows(f):
        return [[k, _peek(v)] for k, v in list(f.f_locals.items())
                if k[:2] != "__" and k != "input" and not isinstance(v, hide) and not hasattr(v, "cache_info")]

    def done(f, note=""):
        if not now[0]:
            return
        stack, line, now[0] = [], now[0], 0
        while f:
            stack.append([f.f_code.co_name, rows(f)])
            f = up(f.f_back)
        steps.append([line, stack[::-1], sum(map(len, out.show)), note])
        if len(steps) >= 300:
            raise _Enough()

    def trace(f, event, arg):
        if not ours(f):
            return None
        if event == "call":
            bad[0] = False
            if f.f_code.co_name != "<module>":
                done(f, "call")
        elif event == "line":
            bad[0] = False
            done(f)
            now[0] = f.f_lineno
        elif event == "return":
            if not bad[0]:
                top = f.f_code.co_name == "<module>"
                done(f, "" if top else "end" if arg is None else ["r", _peek(arg)])
                back = up(f.f_back)
                now[0] = back.f_lineno if back else 0
        elif event == "exception" and not issubclass(arg[0], (StopIteration, GeneratorExit, _Enough)):
            done(f, ["e", arg[0].__name__])
            bad[0] = True
        return trace
    return trace

def _run(src, stdin, calls, walk=False):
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
        prog = compile(src, "main.py", "exec")
        if walk:
            res["steps"] = []
            sys.settrace(_tracer(out, res["steps"]))
        try:
            exec(prog, g)
        finally:
            sys.settrace(None)
        for c in json.loads(calls):
            res["values"].append(repr(eval(c, g)))
    except _Enough:
        res["more"] = True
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
  if (run) postMessage({id: d.id, ...JSON.parse(run(d.code, d.stdin || '', JSON.stringify(d.calls || []), !!d.walk))});
};
