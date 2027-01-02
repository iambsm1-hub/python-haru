# "다음 줄 고르기"의 틀린 보기가 정말 통과하지 못하는지 실제 파이썬으로 확인합니다: blocks.py 자료.json [bad.json: 통과해 버리는 보기를 적을 곳]
import json, sys, io, contextlib, os, tempfile, warnings, builtins
from multiprocessing import Pool
warnings.simplefilter("ignore")
tidy = lambda t: "\n".join(l.rstrip() for l in t.split("\n")).strip()
class Stop(BaseException): pass
def passes(src, T, lim=20000):
    try: prog = compile(src, "<b>", "exec")
    except Exception: return False
    for t in T:
        n = [0]
        def tr(f, e, a):
            if f.f_code.co_filename != "<b>": return None
            n[0] += 1
            if n[0] > lim: raise Stop
            return tr
        L = iter(t.get("i", "").split("\n")); buf = io.StringIO()
        def inp(p=""):
            buf.write(str(p))
            try: return next(L)
            except StopIteration: raise EOFError
        g = {"__name__": "__main__", "__builtins__": {**vars(builtins), "input": inp}}
        try:
            with contextlib.redirect_stdout(buf):
                sys.settrace(tr)
                exec(prog, g)
                v = repr(eval(compile(t["x"], "<b>", "eval"), g)) if "x" in t else None
        except BaseException: return False
        finally: sys.settrace(None)
        if "x" in t:
            if v != t["v"]: return False
        elif tidy(buf.getvalue()).replace("\n", "") != tidy(t["o"]).replace("\n", ""): return False
    return True
def one(m):
    os.chdir(tempfile.mkdtemp()); bad = []; a = m["a"]
    if not passes("\n".join(a), m["T"], 300000): return m["k"], "정답이 통과하지 않음", len(m["ask"])
    small = [len(C) for i, C in m["ask"] if len(C) < 1]
    for i, C in m["ask"]:
        pad = a[i][:len(a[i]) - len(a[i].lstrip())]
        for name, l in C:
            tries = [a[:i] + [pad + l] + a[i + 1:]]
            if name[0] == "l" and int(name[1:]) > i:   # 그 줄을 먼저 쓰고 나머지를 이어 써도 되는 경우
                j = int(name[1:]); tries.append(a[:i] + [a[j]] + a[i:j] + a[j + 1:])
            if any(passes("\n".join(t), m["T"]) for t in tries): bad.append((i, name, l))
    return m["k"], bad, small
if __name__ == "__main__":
    M = json.load(open(sys.argv[1])); B = {}; err = 0; n = sum(len(C) for m in M for _, C in m["ask"])
    with Pool(4) as p:
        for k, bad, small in p.imap_unordered(one, M, 4):
            if isinstance(bad, str): print("실패", k, bad); err += 1; continue
            if small: print("실패", k, "틀린 보기가 없음"); err += 1
            for i, name, l in bad:
                B.setdefault(k, {}).setdefault(str(i), [])
                if name not in B[k][str(i)]: B[k][str(i)].append(name)
                if len(sys.argv) < 3: print("실패 통과하는 보기", k, i + 1, l); err += 1
    print("코딩 보기", len(M), "문제", n, "개")
    if len(sys.argv) > 2: json.dump(B, open(sys.argv[2], "w"), separators=(",", ":")); print({k: len(v) for k, v in B.items()})
    print("실패", err); sys.exit(1 if err else 0)
