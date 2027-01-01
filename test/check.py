"""dump.js가 내보낸 문제의 답을 진짜 파이썬으로 확인합니다: python check.py 파일 (pandas, numpy, matplotlib, openpyxl, scikit-learn 필요)"""
import collections, contextlib, io, itertools, json, os, sys, tempfile, threading
import logging, matplotlib; matplotlib.use("Agg"); logging.getLogger("matplotlib.font_manager").disabled = True
import matplotlib.pyplot as plt
plt.show = lambda *a, **k: None
data = json.load(open(sys.argv[1], encoding="utf-8")); os.chdir(tempfile.mkdtemp())
tidy = lambda t: "\n".join(l.rstrip() for l in t.split("\n")).strip()
fail = []; tried = collections.Counter()
class Stop(Exception): pass
def run(code):
    buf, n = io.StringIO(), [0]
    def trace(f, e, a):                      # 끝나지 않는 코드 멈추기
        n[0] += 1
        if n[0] > 300000: raise Stop
        return trace
    try:
        prog = compile(code, "<q>", "exec")
        with contextlib.redirect_stdout(buf):
            g = {"__name__": "__main__"}
            if any(m in code for m in ("pandas", "numpy", "matplotlib", "openpyxl", "sklearn", "asyncio")): exec(prog, g)
            else:
                sys.settrace(trace)
                try: exec(prog, g)
                finally: sys.settrace(None)
        return tidy(buf.getvalue()), None
    except BaseException as e:
        return tidy(buf.getvalue()), type(e).__name__
def check(q):
    bad = lambda m: fail.append(f"{q['id']} {m} :: " + " | ".join(q["c"]))
    if len(q["c"]) != len(q["e"]): bad(f"해설 수 {len(q['c'])}/{len(q['e'])}")
    if any("undefined" in str(x) or "NaN" in str(x) for x in [*q["c"], *q["e"], *q.get("o", []), q.get("r")]): bad("undefined/NaN")
    if "o" in q and (len(set(map(str, q["o"]))) != 4 or len({tidy(str(x)) for x in q["o"]}) != 4): bad(f"보기 겹침 {q['o']}")
    if q.get("x"): return
    code = "\n".join(q["c"])
    if q["t"] == "read":
        out, err = run(code)
        if out != tidy(q["o"][0]) or err: bad(f"답 {q['o'][0]!r} 실제 {out!r} {err}")
    elif q["t"] == "fill":
        for i, o in enumerate(q["o"]):
            out, err = run(code.replace("___", o))
            if (not err and out == tidy(q["r"])) != (i == 0): bad(f"보기 {o!r} → {out!r} {err}")
    elif q["t"] == "order":
        out, err = run(code)
        if out != tidy(q["r"]) or err: bad(f"{out!r} {err}")
        tried[q["id"].rsplit(":", 1)[0]] += 1
        if not q.get("g") or tried[q["id"].rsplit(":", 1)[0]] <= 5:          # 결과가 같은 다른 순서 찾기
            L, want = q["c"], set()
            for p in itertools.permutations(range(len(L))):
                if [L[i] for i in p] != L and run("\n".join(L[i] for i in p)) == (tidy(q["r"]), None): want.add(",".join(map(str, p)))
            if want != set(q.get("alt", [])): bad(f"다른 정답 {sorted(want)}")
    else:
        c = list(q["c"]); c[q["b"]] = q["f"]; before, e0 = run(code); after, e1 = run("\n".join(c))
        if e1 or (before == after and not e0): bad(f"고친 코드 {after!r} {e1}")
def solve(code, t):                          # 코딩 문제: 입력을 넣거나 함수를 불러 결과를 얻습니다
    buf, rows = io.StringIO(), t.get("i", "").split("\n"); g = {"__name__": "__main__", "input": lambda p="": rows.pop(0)}; n = [0]
    def trace(f, e, a):
        n[0] += 1
        if n[0] > 300000: raise Stop
        return trace
    try:
        prog = compile(code, "<m>", "exec")
        with contextlib.redirect_stdout(buf):
            sys.settrace(trace)
            try:
                exec(prog, g)
                if "x" in t: return repr(eval(t["x"], g))
            finally: sys.settrace(None)
        return tidy(buf.getvalue())
    except BaseException as e: return "에러 " + type(e).__name__ + " " + str(e)
import re
for c, a, x, g, y, why in data["oops"]:                       # 실무·심화의 자주 하는 실수
    out, err = run(a)
    if (err != x) if re.fullmatch(r"\w+Error", x) else (err or out != x): fail.append(f"실수 {c}장 {x!r} 실제 {out!r} {err} :: {a}")
    out, err = run(g)
    if err or out != y: fail.append(f"실수 고침 {c}장 {out!r} {err} :: {g}")
for m in data["mk"]:
    want = [t.get("v", tidy(t.get("o", ""))) for t in m["T"]]; code = "\n".join(m["a"])
    for t, w in zip(m["T"], want):
        got = solve(code, t)
        if got != w: fail.append(f"{m['id']} {t} 실제 {got!r}")
    if all(solve(m["s"], t) == w for t, w in zip(m["T"], want)): fail.append(m["id"] + " 처음 코드가 통과")
    if len(m["a"]) != len(m["e"]): fail.append(f"{m['id']} 해설 수")
    if not all(re.search(p, code) for p, _ in m.get("need", [])): fail.append(m["id"] + " 모범 답안이 need에 걸림")
    if re.search("undefined|NaN", json.dumps(m, ensure_ascii=False)): fail.append(m["id"] + " undefined/NaN")
print("생성 코딩 문제", len(data["mk"]), "틀", len({m["id"].split(":")[1] for m in data["mk"]}), "서로 다른 문제", len({json.dumps([m["q"], m["T"]]) for m in data["mk"]}))
for q in data["out"] + data["bank"] + data["order"]: check(q)
for c in data["ch"]:
    for kind, rows in (("개념", c["l"]), ("실습", c.get("pr", []))):
        for r in rows:
            if len(r) > 4 and r[4]: continue           # 명령어나 단축키처럼 실행하지 않는 것
            out, err = run(r[2])
            if out != tidy(r[3]) or err: fail.append(f"{c['n']} {kind} {r[0]}: {out!r} {err}")
short = [f"{k}({ch}장) {n}개" for k, ch, n, bad in data["info"] if n < 50]
print("생성", len(data["out"]), "틀", len(data["info"]), "실무 퀴즈", len(data["bank"]), "가짓수 적은 틀:", ", ".join(short) or "없음")
print("단원별 틀", dict(collections.Counter(i[1] for i in data["info"])))
print("실패", len(fail)); print("\n".join(fail[:30])); sys.exit(bool(fail))
