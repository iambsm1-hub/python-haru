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
# 게임: 로봇과 그림은 고를 수 있는 모든 경우를, 나머지는 정답을 진짜 파이썬으로 확인합니다
class Found(Exception): pass
def robot(code, m):
    p = next([x, y] for y, r in enumerate(m) for x, k in enumerate(r) if k == "S"); D = {"right": (1, 0), "left": (-1, 0), "up": (0, -1), "down": (0, 1)}; n = [0]
    def rock(d):
        n[0] += 1
        if n[0] > 500: raise Stop
        x, y = p[0] + D[d][0], p[1] + D[d][1]; return not (0 <= y < len(m) and 0 <= x < len(m[0])) or m[y][x] == "#"
    star = lambda: m[p[1]][p[0]] == "G"
    def go(d):
        def f():
            if rock(d): raise Stop
            p[0] += D[d][0]; p[1] += D[d][1]
            if star(): raise Found
        return f
    try: exec(code, {**{d: go(d) for d in D}, "rock": rock, "star": star})
    except Found: return True
    except Stop: return False
    return star()
G = data["game"]
for k in ("bot", "art"):
    for i in {x["i"] for x in G[k]}:
        L = [x for x in G[k] if x["i"] == i]; want = next(x for x in L if x["ans"])
        win = [x["win"] if k == "bot" else x["o"] == want["o"] for x in L]
        if not (win[L.index(want)] and not all(win)): fail.append(f"게임 {k} {i + 1}판")
for x in G["bot"]:
    if robot(x["c"], x["m"]) != x["win"]: fail.append(f"로봇 {x['i'] + 1}판 {x['win']} :: {x['c']}")
for x in G["art"] + G["line"]:
    out, err = run(x["c"]); o = x["o"]
    if err or out != tidy("\n".join(o) if isinstance(o, list) else o): fail.append(f"게임 코드 {out!r} {err} :: {x['c']}")
for q in G["bug"]:
    for src, o in ((q["c"], q["x"]), (q["c"][:q["b"]] + [q["f"]] + q["c"][q["b"] + 1:], q["y"])):
        out, err = run("\n".join(src))
        if o is None or not (o == err or (o.endswith("…") and out.startswith(o[:-1].strip())) or (not err and out == tidy(o)) or "function" in out and o == "함수 정보가 나옴"): fail.append(f"버그 {q.get('id', '')} {o!r} 실제 {out[:80]!r} {err} :: {src}")
for p in G["box"]:
    if re.search("undefined|NaN|\\(를\\)|\\(는\\)", json.dumps(p, ensure_ascii=False)) or any(len({s[2], *s[3]}) != len(s[3]) + 1 for s in p["s"]): fail.append(f"상자 보기 {p}")
    seen, g, last = [], {}, [None]
    def tr(f, e, a):
        if f.f_code.co_filename != "<box>" or f.f_code.co_name != "<module>": return None
        if last[0] is not None and e in ("line", "return"): seen.append((last[0], {k: repr(v) for k, v in f.f_locals.items() if k[:2] != "__"}))
        if e == "line": last[0] = f.f_lineno - 1
        return tr
    prog = compile("\n".join(p["c"]), "<box>", "exec"); sys.settrace(tr)
    try: exec(prog, g)
    finally: sys.settrace(None)
    at = 0
    for l, v, val, wrong, why in p["s"]:
        ok = lambda s: s[0] == l and (str(eval(v[1:], {k: eval(x) for k, x in s[1].items() if k != "f"})) if v[0] == "?" else s[1].get(v)) == val
        while at < len(seen) and not ok(seen[at]): at += 1
        if at == len(seen): fail.append(f"상자 값 {v}={val} :: {p['c']}"); break
        at += 1
print("게임 로봇", len(G["bot"]), "그림", len(G["art"]), "한 줄", len(G["line"]), "상자", len(G["box"]), "버그", len(G["bug"]))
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
