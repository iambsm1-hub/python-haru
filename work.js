// 26장~33장(실무): VS Code, pip, 외부 라이브러리. 앱 안에서는 실행할 수 없어 PC에서 따라 합니다.
// l과 pr의 한 줄: [제목, 설명, 코드나 명령, 결과, 1이면 실행하지 않는 글]. 퀴즈의 x:1은 실행하지 않는 문제
const WORK=CH.length;
CH.push(
{n:'VS Code 시작하기',d:'PC에서 파이썬을 쓰는 작업실',l:[
 ['VS Code는 코드 편집기','글을 쓰는 한글이나 워드처럼, 코드를 쓰는 무료 프로그램입니다. 파이썬을 실행하는 것은 따로 설치한 파이썬이고, VS Code는 그것을 불러 씁니다. 그래서 둘 다 설치해야 합니다.','1. python.org 에서 Python 설치\n2. code.visualstudio.com 에서 VS Code 설치\n3. VS Code 왼쪽 네모 아이콘(확장)에서\n   Microsoft의 "Python" 설치','',1],
 ['폴더를 열고 파일을 만듭니다','파일 하나가 아니라 폴더를 여는 것이 기본입니다. 파일 > 폴더 열기로 연습 폴더를 열고, 이름이 .py로 끝나는 파일을 만듭니다. 오른쪽 위 세모(▷)를 누르면 실행되고 아래 터미널에 결과가 나옵니다.','print("첫 실행")','첫 실행'],
 ['인터프리터는 "어느 파이썬으로 실행할지"','PC에 파이썬이 여러 개일 수 있습니다. 명령 팔레트(Ctrl+Shift+P)에서 Python: Select Interpreter를 골라 정합니다. 설치한 라이브러리를 못 찾을 때 가장 먼저 볼 곳입니다.','import sys\nprint(sys.version_info.major)','3'],
 ['손에 익히면 빨라지는 단축키','맥은 Ctrl 대신 Cmd를 씁니다. 단, 터미널 열기는 맥에서도 Ctrl입니다.','Ctrl+Shift+P  명령 팔레트\nCtrl+`        터미널\nCtrl+/        주석\nF2            이름 바꾸기\nAlt+↑↓        줄 옮기기','',1],
 ['디버거로 한 줄씩 멈춰 봅니다','줄 번호 왼쪽을 누르거나 F9를 누르면 빨간 점(중단점)이 생깁니다. F5로 실행하면 그 줄에서 멈추고, 왼쪽에 변수의 값이 보입니다.','F9    중단점 만들기\nF5    디버깅 시작, 계속\nF10   한 줄 실행\nF11   함수 안으로 들어가기','',1]],
 pr:[['설치하고 첫 실행','python.org에서 파이썬을 설치합니다. 설치 화면에 "Add python.exe to PATH"가 보이면 꼭 체크하세요. 그다음 VS Code와 Python 확장을 설치하고, hello.py를 만들어 아래 코드를 실행합니다.','name = "파이썬"\nfor i in range(3):\n    print(i + 1, name)','1 파이썬\n2 파이썬\n3 파이썬'],
  ['터미널에서 직접 실행','Ctrl+` 로 터미널을 열고 아래를 입력합니다. 맥은 python 대신 python3을 쓰세요. 버전과 실행 결과가 나오면 성공입니다.','python --version\npython hello.py','',1],
  ['디버거로 값 지켜보기','아래 코드에서 total += n 줄에 F9로 중단점을 만들고 F5를 누르세요. F10을 누를 때마다 왼쪽의 total이 어떻게 바뀌는지 봅니다.','total = 0\nfor n in [10, 20, 30]:\n    total += n\nprint(total)','60']]},
{n:'pip와 가상환경',d:'남이 만든 도구를 안전하게 쓰기',l:[
 ['pip는 라이브러리 설치 도구','전 세계 사람들이 만든 라이브러리는 PyPI라는 곳에 모여 있습니다. pip가 거기서 내려받아 설치합니다. python -m pip로 쓰면 "지금 쓰는 그 파이썬"에 정확히 설치됩니다.','python -m pip install pandas\npython -m pip list\npython -m pip install --upgrade pandas\npython -m pip uninstall pandas','',1],
 ['가상환경은 프로젝트마다의 도구 상자','프로젝트마다 필요한 버전이 다를 수 있습니다. 폴더마다 .venv라는 도구 상자를 따로 만들면 서로 섞이지 않습니다.','python -m venv .venv\n\n윈도우   .venv\\Scripts\\activate\n맥      source .venv/bin/activate','',1],
 ['앞에 (.venv)가 보이면 켜진 것','켜진 상태에서 설치하면 그 폴더 안에만 들어갑니다. 끌 때는 deactivate를 입력합니다. VS Code에서는 Python: Create Environment 명령으로 만들 수도 있습니다.','(.venv) C:\\study> python -m pip install pandas','',1],
 ['requirements.txt는 준비물 목록','설치한 라이브러리와 버전을 파일로 적어 두면, 다른 PC에서 한 번에 똑같이 설치할 수 있습니다.','python -m pip freeze > requirements.txt\npython -m pip install -r requirements.txt','',1]],
 pr:[['연습용 가상환경 만들기','VS Code로 연습 폴더를 열고 터미널에 입력합니다. 윈도우 PowerShell에서 "스크립트를 실행할 수 없습니다"가 나오면 명령 팔레트의 Python: Create Environment로 만들면 됩니다. 그다음 Select Interpreter에서 .venv를 고릅니다.','python -m venv .venv\n.venv\\Scripts\\activate','',1],
  ['도구 세 개 설치하기','다음 단원들에서 쓸 도구입니다. 인터넷이 필요하고 몇 분 걸릴 수 있습니다.','python -m pip install numpy pandas matplotlib','',1],
  ['잘 설치됐는지 확인','새 파일에서 실행합니다. ModuleNotFoundError가 나오면 VS Code 오른쪽 아래에 .venv가 선택돼 있는지 보세요.','import numpy, pandas, matplotlib\nprint("준비 끝")','준비 끝']]},
{n:'NumPy 배열',d:'숫자 묶음을 한 번에 계산하기',l:[
 ['배열은 반복문 없이 계산합니다','리스트에 * 2를 하면 두 번 이어 붙지만, 배열은 모든 칸이 두 배가 됩니다. 데이터가 많을 때 훨씬 빠릅니다.','import numpy as np\na = np.array([1, 2, 3])\nprint(a * 2)\nprint([1, 2, 3] * 2)','[2 4 6]\n[1, 2, 3, 1, 2, 3]'],
 ['조건으로 골라냅니다','비교하면 True와 False의 배열이 나오고, 그것을 대괄호에 넣으면 True인 칸만 남습니다.','import numpy as np\na = np.array([70, 95, 60, 88])\nprint(a > 80)\nprint(a[a > 80])','[False  True False  True]\n[95 88]'],
 ['모양(shape)과 축(axis)','표처럼 줄과 칸이 있는 배열을 만들 수 있습니다. axis=0은 세로로, axis=1은 가로로 계산합니다.','import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6]])\nprint(a.shape)\nprint(a.sum(axis=0))\nprint(a.sum(axis=1))','(2, 3)\n[5 7 9]\n[ 6 15]'],
 ['통계를 바로 구합니다','평균 mean, 표준편차 std, 최대 max가 들어 있습니다. std는 기본이 모집단 기준이므로, 표본의 표준편차는 ddof=1을 넣습니다.','import numpy as np\na = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nprint(a.mean(), a.std())\nprint(round(a.std(ddof=1), 3))','5.0 2.0\n2.138']],
 pr:[['온도 바꾸기','섭씨 온도 여러 개를 한 번에 화씨로 바꿉니다.','import numpy as np\nc = np.array([0, 10, 25, 100])\nf = c * 9 / 5 + 32\nprint(f)','[ 32.  50.  77. 212.]'],
  ['기준을 벗어난 값 찾기','평균에서 표준편차의 2배보다 멀리 떨어진 값을 찾습니다. 숫자를 바꿔 보며 결과를 비교해 보세요.','import numpy as np\na = np.array([10, 11, 9, 10, 10, 30, 11, 9])\nz = (a - a.mean()) / a.std()\nprint(a[abs(z) > 2])','[30]'],
  ['주사위 만 번 굴리기','무작위 숫자도 한 번에 만듭니다. seed를 정하면 같은 결과가 다시 나옵니다.','import numpy as np\nrng = np.random.default_rng(1)\nd = rng.integers(1, 7, 10000)\nprint(len(d), d.min(), d.max())\nprint(3.4 < d.mean() < 3.6)','10000 1 6\nTrue']]},
{n:'판다스 시작',d:'엑셀 같은 표를 코드로 다루기',l:[
 ['DataFrame은 표입니다','열 이름과 값을 딕셔너리로 넣으면 표가 됩니다. 왼쪽의 0, 1, 2는 줄 번호(인덱스)입니다.','import pandas as pd\ndf = pd.DataFrame({"item": ["pen", "cup"], "price": [500, 3000]})\nprint(df)','  item  price\n0  pen    500\n1  cup   3000'],
 ['열을 꺼내고 새 열을 만듭니다','df["열 이름"]으로 꺼내고, 같은 방법으로 새 열을 만듭니다. 계산은 모든 줄에 한 번에 됩니다.','import pandas as pd\ndf = pd.DataFrame({"price": [500, 3000], "count": [4, 2]})\ndf["total"] = df["price"] * df["count"]\nprint(df["total"].tolist())','[2000, 6000]'],
 ['조건에 맞는 줄만 고릅니다','조건이 여러 개면 괄호로 묶고 and 대신 &, or 대신 | 를 씁니다.','import pandas as pd\ndf = pd.DataFrame({"name": ["A", "B", "C"], "score": [90, 60, 80], "year": [1, 1, 2]})\nprint(df[(df["score"] >= 70) & (df["year"] == 1)]["name"].tolist())',"['A']"],
 ['파일을 읽고 저장합니다','CSV는 read_csv, 엑셀은 read_excel입니다. 엑셀은 openpyxl도 설치해야 합니다. 엑셀에서 한글이 깨지면 저장할 때 encoding="utf-8-sig"를 씁니다.','import pandas as pd\npd.DataFrame({"a": [1, 2]}).to_csv("t.csv", index=False)\ndf = pd.read_csv("t.csv")\nprint(df.shape, df["a"].sum())','(2, 1) 3'],
 ['처음 보는 데이터는 이렇게 살핍니다','앞부분 head, 줄과 열의 수 shape, 숫자 요약 describe, 빈 값 개수 isna().sum()을 차례로 봅니다.','import pandas as pd\ndf = pd.DataFrame({"x": [1, None, 3]})\nprint(df.shape)\nprint(df["x"].isna().sum(), df["x"].mean())','(3, 1)\n1 2.0']],
 pr:[['판매 표 만들고 저장하기','표를 만들어 CSV로 저장합니다. 실행한 뒤 폴더에 생긴 sales.csv를 엑셀로도 열어 보세요.','import pandas as pd\ndf = pd.DataFrame({\n    "날짜": ["1/1", "1/1", "1/2", "1/2"],\n    "상품": ["빵", "우유", "빵", "우유"],\n    "개수": [3, 5, 4, 2],\n    "가격": [2000, 1500, 2000, 1500]})\ndf.to_csv("sales.csv", index=False, encoding="utf-8-sig")\nprint(len(df), "줄 저장")','4 줄 저장'],
  ['읽어서 금액 구하기','앞에서 저장한 파일을 읽어 줄마다 금액을 구하고 큰 순서로 정렬합니다.','import pandas as pd\ndf = pd.read_csv("sales.csv")\ndf["금액"] = df["개수"] * df["가격"]\ndf = df.sort_values("금액", ascending=False)\nprint(df["금액"].tolist())\nprint("합계", df["금액"].sum())','[8000, 7500, 6000, 3000]\n합계 24500'],
  ['내 엑셀 파일 읽기','openpyxl을 설치한 뒤, 가지고 있는 엑셀 파일을 연습 폴더에 복사해 열어 봅니다. 파일 이름은 바꿔 쓰세요.','import pandas as pd      # 먼저 터미널에서: python -m pip install openpyxl\ndf = pd.read_excel("내파일.xlsx")\nprint(df.head())\nprint(df.shape)','',1]]},
{n:'판다스 묶기와 합치기',d:'그룹별 요약, 표 잇기, 빈 값 처리',l:[
 ['groupby는 나누고, 계산하고, 모읍니다','같은 값끼리 묶어 합계나 평균을 구합니다. 엑셀의 피벗 테이블과 비슷합니다.','import pandas as pd\ndf = pd.DataFrame({"team": ["A", "B", "A"], "score": [10, 20, 30]})\nprint(df.groupby("team")["score"].mean())','team\nA    20.0\nB    20.0\nName: score, dtype: float64'],
 ['한 번에 여러 가지를 구합니다','agg에 계산 이름을 리스트로 넣습니다.','import pandas as pd\ndf = pd.DataFrame({"team": ["A", "B", "A"], "score": [10, 20, 30]})\nprint(df.groupby("team")["score"].agg(["count", "max"]))','      count  max\nteam            \nA         2   30\nB         1   20'],
 ['merge는 두 표를 잇습니다','같은 이름의 열(열쇠)을 기준으로 옆에 붙입니다. how="left"면 왼쪽 표의 줄이 모두 남고, 기본값 inner는 둘 다에 있는 것만 남습니다. 엑셀의 VLOOKUP과 비슷합니다.','import pandas as pd\na = pd.DataFrame({"id": [1, 2], "n": [5, 6]})\nb = pd.DataFrame({"id": [1, 3], "name": ["pen", "cup"]})\nprint(len(a.merge(b, on="id")), len(a.merge(b, on="id", how="left")))','1 2'],
 ['빈 값은 세고, 정하고, 처리합니다','빈 값은 평균이나 합계에서 빠집니다. 지울지(dropna) 채울지(fillna)는 왜 비었는지 보고 정해야 합니다. 무조건 0으로 채우면 평균이 틀어집니다.','import pandas as pd\ns = pd.Series([10, None, 20])\nprint(s.mean(), s.fillna(0).mean())','15.0 10.0']],
 pr:[['상품별 매출 요약','상품마다 합계와 건수를 구합니다.','import pandas as pd\ndf = pd.DataFrame({"상품": ["빵", "우유", "빵", "우유"], "금액": [6000, 7500, 8000, 3000]})\nr = df.groupby("상품")["금액"].agg(["sum", "count"])\nprint(r.loc["빵", "sum"], r.loc["우유", "count"])','14000 2'],
  ['날짜와 상품으로 피벗 표 만들기','pivot_table은 줄과 칸에 놓을 것을 고르면 표로 펼쳐 줍니다.','import pandas as pd\ndf = pd.DataFrame({"day": [1, 1, 2, 2], "item": ["a", "b", "a", "a"], "n": [3, 5, 4, 1]})\np = df.pivot_table(index="day", columns="item", values="n", aggfunc="sum", fill_value=0)\nprint(p)','item  a  b\nday       \n1     3  5\n2     5  0'],
  ['여러 파일을 하나로 합치기','같은 모양의 CSV가 여러 개일 때 한꺼번에 읽어 잇습니다. 매달 쌓이는 보고서를 모을 때 씁니다.','import pandas as pd\nfrom pathlib import Path\nfor m in [1, 2, 3]:\n    pd.DataFrame({"월": [m], "값": [m * 10]}).to_csv(f"m_{m}.csv", index=False)\ndf = pd.concat([pd.read_csv(f) for f in sorted(Path(".").glob("m_*.csv"))])\nprint(len(df), df["값"].sum())','3 60']]},
{n:'그래프 그리기',d:'matplotlib으로 한눈에 보여주기',l:[
 ['plot에 x와 y를 넣고 show','선 그래프는 시간에 따른 변화를 보일 때 씁니다. VS Code에서 실행하면 새 창에 그래프가 뜹니다.','import matplotlib.pyplot as plt\nplt.plot([1, 2, 3], [10, 30, 20], marker="o")\nplt.title("sales")\nplt.show()',''],
 ['목적에 맞는 그래프를 고릅니다','항목끼리 비교는 막대(bar), 퍼진 모양은 히스토그램(hist), 두 값의 관계는 산점도(scatter)입니다.','import matplotlib.pyplot as plt\nfig, ax = plt.subplots(1, 3, figsize=(10, 3))\nax[0].bar(["a", "b"], [3, 5])\nax[1].hist([1, 2, 2, 3, 3, 3, 4])\nax[2].scatter([1, 2, 3], [2, 4, 5])\nprint(len(ax))','3'],
 ['한글이 네모로 나오면 글꼴을 정합니다','matplotlib의 기본 글꼴에는 한글이 없습니다. 윈도우는 Malgun Gothic, 맥은 AppleGothic을 정합니다. 둘째 줄은 음수 기호가 깨지는 것을 막습니다.','import matplotlib.pyplot as plt\nplt.rcParams["font.family"] = "Malgun Gothic"\nplt.rcParams["axes.unicode_minus"] = False',''],
 ['그림 파일로 저장합니다','savefig는 show보다 먼저 씁니다. show로 창을 닫은 뒤에 저장하면 빈 그림이 될 수 있습니다.','import matplotlib.pyplot as plt\nfrom pathlib import Path\nplt.bar(["a", "b"], [3, 5])\nplt.savefig("chart.png", dpi=150)\nprint(Path("chart.png").exists())','True']],
 pr:[['막대그래프 저장하기','색과 제목, 축 이름을 넣어 저장하고, 생긴 그림 파일을 열어 보세요.','import matplotlib.pyplot as plt\nplt.bar(["Mon", "Tue", "Wed"], [12, 18, 9], color="#2b46dc")\nplt.title("Visitors")\nplt.ylabel("people")\nplt.savefig("visitors.png", dpi=150)\nprint("저장했습니다")','저장했습니다'],
  ['기준선이 있는 그래프','값이 기준을 넘는지 보이도록 점선을 긋습니다. 품질이나 목표를 관리할 때 자주 쓰는 모양입니다.','import matplotlib.pyplot as plt\ny = [10.1, 9.9, 10.0, 10.6, 9.8]\nplt.plot(y, marker="o")\nplt.axhline(10.5, color="red", linestyle="--")\nplt.axhline(9.5, color="red", linestyle="--")\nplt.savefig("limit.png")\nprint([v for v in y if not 9.5 <= v <= 10.5])','[10.6]'],
  ['판다스 표를 바로 그래프로','표에서 plot을 부르면 열마다 선을 그려 줍니다.','import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({"month": [1, 2, 3], "A": [3, 5, 4], "B": [2, 2, 6]})\nax = df.plot(x="month", marker="o")\nplt.savefig("trend.png")\nprint(len(ax.lines))','2']]}
);
Q.push(
{id:'26a',t:'read',x:1,q:'VS Code에서 명령 팔레트를 여는 단축키는 무엇일까요?',c:['Python: Select Interpreter'],o:['Ctrl + Shift + P','Ctrl + P','F5','Ctrl + S'],e:['이런 명령을 찾아 실행하는 곳이 명령 팔레트입니다. Ctrl+P는 파일 찾기, F5는 디버깅입니다.']},
{id:'26b',t:'read',x:1,q:'중단점에서 멈춘 뒤 한 줄만 실행하고 다시 멈추려면?',c:['total = 0','for n in [10, 20]:','    total += n   # 여기서 멈춤'],o:['F10','F5','F9','F2'],e:['합계를 담을 곳입니다.','하나씩 꺼냅니다.','F10은 한 줄 실행입니다. F5는 다음 중단점까지 계속, F9는 중단점 만들기, F2는 이름 바꾸기입니다.']},
{id:'26c',t:'read',x:1,q:'분명히 설치했는데 이 에러가 납니다. 가장 먼저 볼 곳은?',c:['import pandas','ModuleNotFoundError: No module named \'pandas\''],o:['선택된 인터프리터','모니터 밝기','파일의 글자 수','화면 테마'],e:['판다스를 불러옵니다.','설치한 파이썬과 실행하는 파이썬이 다를 때 자주 생깁니다. Python: Select Interpreter에서 확인합니다.']},
{id:'26d',t:'read',x:1,q:'VS Code와 파이썬의 관계로 맞는 것은?',c:['VS Code  →  hello.py  →  Python'],o:['편집기와 실행기라 둘 다 설치','VS Code만 있으면 실행됨','파이썬이 VS Code를 만듦','둘 중 하나만 설치 가능'],e:['VS Code에서 쓴 파일을 파이썬이 실행합니다.']},
{id:'26e',t:'read',x:1,q:'터미널에서 이 파일을 실행하는 명령은? (윈도우)',c:['hello.py'],o:['python hello.py','run hello','open hello.py','pip hello.py'],e:['python 뒤에 파일 이름을 씁니다. 맥은 python3입니다.']},
{id:'27a',t:'read',x:1,q:'판다스를 설치하는 명령은?',c:['PyPI → 내 PC'],o:['python -m pip install pandas','python install pandas','import pandas','pip import pandas'],e:['pip install이 내려받아 설치합니다. import는 설치된 것을 코드에서 불러오는 말입니다.']},
{id:'27b',t:'read',x:1,q:'이 명령이 하는 일은?',c:['python -m venv .venv'],o:['이 폴더만의 도구 상자를 만듦','파이썬을 지움','모든 라이브러리를 최신으로 바꿈','인터넷에 올림'],e:['venv는 가상환경(virtual environment)입니다. .venv 폴더가 생깁니다.']},
{id:'27c',t:'read',x:1,q:'다른 PC에서 똑같은 라이브러리를 한 번에 설치하려면?',c:['numpy==2.1.0','pandas==2.2.3'],o:['python -m pip install -r requirements.txt','python requirements.txt','python -m venv requirements.txt','import requirements'],e:['requirements.txt에는 이름==버전이 적혀 있습니다.','-r은 파일(requirements)을 읽어 설치하라는 뜻입니다.']},
{id:'27d',t:'read',x:1,q:'터미널 앞에 (.venv)가 보입니다. 무슨 뜻일까요?',c:['(.venv) C:\\study>'],o:['가상환경이 켜져 있다','에러가 났다','설치가 끝났다','파일을 저장했다'],e:['이 상태에서 설치하면 이 프로젝트에만 설치됩니다. 끄려면 deactivate를 입력합니다.']},
{id:'27e',t:'read',x:1,q:'설치된 라이브러리 목록을 보는 명령은?',c:['Package    Version','---------- -------','numpy      2.1.0'],o:['python -m pip list','python -m pip install','python --version','python -m venv'],e:['라이브러리 이름과 버전입니다.','구분선입니다.','하나씩 나열됩니다.']},
{id:'28a',t:'read',c:['import numpy as np','a = np.array([1, 2, 3])','print(a + 10)'],o:['[11 12 13]','[1 2 3 10]','16','[1, 2, 3, 10]'],e:['넘파이를 np라는 짧은 이름으로 불러옵니다.','배열입니다.','모든 칸에 10을 더합니다.']},
{id:'28b',t:'fill',c:['import numpy as np','a = np.array([[1, 2], [3, 4]])','print(a.sum(axis=___))'],o:['0','1','None','"x"'],r:'[4 6]',e:['넘파이를 불러옵니다.','2줄 2칸입니다.','axis=0은 세로 방향입니다. 1+3, 2+4입니다. 1이면 가로로 [3 7]입니다.']},
{id:'28c',t:'bug',c:['import numpy as np','a = np.array([1, 2, 3])','b = np.array([1, 2])','print(a + b)'],b:2,f:'b = np.array([1, 2, 3])',m:'ValueError: 칸 수가 달라 더할 수 없습니다.',e:['넘파이를 불러옵니다.','세 칸입니다.','두 칸뿐이라 짝이 맞지 않습니다.','칸마다 더합니다.']},
{id:'28d',t:'read',c:['import numpy as np','a = np.array([5, 8, 2])','print((a > 4).sum())'],o:['2','13','3','True'],e:['넘파이를 불러옵니다.','배열입니다.','True는 1로 세므로 조건에 맞는 개수가 나옵니다.']},
{id:'28e',t:'order',c:['import numpy as np','a = np.arange(6)','b = a.reshape(2, 3)','print(b.shape)'],r:'(2, 3)',e:['넘파이를 불러옵니다.','0부터 5까지입니다.','2줄 3칸으로 바꿉니다.','모양을 봅니다.']},
{id:'29a',t:'read',c:['import pandas as pd','df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})','print(df.shape)'],o:['(3, 2)','(2, 3)','6','(3, 3)'],e:['판다스를 pd로 불러옵니다.','열이 a, b 두 개이고 줄이 세 개입니다.','(줄, 열) 순서입니다.']},
{id:'29b',t:'fill',c:['import pandas as pd','df = pd.DataFrame({"n": [3, 1, 2]})','print(df.___("n")["n"].tolist())'],o:['sort_values','groupby','head','merge'],r:'[1, 2, 3]',e:['판다스를 불러옵니다.','표입니다.','값으로 줄 세우는 것은 sort_values입니다.']},
{id:'29c',t:'bug',c:['import pandas as pd','df = pd.DataFrame({"x": [5, 15], "y": [1, 2]})','r = df[df["x"] > 10 and df["y"] > 1]','print(len(r))'],b:2,f:'r = df[(df["x"] > 10) & (df["y"] > 1)]',m:'ValueError: 표의 조건에는 and 대신 & 를 쓰고 괄호로 묶습니다.',e:['판다스를 불러옵니다.','표입니다.','and는 여러 줄의 참 거짓을 한 번에 판단하지 못합니다.','남은 줄의 수입니다.']},
{id:'29d',t:'read',c:['import pandas as pd','df = pd.DataFrame({"v": [10, None, 30]})','print(df["v"].count(), df["v"].mean())'],o:['2 20.0','3 20.0','3 13.3','2 40.0'],e:['판다스를 불러옵니다.','가운데가 빈 값입니다.','빈 값은 세지 않고 평균에서도 뺍니다.']},
{id:'29e',t:'order',c:['import pandas as pd','df = pd.DataFrame({"p": [100, 200], "n": [3, 1]})','df["t"] = df["p"] * df["n"]','print(df["t"].sum())'],r:'500',e:['판다스를 불러옵니다.','가격과 개수입니다.','금액 열을 만듭니다.','300 + 200입니다.']},
{id:'30a',t:'read',c:['import pandas as pd','df = pd.DataFrame({"g": ["a", "b", "a"], "v": [1, 2, 3]})','print(df.groupby("g")["v"].sum().to_dict())'],o:["{'a': 4, 'b': 2}","{'a': 2, 'b': 1}","{'a': 1, 'b': 2}",'6'],e:['판다스를 불러옵니다.','a가 두 줄, b가 한 줄입니다.','묶음마다 더합니다.']},
{id:'30b',t:'fill',c:['import pandas as pd','a = pd.DataFrame({"id": [1, 2]})','b = pd.DataFrame({"id": [2, 3], "n": [7, 8]})','print(len(a.merge(b, on="id", how="___")))'],o:['outer','inner','left','right'],r:'3',e:['판다스를 불러옵니다.','id 1, 2입니다.','id 2, 3입니다.','outer는 어느 한쪽에라도 있으면 모두 남깁니다. 1, 2, 3입니다.']},
{id:'30c',t:'read',c:['import pandas as pd','s = pd.Series([4, None, 8])','print(s.dropna().tolist())'],o:['[4.0, 8.0]','[4.0, 0.0, 8.0]','[4, None, 8]','[6.0]'],e:['판다스를 불러옵니다.','빈 값이 하나 있습니다. 빈 값 때문에 소수로 저장됩니다.','빈 값을 뺍니다.']},
{id:'30d',t:'bug',q:'모든 반의 평균이 아니라 반마다의 평균이 필요합니다. 고칠 줄을 찾으세요.',c:['import pandas as pd','df = pd.DataFrame({"반": [1, 1, 2], "점수": [80, 90, 70]})','r = df["점수"].mean()','print(r)'],b:2,f:'r = df.groupby("반")["점수"].mean()',m:'묶지 않고 평균을 내면 전체 평균 하나만 나옵니다.',e:['판다스를 불러옵니다.','반과 점수입니다.','groupby로 반마다 묶어야 합니다.','결과를 봅니다.']},
{id:'30e',t:'order',c:['import pandas as pd','a = pd.DataFrame({"v": [1, 2]})','b = pd.concat([a, a])','print(len(b))'],r:'4',e:['판다스를 불러옵니다.','두 줄짜리 표입니다.','위아래로 잇습니다.','네 줄입니다.']},
{id:'31a',t:'read',x:1,q:'하루하루의 온도 변화를 보여주기에 가장 알맞은 것은?',c:['day  = [1, 2, 3, 4, 5]','temp = [21, 23, 22, 25, 24]'],o:['plt.plot(day, temp)','plt.hist(day)','plt.pie(temp)','print(temp)'],e:['시간입니다.','시간에 따라 변하는 값은 선 그래프가 알맞습니다. pie는 전체에서 차지하는 비율입니다.']},
{id:'31b',t:'read',x:1,q:'키와 몸무게가 관계있는지 보려면?',c:['h = [160, 170, 180]','w = [55, 65, 80]'],o:['plt.scatter(h, w)','plt.hist(h)','plt.bar(w, h)','plt.title(h)'],e:['가로에 놓을 값입니다.','세로에 놓을 값입니다. 두 값의 관계는 점을 찍는 산점도로 봅니다.']},
{id:'31c',t:'read',x:1,q:'저장한 그림이 비어 있습니다. 까닭은 무엇일까요?',c:['plt.plot([1, 2, 3])','plt.show()','plt.savefig("a.png")'],o:['show 뒤에 저장해서','점이 세 개라서','파일 이름이 짧아서','png라서'],e:['그래프를 그립니다.','창을 닫으면 그림이 비워집니다.','savefig를 show보다 먼저 써야 합니다.']},
{id:'31d',t:'read',x:1,q:'그래프의 한글 제목이 네모(□)로 나옵니다. 무엇을 고쳐야 할까요?',c:['plt.title("월별 매출")'],o:['글꼴 설정','그래프 색','데이터의 순서','파이썬 버전'],e:['기본 글꼴에 한글이 없습니다. rcParams["font.family"]에 한글 글꼴을 넣습니다.']},
{id:'31e',t:'order',c:['import matplotlib.pyplot as plt','fig, ax = plt.subplots()','bars = ax.bar(["a", "b", "c"], [1, 2, 3])','print(len(bars))'],r:'3',e:['그래프 도구를 불러옵니다.','그림과 그릴 칸을 만듭니다.','막대 세 개를 그립니다.','막대의 수입니다.']}
);
// 32장, 33장
CH.push(
{n:'엑셀 자동화',d:'반복되는 엑셀 일을 코드에 맡기기',l:[
 ['openpyxl은 엑셀 파일을 읽고 씁니다','엑셀 프로그램이 없어도 .xlsx 파일을 만들 수 있습니다. 파일(Workbook) 안에 시트가 있고, 시트 안에 "A1" 같은 칸이 있습니다. 먼저 python -m pip install openpyxl로 설치합니다.','from openpyxl import Workbook\nwb = Workbook()\nws = wb.active\nws["A1"] = "이름"\nws.append(["민수", 90])\nprint(ws["A2"].value, ws.max_row)','민수 2'],
 ['수식은 글자로 넣습니다','"=SUM(...)"을 넣어 두면 엑셀에서 열 때 계산됩니다. 파이썬은 수식을 적기만 하고 계산하지 않으므로, 바로 읽으면 수식 글자가 나옵니다.','from openpyxl import Workbook\nws = Workbook().active\nws.append([10])\nws.append([20])\nws["A3"] = "=SUM(A1:A2)"\nprint(ws["A3"].value)','=SUM(A1:A2)'],
 ['색과 너비로 보기 좋게','제목 줄을 굵게 하고 열 너비를 맞추면 바로 보고서로 쓸 수 있습니다.','from openpyxl import Workbook\nfrom openpyxl.styles import Font, PatternFill\nws = Workbook().active\nws.append(["상품", "금액"])\nfor c in ws[1]:\n    c.font = Font(bold=True)\n    c.fill = PatternFill("solid", fgColor="DDE5FF")\nws.column_dimensions["A"].width = 20\nprint(ws["A1"].font.bold)','True'],
 ['계산은 판다스, 꾸미기는 openpyxl','표를 읽고 계산하는 일은 판다스가 편하고, 칸의 모양을 바꾸는 일은 openpyxl이 합니다. ExcelWriter를 쓰면 시트 여러 개를 한 파일에 담을 수 있습니다.','import pandas as pd\na = pd.DataFrame({"x": [1, 2]})\nwith pd.ExcelWriter("r.xlsx") as w:\n    a.to_excel(w, sheet_name="원본", index=False)\n    a.sum().to_frame("합계").to_excel(w, sheet_name="요약")\nprint(pd.ExcelFile("r.xlsx").sheet_names)',"['원본', '요약']"]],
 pr:[['성적표 만들기','실행한 뒤 폴더에 생긴 grade.xlsx를 엑셀로 열어 보세요. 평균 칸은 엑셀이 계산합니다.','from openpyxl import Workbook\nwb = Workbook()\nws = wb.active\nws.title = "성적"\nws.append(["이름", "국어", "수학", "평균"])\nfor i, (n, k, m) in enumerate([("민수", 90, 80), ("지우", 70, 100)], 2):\n    ws.append([n, k, m, f"=AVERAGE(B{i}:C{i})"])\nwb.save("grade.xlsx")\nprint(ws.max_row - 1, "명 저장")','2 명 저장'],
  ['기준보다 낮은 칸에 색칠하기','앞에서 만든 파일을 다시 열어 80점보다 낮은 점수에 색을 칠합니다. 원본이 남도록 다른 이름으로 저장합니다.','from openpyxl import load_workbook\nfrom openpyxl.styles import PatternFill\nwb = load_workbook("grade.xlsx")\nred = PatternFill("solid", fgColor="FFC7CE")\nn = 0\nfor row in wb["성적"].iter_rows(min_row=2, min_col=2, max_col=3):\n    for c in row:\n        if c.value < 80:\n            c.fill = red\n            n += 1\nwb.save("grade_check.xlsx")\nprint(n, "칸 표시")','1 칸 표시'],
  ['여러 엑셀을 한 파일로','부서나 달마다 나뉜 파일을 하나로 모읍니다. 어느 파일에서 왔는지 열로 남겨 두면 나중에 확인하기 쉽습니다.','import pandas as pd\nfrom pathlib import Path\nfor t, v in [("A", 3), ("B", 5)]:\n    pd.DataFrame({"수량": [v, v]}).to_excel(f"team_{t}.xlsx", index=False)\nL = [pd.read_excel(f).assign(파일=f.stem) for f in sorted(Path(".").glob("team_*.xlsx"))]\ndf = pd.concat(L)\ndf.to_excel("all.xlsx", index=False)\nprint(len(df), df["수량"].sum())','4 16']]},
{n:'웹에서 데이터 받기',d:'API와 JSON 다루기',l:[
 ['API는 프로그램끼리의 주문 창구','주소로 요청하면 사람이 보는 화면 대신 데이터를 돌려줍니다. 대부분 JSON이라는 글자 모양입니다. requests 라이브러리를 많이 씁니다(python -m pip install requests).','import requests\nr = requests.get("https://api.github.com/repos/python/cpython", timeout=10)\nprint(r.status_code)\nprint(r.json()["language"])','',1],
 ['JSON은 딕셔너리와 리스트로 바뀝니다','겹겹이 들어 있는 값은 바깥에서부터 하나씩 열고 들어갑니다.','import json\nt = \'{"city": "Seoul", "days": [{"temp": 3}, {"temp": 5}]}\'\nd = json.loads(t)\nprint(d["city"], d["days"][1]["temp"])','Seoul 5'],
 ['상태 번호로 성공을 확인합니다','200은 성공, 404는 없는 주소, 401과 403은 권한 없음, 500대는 상대 서버의 문제입니다. raise_for_status()를 부르면 실패했을 때 에러로 알려 줍니다.','def check(code):\n    if code == 200: return "성공"\n    if 400 <= code < 500: return "요청이 잘못됨"\n    return "서버 문제"\nprint(check(200), check(404), check(503))','성공 요청이 잘못됨 서버 문제'],
 ['열쇠(API 키)는 코드에 적지 않습니다','키는 비밀번호와 같습니다. 코드에 적어 인터넷에 올리면 남이 쓸 수 있습니다. 환경 변수에 두고 읽으며, 쓰는 양과 이용 규칙도 꼭 확인합니다.','import os\nkey = os.environ.get("MY_API_KEY", "")\nprint("키 있음" if key else "키 없음")','키 없음']],
 pr:[['저장소 정보 받아 보기','인터넷이 되는 PC에서 실행합니다. 숫자는 볼 때마다 조금씩 다릅니다.','import requests\nr = requests.get("https://api.github.com/repos/python/cpython", timeout=10)\nr.raise_for_status()\nd = r.json()\nprint(d["full_name"], "별", d["stargazers_count"])','',1],
  ['받은 데이터를 표로 바꾸기','리스트 안에 딕셔너리가 있는 모양은 판다스로 바로 표가 됩니다.','import json\nimport pandas as pd\nt = \'[{"name": "A", "price": 30}, {"name": "B", "price": 50}]\'\ndf = pd.DataFrame(json.loads(t))\nprint(df["price"].mean(), df.shape)','40.0 (2, 2)'],
  ['실패해도 멈추지 않게','인터넷은 언제든 끊길 수 있습니다. 시간 제한을 두고 에러를 잡습니다. 아래는 없는 주소라 실패하는 것이 정상입니다.','import requests\ntry:\n    r = requests.get("https://no-such-site.invalid", timeout=5)\n    r.raise_for_status()\nexcept requests.RequestException as e:\n    print("받지 못했습니다:", type(e).__name__)','',1]]}
);
Q.push(
{id:'32a',t:'read',c:['from openpyxl import Workbook','ws = Workbook().active','ws.append(["a", 1])','ws.append(["b", 2])','print(ws["B2"].value)'],o:['2','1','b','a'],e:['엑셀 도구입니다.','새 파일의 첫 시트입니다.','첫 줄에 넣습니다.','둘째 줄에 넣습니다.','B는 둘째 칸, 2는 둘째 줄입니다.']},
{id:'32b',t:'read',c:['from openpyxl import Workbook','ws = Workbook().active','ws["A1"] = "=1+2"','print(ws["A1"].value)'],o:['=1+2','3','None','1+2'],e:['엑셀 도구입니다.','시트입니다.','수식을 글자로 적습니다.','계산은 엑셀이 열 때 합니다. 파이썬에서는 적은 그대로 나옵니다.']},
{id:'32c',t:'fill',c:['from openpyxl import Workbook','ws = Workbook().active','ws.___([1, 2, 3])','print(ws.max_column)'],o:['append','add','push','write'],r:'3',e:['엑셀 도구입니다.','시트입니다.','한 줄을 맨 아래에 붙입니다. 리스트와 이름이 같습니다.','세 칸이 찼습니다.']},
{id:'32d',t:'bug',c:['from openpyxl import Workbook','wb = Workbook()','wb["A1"] = "이름"','print("끝")'],b:2,f:'wb.active["A1"] = "이름"',m:'TypeError: 파일(Workbook)이 아니라 시트에 적어야 합니다.',e:['엑셀 도구입니다.','새 파일입니다.','칸은 시트 안에 있습니다. wb.active로 시트를 먼저 고릅니다.','마칩니다.']},
{id:'32e',t:'read',x:1,q:'엑셀에서 연 채로 저장하려니 이런 에러가 납니다. 어떻게 할까요?',c:['wb.save("grade.xlsx")','PermissionError: [Errno 13] Permission denied'],o:['엑셀에서 그 파일을 닫는다','파이썬을 다시 설치한다','파일을 더 크게 만든다','수식을 지운다'],e:['파일을 저장합니다.','윈도우에서는 엑셀이 열고 있는 파일을 덮어쓸 수 없습니다. 닫고 다시 실행하세요.']},
{id:'33a',t:'read',c:['import json','d = json.loads(\'{"a": {"b": [7, 8]}}\')','print(d["a"]["b"][0])'],o:['7','8','[7, 8]','b'],e:['JSON 도구입니다.','겹겹이 들어 있는 데이터입니다.','a를 열고, b를 열고, 0번을 꺼냅니다.']},
{id:'33b',t:'read',x:1,q:'요청했더니 404가 나왔습니다. 무슨 뜻일까요?',c:['r.status_code','404'],o:['그 주소에 아무것도 없다','성공했다','인터넷이 끊겼다','비밀번호가 맞다'],e:['상태 번호입니다.','404는 찾을 수 없음입니다. 주소를 확인하세요.']},
{id:'33c',t:'fill',c:['import json','t = \'{"n": 3}\'','d = json.___(t)','print(d["n"] + 1)'],o:['loads','dumps','str','open'],r:'4',e:['JSON 도구입니다.','글자로 된 JSON입니다.','글자를 딕셔너리로 바꾸는 것은 loads, 반대는 dumps입니다.','숫자로 계산됩니다.']},
{id:'33d',t:'read',x:1,q:'이 코드를 인터넷에 올리면 왜 위험할까요?',c:['API_KEY = "abcd-1234-비밀"'],o:['남이 내 키를 쓸 수 있어서','코드가 느려져서','글자가 길어서','따옴표가 있어서'],e:['키는 비밀번호와 같습니다. 환경 변수나, 올리지 않는 파일에 따로 둡니다. 이미 올렸다면 새 키로 바꿔야 합니다.']},
{id:'33e',t:'order',c:['import json','d = json.loads(\'[{"v": 5}, {"v": 9}]\')','top = max(x["v"] for x in d)','print(top)'],r:'9',e:['JSON 도구입니다.','글자를 리스트로 바꿉니다.','v만 꺼내 가장 큰 것을 찾습니다.','9입니다.']}
);
// 블록 맞추기에서 결과가 똑같이 나오는 다른 순서도 정답으로 봅니다(test/check.py가 모든 순서를 실행해 확인)
for(const[id,...alt]of[['13e','0,2,1,3','0,2,3,1'],['14e','0,3,4,1,2,5,6,7'],['15e','2,3,4,0,1'],['17e','1,0,2,3,4'],['18e','1,0,2,3'],['21e','0,1,3,2,4','0,1,2,4,3','0,1,3,4,2','0,1,4,2,3','0,1,4,3,2','4,0,1,2,3','4,0,1,3,2'],['24e','1,2,3,4,0,5'],['25e','1,0,2,3,4']])Q.find(q=>q.id===id).alt=alt;
GROUPS.splice(GROUPS.length-1,0,...CH.slice(WORK).map(c=>c.n));
for(const m of MS)if(/^(m10|n18)/.test(m.id))m.c=CH.length;   // 종합 프로젝트는 항상 마지막 묶음
STAGE.at(-1).z=WORK;STAGE.push({n:'실무',a:WORK,z:CH.length,d:'PC에서 진짜 도구 쓰기'});
CAT.push(...CH.slice(WORK).map(()=>'실무 도구'));
REF.push(
['PC에서','python -m pip install 이름','터미널에서 라이브러리를 설치합니다. 앱이 아니라 PC에서 씁니다.','python -m pip install pandas','',1],
['PC에서','python -m venv .venv','이 폴더만의 가상환경을 만듭니다.','python -m venv .venv','',1],
['PC에서','pd.read_csv("파일")','CSV 파일을 표로 읽습니다.','import pandas as pd\ndf = pd.read_csv("sales.csv")\nprint(df.head())','',1],
['PC에서','df.groupby("열")','같은 값끼리 묶어 계산합니다.','df.groupby("상품")["금액"].sum()','',1],
['PC에서','VS Code 단축키','F5 디버깅, F9 중단점, F10 한 줄 실행, F2 이름 바꾸기, Ctrl+/ 주석','Ctrl + Shift + P   명령 팔레트\nCtrl + `           터미널','',1]
);
