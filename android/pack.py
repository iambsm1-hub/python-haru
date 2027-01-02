"""학습 화면 파일을 하나로 묶습니다: python3 pack.py 저장할곳"""
import json, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
names = ["index.html", "lessons.js", "more.js", "missions.js", "more-missions.js", "adv.js", "pro.js", "work.js", "deep.js", "gen.js", "code-gen.js", "blocks.js", "words.js", "walk.js", "fig.js", "news.js", "game.js", "font.js", "runner.js"]
pathlib.Path(sys.argv[1]).write_text(json.dumps({n: (root / n).read_text("utf-8") for n in names}, ensure_ascii=False), "utf-8")
