// 한 줄씩 따라가기: 실행기가 준 기록(steps)을 쉬운 문장과 화면으로 바꿉니다.
// 한 걸음 = [줄 번호, 그 뒤의 변수들 [[함수 이름, [[변수, 값]...]]...], 여기까지 출력한 글자 수, 쪽지]
// 쪽지: ''(보통) 'call'(함수로 들어감) ['r', 값](돌려줌) 'end'(값 없이 끝남) ['e', 종류](에러)
const WALK=(()=>{
const pad=l=>/^ */.exec(l)[0].length,bare=l=>l.replace(/\s+#[^"']*$/,'').trim();
// 콜론으로 끝나는 줄 다음에 안쪽으로 들어갔는지 봅니다
const inside=(L,s,n)=>{if(!n)return false;let i=s[0];while(i<L.length&&/^\s*(#.*)?$/.test(L[i]))i++;return n[0]===i+1&&pad(L[i])>pad(L[s[0]-1])};
// 앞 걸음과 견주어 바뀐 변수
const diff=(s,p)=>{const d=s[1].length-1,f=s[1][d],o=p?.[1][d];if(!f)return[];const was=o&&o[0]===f[0]?Object.fromEntries(o[1]):{};return f[1].filter(([k,v])=>was[k]!==v)};
function why(L,S,i){const s=S[i],n=S[i+1],t=bare(L[s[0]-1]||''),m=s[3],ch=m==='call'?[]:diff(s,S[i-1]),w=[],top=s[1].at(-1),out=s[2]>(i?S[i-1][2]:0),io=inside(L,s,n);
 if(m==='call')return`함수 ${top[0]} 안으로 들어갑니다.`+(top[1].length?' 받은 값은 '+top[1].map(([k,v])=>k+' = '+v).join(', ')+'입니다.':'');
 if(m[0]==='e'&&m!=='end')return`${m[1]} 에러가 났습니다. `+(n?'여기서 멈추고 에러를 처리할 곳으로 갑니다.':'처리할 곳이 없어 프로그램이 멈춥니다.');
 if(/^(async )?def |^@/.test(t))return'함수를 만들어 둡니다. 안쪽 줄은 이름을 부를 때 실행됩니다.';
 if(/^class /.test(t))return'설계도를 만들어 둡니다. 아직 물건(객체)은 없습니다.';
 if(/^(import|from) /.test(t))return'도구를 불러왔습니다.';
 if(/^(if|elif) .*:$/.test(t))w.push(io?'조건이 맞아 안쪽으로 들어갑니다.':'조건이 틀려 안쪽을 건너뜁니다.');
 else if(/^while .*:$/.test(t))w.push(io?'조건이 맞아 안쪽을 실행합니다.':'조건이 틀려 반복을 끝냅니다.');
 else if(/^for .*:$/.test(t))w.push(io?'다음 값을 하나 꺼냈습니다.':'더 꺼낼 값이 없어 반복을 끝냅니다.');
 else if(/^try:/.test(t))w.push('에러가 나는지 지켜보며 안쪽을 실행합니다.');
 else if(/^except/.test(t))w.push(io?'에러 종류가 맞아 이곳에서 처리합니다.':'에러 종류가 맞는지 확인합니다.');
 else if(t==='break')w.push('반복을 바로 빠져나갑니다.');
 else if(t==='continue')w.push('나머지를 건너뛰고 다음 차례로 갑니다.');
 if(ch.length)w.push((m?'':'바뀐 값: ')+ch.map(([k,v])=>k+' = '+v).join(', '));
 if(out)w.push('화면에 출력했습니다.');
 if(m[0]==='r')w.push(/\byield\b/.test(t)?`${m[1]} 값을 내주고 여기서 잠깐 멈춥니다.`:`${m[1]} 값을 돌려주고 함수를 빠져나갑니다.`);
 if(m==='end')w.push('함수가 끝나 부른 곳으로 돌아갑니다.');
 return w.join(' ')||'이 줄을 실행했습니다.'}
return{why,diff}})();

// 자주 하는 실수: 단원 번호(0부터) → [잘못 쓴 코드, 그 결과(에러 종류나 출력), 고친 코드, 결과, 설명]
const OOPS=[
[['print(안녕)','NameError','print("안녕")','안녕','따옴표가 없으면 글자가 아니라 변수 이름으로 봅니다.'],['age = 20\nprint("age")','age','age = 20\nprint(age)','20','변수를 따옴표로 감싸면 값이 아니라 이름 글자가 그대로 나옵니다.']],
[['age = 20\nprint("나이: " + age)','TypeError','age = 20\nprint("나이: " + str(age))','나이: 20','글자와 숫자는 바로 더할 수 없습니다. str로 글자로 바꿉니다.'],['print("3" + "4")','34','print(int("3") + int("4"))','7','따옴표가 있으면 글자라서 계산하지 않고 이어 붙입니다. input()으로 받은 값도 글자입니다.']],
[['x = 5\nif x = 5:\n    print("같다")','SyntaxError','x = 5\nif x == 5:\n    print("같다")','같다','= 는 값 넣기, == 는 비교입니다.'],['x = 7\nif x > 5:\nprint("크다")','IndentationError','x = 7\nif x > 5:\n    print("크다")','크다','콜론(:) 다음 줄은 빈칸 4개를 넣어야 합니다.']],
[['a = [10, 20, 30]\nprint(a[3])','IndexError','a = [10, 20, 30]\nprint(a[2])','30','번호는 0부터라 값이 3개면 마지막 번호는 2입니다. a[-1]로도 꺼낼 수 있습니다.'],['a = [1]\na = a.append(2)\nprint(a)','None','a = [1]\na.append(2)\nprint(a)','[1, 2]','append는 리스트를 직접 바꾸고 아무것도 돌려주지 않습니다. 다시 넣으면 사라집니다.']],
[['total = 0\nfor n in [1, 2, 3]:\n    total = 0\n    total = total + n\nprint(total)','3','total = 0\nfor n in [1, 2, 3]:\n    total = total + n\nprint(total)','6','처음 값을 반복 안에 두면 돌 때마다 0으로 돌아갑니다.'],['for i in range(1, 3):\n    print(i)','1\n2','for i in range(1, 4):\n    print(i)','1\n2\n3','끝 숫자는 포함되지 않습니다. 3까지 보려면 4를 씁니다.']],
[['def plus(x):\n    print(x + 1)\nprint(plus(4) is None)','5\nTrue','def plus(x):\n    return x + 1\nprint(plus(4))','5','print는 보여주기만 합니다. 결과를 다른 곳에 쓰려면 return이 필요합니다.'],['def hi():\n    print("안녕")\nhi','','def hi():\n    print("안녕")\nhi()','안녕','괄호가 없으면 부른 것이 아니라서 아무 일도 일어나지 않습니다.']],
[['p = {"귤": 500}\nprint(p["배"])','KeyError','p = {"귤": 500}\nprint(p.get("배", 0))','0','없는 이름은 get으로 꺼내면 안전합니다.'],['p = {"귤": 500}\nfor x in p:\n    print(x)','귤','p = {"귤": 500}\nfor k, v in p.items():\n    print(k, v)','귤 500','딕셔너리를 그냥 돌리면 이름만 나옵니다. 값도 필요하면 items()를 씁니다.']],
[['s = "abc"\ns.upper()\nprint(s)','abc','s = "abc"\ns = s.upper()\nprint(s)','ABC','글자는 바뀌지 않고 새 글자가 만들어집니다. 결과를 다시 넣어야 합니다.'],['name = "지우"\nprint("안녕 {name}")','안녕 {name}','name = "지우"\nprint(f"안녕 {name}")','안녕 지우','따옴표 앞의 f를 빼먹으면 중괄호가 글자 그대로 나옵니다.']],
[['n = 3\nwhile n > 0:\n    print(n)\n    break\n    n = n - 1','3','n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1','3\n2\n1','break 아래 줄은 실행되지 않습니다. 줄이는 줄이 꼭 실행되어야 반복이 제대로 돕니다.'],['n = 5\nwhile n > 5:\n    print(n)\n    n = n - 1','','n = 5\nwhile n >= 5:\n    print(n)\n    n = n - 1','5','처음부터 조건이 틀리면 한 번도 실행하지 않습니다. 같을 때도 넣을지 확인하세요.']],
[['a = [3, 1, 2]\na = a.sort()\nprint(a)','None','a = [3, 1, 2]\na = sorted(a)\nprint(a)','[1, 2, 3]','a.sort()는 a를 직접 바꾸고 None을 돌려줍니다. 새 리스트가 필요하면 sorted입니다.'],['print(sorted(["10", "9", "2"]))',"['10', '2', '9']",'print(sorted(["10", "9", "2"], key=int))',"['2', '9', '10']",'글자는 앞 글자부터 비교합니다. 숫자 크기로 세우려면 key=int를 넣습니다.']],
[['p = (3, 5)\np[0] = 9\nprint(p)','TypeError','p = (3, 5)\np = (9, p[1])\nprint(p)','(9, 5)','튜플은 바꿀 수 없어 새로 만들어야 합니다.'],['t = (5)\nprint(type(t).__name__)','int','t = (5,)\nprint(type(t).__name__)','tuple','값이 하나인 튜플은 쉼표를 붙여야 합니다.']],
[['try:\n    print(nmae)\nexcept:\n    print("입력이 잘못됨")','입력이 잘못됨','try:\n    print(int("가"))\nexcept ValueError:\n    print("입력이 잘못됨")','입력이 잘못됨','except만 쓰면 이름을 잘못 쓴 실수까지 숨습니다. 처리할 에러 종류를 적으세요.'],['try:\n    x = int("7")\nexcept ValueError:\n    x = 0\n    print(x)','','try:\n    x = int("7")\nexcept ValueError:\n    x = 0\nprint(x)','7','except 안쪽은 에러가 났을 때만 실행됩니다. 늘 할 일은 밖에 둡니다.']],
[['import math\nprint(sqrt(16))','NameError','import math\nprint(math.sqrt(16))','4.0','import math로 불렀다면 앞에 math.을 붙입니다.'],['from math import sqrt\nprint(math.sqrt(16))','NameError','from math import sqrt\nprint(sqrt(16))','4.0','from으로 꺼냈다면 이름만 씁니다. math는 부른 적이 없습니다.']],
[['class Dog:\n    def bark():\n        print("멍")\nDog().bark()','TypeError','class Dog:\n    def bark(self):\n        print("멍")\nDog().bark()','멍','메서드의 첫 재료는 항상 self입니다.'],['class Dog:\n    def __init__(self, name):\n        name = name\nprint(Dog("초코").name)','AttributeError','class Dog:\n    def __init__(self, name):\n        self.name = name\nprint(Dog("초코").name)','초코','self.을 붙여야 객체에 저장됩니다.']],
[['with open("m.txt", "w") as f:\n    f.write("첫째")\nwith open("m.txt", "w") as f:\n    f.write("둘째")\nprint(open("m.txt").read())','둘째','with open("m.txt", "w") as f:\n    f.write("첫째")\nwith open("m.txt", "a") as f:\n    f.write("둘째")\nprint(open("m.txt").read())','첫째둘째','"w"는 전에 있던 내용을 지우고 새로 씁니다. 이어 쓰려면 "a"입니다.'],['line = "90,85"\na = line.split(",")\nprint(a[0] + a[1])','9085','line = "90,85"\na = line.split(",")\nprint(int(a[0]) + int(a[1]))','175','파일에서 읽은 값은 모두 글자입니다. 계산하려면 숫자로 바꿉니다.']],
[['a = [1, 2, 3, 4]\nprint(a[len(a) // 2])','3','import statistics as st\na = [1, 2, 3, 4]\nprint(st.median(a))','2.5','개수가 짝수면 가운데 두 값의 평균이 중앙값입니다. 직접 구할 때는 정렬도 잊지 마세요.'],['a = []\nprint(sum(a) / len(a))','ZeroDivisionError','a = []\nprint(sum(a) / len(a) if a else 0)','0','데이터가 비어 있을 수 있는지 늘 생각하세요.']]
];
OOPS.push(
[['def down(n):\n    print(n)\n    return down(n - 1)\ndown(2)','RecursionError','def down(n):\n    if n < 0:\n        return\n    print(n)\n    down(n - 1)\ndown(2)','2\n1\n0','재귀에는 멈추는 조건이 꼭 있어야 합니다.'],['def find(a, x):\n    for i in range(len(a)):\n        if a[i] == x:\n            return i\n        else:\n            return -1\nprint(find([7, 9], 9))','-1','def find(a, x):\n    for i in range(len(a)):\n        if a[i] == x:\n            return i\n    return -1\nprint(find([7, 9], 9))','1','else에서 바로 return하면 첫 값만 보고 끝납니다. "없다"는 끝까지 본 다음에 말합니다.']],
[['import re\nprint(re.search(r"\\d+", "글자만").group())','AttributeError','import re\nm = re.search(r"\\d+", "글자만")\nprint(m.group() if m else "없음")','없음','찾지 못하면 None이 나오므로 먼저 확인합니다.'],['import re\nprint(re.findall(r"a.c", "a.c abc"))',"['a.c', 'abc']",'import re\nprint(re.findall(r"a\\.c", "a.c abc"))',"['a.c']",'점(.)은 아무 글자나 뜻합니다. 진짜 점을 찾으려면 \\. 로 씁니다.']],
[['def add(x, a=[]):\n    a.append(x)\n    return a\nadd(1)\nprint(add(2))','[1, 2]','def add(x, a=None):\n    a = a or []\n    a.append(x)\n    return a\nadd(1)\nprint(add(2))','[2]','기본값 리스트는 한 번만 만들어져 계속 함께 쓰입니다. None을 쓰고 안에서 새로 만드세요.'],['n = 0\ndef up():\n    n += 1\nup()','UnboundLocalError','def up(n):\n    return n + 1\nn = up(0)\nprint(n)','1','함수 안에서 바깥 변수를 바로 바꿀 수 없습니다. 받아서 계산하고 돌려주는 쪽이 안전합니다.']],
[['g = (x for x in [1, 2])\nprint(sum(g))\nprint(sum(g))','3\n0','a = [x for x in [1, 2]]\nprint(sum(a))\nprint(sum(a))','3\n3','제너레이터는 한 번만 쓸 수 있습니다. 여러 번 쓸 값은 리스트로 만드세요.'],['def nums():\n    yield 1\nprint(nums() == 1)','False','def nums():\n    yield 1\nprint(next(nums()) == 1)','True','부르기만 하면 값이 아니라 제너레이터가 나옵니다. next나 for로 꺼냅니다.']],
[['print(0.1 + 0.2 == 0.3)','False','import math\nprint(math.isclose(0.1 + 0.2, 0.3))','True','컴퓨터의 소수에는 아주 작은 오차가 있습니다. 소수끼리는 isclose로 비교합니다.'],['def ok(s):\n    return s > 60\nprint(ok(60))','False','def ok(s):\n    return s >= 60\nprint(ok(60))','True','"60점 이상"은 60도 포함합니다. 기준값 바로 그 숫자를 꼭 넣어 시험해 보세요.']],
[['s = []\nprint(s.pop())','IndexError','s = []\nprint(s.pop() if s else "비었음")','비었음','꺼내기 전에 비어 있는지 확인합니다.'],['import heapq\nh = [5, 1, 3]\nprint(heapq.heappop(h))','5','import heapq\nh = [5, 1, 3]\nheapq.heapify(h)\nprint(heapq.heappop(h))','1','보통 리스트는 힙이 아닙니다. heapify로 먼저 모양을 맞추세요.']],
[['from dataclasses import dataclass\n@dataclass\nclass Cart:\n    items: list = []','ValueError','from dataclasses import dataclass, field\n@dataclass\nclass Cart:\n    items: list = field(default_factory=list)\nprint(Cart())','Cart(items=[])','리스트 기본값은 field로 적어야 객체마다 따로 생깁니다.'],['def half(x: int) -> float:\n    return x / 2\nprint(half("10"))','TypeError','def half(x: int) -> float:\n    return x / 2\nprint(half(int("10")))','5.0','타입 힌트는 메모일 뿐, 종류를 바꿔 주지 않습니다.']],
[['g = {1: [2], 2: [1]}\ndef go(x):\n    for y in g[x]:\n        go(y)\ngo(1)','RecursionError','g = {1: [2], 2: [1]}\nseen = set()\ndef go(x):\n    seen.add(x)\n    for y in g[x]:\n        if y not in seen:\n            go(y)\ngo(1)\nprint(seen)','{1, 2}','간 곳을 표시하지 않으면 같은 길을 끝없이 오갑니다.'],['g = {1: [2]}\nprint(g[2])','KeyError','g = {1: [2], 2: []}\nprint(g[2])','[]','갈 곳이 없는 점도 빈 리스트로 적어 두거나 g.get(2, [])를 씁니다.']],
[['n = 4\nd = [1, 1]\nfor i in range(2, n):\n    d.append(d[i - 1] + d[i - 2])\nprint(d[n])','IndexError','n = 4\nd = [1, 1]\nfor i in range(2, n + 1):\n    d.append(d[i - 1] + d[i - 2])\nprint(d[n])','5','n번째 답까지 구하려면 n도 포함해야 하므로 n + 1까지 돕니다.'],['t = [[0] * 2] * 2\nt[0][0] = 9\nprint(t)','[[9, 0], [9, 0]]','t = [[0] * 2 for _ in range(2)]\nt[0][0] = 9\nprint(t)','[[9, 0], [0, 0]]','리스트에 * 2를 하면 같은 줄을 두 번 가리킵니다. 줄마다 새로 만드세요.']]
);
