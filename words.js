// 새로 나온 말: 아직 개념에서 배우지 않은 이름이 문제에 나오면, 문제 화면에서 눌러 뜻을 볼 수 있게 합니다.
// 어느 단원에서 배웠는지는 개념 설명과 예제에서 스스로 찾으므로, 개념을 더하거나 옮겨도 따로 고칠 것이 없습니다.
// [뜻, 예, 결과]. 결과가 없으면 앱 안에서 실행할 수 없거나 실행할 때마다 달라지는 예입니다. test/content.js가 예를 모두 실행해 봅니다
const WORD={
'input':['사용자가 친 글자를 받아 옵니다. 숫자도 글자로 옵니다.'],
'elif':['"아니면 혹시". 위 조건이 틀렸을 때 다른 조건을 이어서 봅니다.'],
'else':['위 조건이 모두 틀렸을 때 실행합니다.'],
'and':['두 조건이 모두 맞아야 True입니다.','3 > 1 and 3 < 5','True'],
'or':['둘 중 하나만 맞아도 True입니다.','3 > 9 or 3 < 5','True'],
'not':['맞고 틀림을 뒤집습니다.','not True','False'],
'!=':['"같지 않다"는 비교입니다.','3 != 4','True'],
'+=':['지금 값에 더해서 다시 넣습니다. a += 2는 a = a + 2와 같습니다.'],
'-=':['지금 값에서 빼서 다시 넣습니다. a -= 2는 a = a - 2와 같습니다.'],
'**':['거듭제곱입니다.','2 ** 3','8'],
'True':['"맞다"는 값입니다. while True는 break를 만날 때까지 되풀이합니다.'],
'False':['"틀리다"는 값입니다.','3 > 5','False'],
'None':['"값이 없음"을 뜻합니다.'],
'슬라이스':['a[1:3]은 1번부터 2번까지 잘라 냅니다. 끝 번호는 빠집니다.','[5, 6, 7, 8][1:3]','[6, 7]'],
'continue':['이번 차례는 여기서 그만하고 다음 차례로 넘어갑니다.'],
'lambda':['이름 없는 한 줄 함수입니다. 콜론 뒤가 돌려줄 값입니다.','(lambda x: x * 2)(5)','10'],
'sum':['모두 더합니다.','sum([1, 2, 3])','6'],
'min':['가장 작은 값입니다.','min([4, 2, 9])','2'],
'all':['모두 맞으면 True입니다.','all([True, False])','False'],
'abs':['부호를 뗀 크기입니다.','abs(-7)','7'],
'round':['반올림합니다. 둘째 값은 남길 소수 자리 수입니다.','round(3.14159, 2)','3.14'],
'float':['소수로 바꿉니다.','float("2.5")','2.5'],
'list':['리스트로 바꿉니다.','list(range(3))','[0, 1, 2]'],
'zip':['두 묶음에서 하나씩 짝지어 꺼냅니다.','list(zip([1, 2], ["a", "b"]))',"[(1, 'a'), (2, 'b')]"],
'enumerate':['번호와 값을 함께 꺼냅니다.','list(enumerate(["a", "b"]))',"[(0, 'a'), (1, 'b')]"],
'map':['모든 값에 같은 함수를 씁니다.','list(map(str, [1, 2]))',"['1', '2']"],
'filter':['조건에 맞는 값만 남깁니다.','list(filter(lambda x: x > 1, [1, 2, 3]))','[2, 3]'],
'sqrt':['제곱근입니다. 두 번 곱해서 그 값이 되는 수를 구합니다.','__import__("math").sqrt(16)','4.0','math.sqrt(16)'],
'islice':['끝없이 나오는 값에서 앞의 몇 개만 꺼냅니다.'],
'Counter':['무엇이 몇 번 나왔는지 세어 줍니다.'],
'.most_common':['Counter에서 많이 나온 순서로 꺼냅니다.'],
'.sort':['리스트 자체를 작은 순서로 바꿉니다. 돌려주는 값은 None입니다.'],
'.remove':['그 값을 찾아 하나 지웁니다.'],
'.add':['집합에 값을 하나 넣습니다. 이미 있으면 그대로입니다.'],
'.values':['딕셔너리의 값만 모아 줍니다.','list({"a": 1, "b": 2}.values())','[1, 2]','{"a": 1, "b": 2}.values()'],
'.items':['딕셔너리의 이름과 값을 짝으로 꺼냅니다.','list({"a": 1}.items())',"[('a', 1)]",'{"a": 1}.items()'],
'.upper':['영어를 대문자로 바꿉니다.','"abc".upper()','ABC'],
'.lower':['영어를 소문자로 바꿉니다.','"ABC".lower()','abc'],
'.strip':['양 끝의 빈칸을 없앱니다.','"  hi ".strip()','hi'],
'.replace':['앞의 글자를 뒤의 글자로 바꿉니다.','"바나나".replace("나", "다")','바다다'],
'.count':['몇 번 들어 있는지 셉니다.','"banana".count("a")','3'],
'.find':['처음 나오는 자리 번호입니다. 없으면 -1입니다.','"banana".find("n")','2'],
'.startswith':['그 글자로 시작하는지 봅니다.','"python".startswith("py")','True'],
'.splitlines':['글을 줄마다 나눠 리스트로 만듭니다.','"가\\n나".splitlines()',"['가', '나']"],
'.readlines':['파일의 모든 줄을 리스트로 읽습니다.'],
'.floor':['소수점 아래를 버립니다.','__import__("math").floor(3.7)','3','math.floor(3.7)'],
'.seed':['무작위의 시작점을 정합니다. 시작점이 같으면 같은 값이 나옵니다.'],
'.randint':['두 수 사이에서 아무 정수나 뽑습니다. 양 끝도 나올 수 있습니다.','random.randint(1, 6)'],
'.choice':['여럿 가운데 하나를 아무거나 뽑습니다.'],
'.mode':['가장 많이 나온 값입니다.','__import__("statistics").mode([1, 2, 2])','2','statistics.mode([1, 2, 2])'],
'.sub':['규칙에 맞는 곳을 모두 다른 글자로 바꿉니다.','__import__("re").sub("[0-9]", "*", "a1b2")','a*b*','re.sub("[0-9]", "*", "a1b2")'],
'.fullmatch':['글 전체가 규칙에 꼭 맞는지 봅니다.'],
'.heapify':['리스트를 가장 작은 값을 바로 꺼낼 수 있는 모양으로 바꿉니다.'],
'.arange':['range처럼 번호를 만들어 NumPy 배열로 줍니다.','np.arange(3)'],
'.reshape':['값은 그대로 두고 줄과 칸 수만 바꿉니다.','a.reshape(2, 3)'],
'.tolist':['보통 리스트로 바꿉니다.'],
'.sort_values':['표를 그 열의 값 순서로 늘어놓습니다.'],
'.to_dict':['딕셔너리로 바꿉니다.'],
'.concat':['표 여러 개를 이어 붙입니다.'],
'.get_height':['막대의 높이를 알려 줍니다.'],
'.save':['엑셀 파일로 저장합니다.'],
'.fetchone':['찾은 결과에서 한 줄만 꺼냅니다.']
};
const WORDS=(()=>{
// 글자(따옴표 안)와 메모는 빼고 이름과 기호만 모읍니다. f"{ }" 안의 식은 남깁니다
const code=s=>s.replace(/#.*$/gm,'').replace(/f("|')(.*?)\1/g,(m,a,b)=>' '+(b.match(/\{[^}]*\}/g)||[]).join(' ')).replace(/"[^"\n]*"|'[^'\n]*'/g,' ');
const all=s=>[...new Set([...code(s).matchAll(/\.\w+(?=\()|\b(?:elif|else|in|not|and|or|lambda|continue|True|False|None)\b|\b\w+(?=\()|\*\*|\+=|-=|!=|\w\[[^\]\n]*:[^\]\n]*\]/g)].map(m=>/^\w\[/.test(m[0])?'슬라이스':m[0]))];
let first,txt;
const build=()=>{first={};txt=CH.map(c=>c.l.map(l=>l[0]+' '+l[1]).join(' '));CH.forEach((c,i)=>{for(const l of c.l)for(const w of all(l[2]))first[w]??=i})};
const told=(w,c)=>{if(!txt)build();if(first[w]<=c)return true;const b=w.replace('.',''),r=/^\w+$/.test(b)?new RegExp('(^|[^A-Za-z_])'+b+'(?![A-Za-z_])'):null;return txt.some((t,i)=>i<=c&&(r?r.test(t):t.includes(b+' ')))};
// 코드에서 그 단원까지 배우지 않은 말. 코드가 스스로 만든 함수는 뺍니다
const miss=(src,c)=>all(src).filter(w=>!new RegExp('(def|class) '+w.replace(/\W/g,'')+'\\b').test(src)&&!told(w,c));
return{miss,of:(src,c)=>miss(src,c).filter(w=>WORD[w]).slice(0,3),name:w=>w.replace(/^\./,'')}})();
