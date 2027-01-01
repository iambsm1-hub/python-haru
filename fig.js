// 개념 그림: FIG['단원-개념'] (둘 다 0부터). 그림은 그 개념의 예제와 같은 값을 씁니다.
const FIG=(()=>{
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const box=(v,t='',c='')=>`<span class="bx ${c}"><small>${e(t)}</small><b>${e(v)}</b></span>`;       // 이름이 위에 붙은 상자
const row=(...a)=>`<div class="fr">${a.join('')}</div>`,to=(t='')=>`<span class="ar">${t?`<small>${e(t)}</small>`:''}→</span>`;
const say=t=>`<span class="fs">${e(t)}</span>`;
const tab=(h,r,on=()=>'')=>`<table><tr>${h.map(x=>`<th>${e(x)}</th>`).join('')}</tr>${r.map((l,i)=>`<tr class="${on(l,i)}">${l.map(x=>`<td>${e(x)}</td>`).join('')}</tr>`).join('')}</table>`;
// 작은 그래프: 가로 120, 세로 84 안에 그립니다
const plot=(name,inner)=>`<span class="pl"><svg viewBox="0 0 120 84" aria-hidden="true"><path class="ax" d="M10 4v70h106"/>${inner}</svg><small>${name}</small></span>`;
const bars=(a,w,gap,m)=>a.map((v,i)=>`<rect x="${18+i*(w+gap)}" y="${74-v/m*64}" width="${w}" height="${v/m*64}"/>`).join('');
const dots=p=>p.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.500"/>`).join('');
const g=(t,h)=>`<div class="fig" role="img" aria-label="${e(t)}">${h}</div>`;
return{
'0-1':g('age라는 이름표가 붙은 상자에 20이 들어 있음',row(say('20'),to('넣기'),box('20','age','on'))),
'0-2':g('x의 값이 1에서 3으로 바뀜',row(box('1','x'),to('x + 2'),box('3','x','on'))),
'1-2':g('7을 2개씩 묶으면 세 묶음이고 하나가 남음',row(box('● ●','묶음 1'),box('● ●','묶음 2'),box('● ●','묶음 3'),box('●','나머지','on'))+'<p>몫은 묶음의 수 3, 나머지는 남은 1</p>'),
'2-1':g('x가 2일 때 조건 x > 5가 틀려 else로 감',row(box('x > 5 ?','x는 2'),to('아니요'),box('작다','else','on'))+row(box('x > 5 ?','x가 7이면','dim'),to('예'),box('크다','if','dim'))),
'3-1':g('리스트 10, 20, 30의 번호는 0, 1, 2',row(box('10','0번','on'),box('20','1번'),box('30','2번'))+'<p>a[0]은 첫 칸의 10</p>'),
'4-1':g('range(2)는 0과 1이고 2는 들어가지 않음',row(box('0','첫째','on'),box('1','둘째','on'),box('2','빠짐','dim'))),
'5-2':g('4를 plus에 넣으면 5가 나옴',row(box('4','재료'),to(),box('x + 1','plus','on'),to('return'),box('5','결과'))),
'6-0':g('사과는 1200, 귤은 500과 짝지어 있음',row(box('1200','"사과"'),box('500','"귤"','on'))+'<p>번호 대신 이름으로 꺼냅니다</p>'),
'7-1':g('파이썬의 0번부터 2번 앞까지는 파이',row(box('파','0번','on'),box('이','1번','on'),box('썬','2번'))+'<p>s[0:2]는 2번 앞에서 멈춥니다</p>'),
'9-2':g('1, 2, 3, 4에서 2보다 큰 3과 4만 골라 10배',row(box('1','','dim'),box('2','','dim'),box('3','','on'),box('4','','on'))+row(say('x > 2인 것만'),to('x * 10'),box('30'),box('40'))),
'10-2':g('a에만 1, 둘 다 2와 3, b에만 4',row(box('1','a에만'),box('2  3','둘 다','on'),box('4','b에만'))+'<p>a & b는 가운데, a - b는 왼쪽</p>'),
'13-1':g('설계도 Dog 하나로 초코와 보리를 만듦',row(box('class Dog','설계도'),to('만들기'),box('초코','a.name','on'),box('보리','b.name','on'))),
'16-1':g('16개가 8, 4, 2, 1로 절반씩 줄어듦',row(box('16','개'),to(),box('8'),to(),box('4'),to(),box('2'),to(),box('1','','on'))+'<p>네 번 만에 하나만 남습니다. 백만 개도 스무 번이면 됩니다</p>'),
'21-0':g('스택은 나중에 넣은 나가 먼저 나옴',row(box('가','먼저 넣음'),box('나','나중에 넣음','on'),to('pop'),say('나'))),
'21-1':g('큐는 먼저 넣은 가가 먼저 나옴',row(say('가'),`<span class="ar"><small>popleft</small>←</span>`,box('가','맨 앞','on'),box('나'),box('다','방금 넣음'))),
'23-0':g('집과 역, 역과 학교가 이어져 있음',row(box('집'),'<span class="ar">↔</span>',box('역','','on'),'<span class="ar">↔</span>',box('학교'))+'<p>역에서는 집과 학교로 갈 수 있습니다</p>'),
'27-2':g('세로 합 5, 7, 9와 가로 합 6, 15',tab(['','','','axis=1'],[[1,2,3,'6'],[4,5,6,'15'],['5','7','9','← axis=0']],(l,i)=>i===2?'on':'')),
'28-0':g('줄 번호 0과 1, 열 item과 price가 있는 표',tab(['','item','price'],[['0','pen','500'],['1','cup','3000']])+'<p>맨 왼쪽은 줄 번호, 맨 위는 열 이름</p>'),
'29-0':g('A끼리 묶어 평균 20, B는 20',row(tab(['team','score'],[['A',10],['B',20],['A',30]],l=>l[0]==='A'?'on':''),to('묶기'),tab(['team','평균'],[['A',20],['B',20]],l=>l[0]==='A'?'on':''))),
'29-2':g('두 표에 모두 있는 id 1만 이어짐',row(tab(['id','n'],[[1,5],[2,6]],l=>l[0]===1?'on':''),say('+'),tab(['id','name'],[[1,'pen'],[3,'cup']],l=>l[0]===1?'on':''))+row(to('merge'),tab(['id','n','name'],[[1,5,'pen']],()=>'on'))),
'30-0':g('10에서 30으로 올랐다가 20으로 내려오는 선 그래프',row(plot('선 (plot)','<path class="ln" d="M20 62L62 14L104 38"/>'+dots([[20,62],[62,14],[104,38]])))),
'30-1':g('막대, 히스토그램, 산점도의 모양',row(plot('비교: 막대 (bar)',bars([3,5],30,16,5)),plot('퍼진 모양: hist',bars([1,2,3,1],22,1,3)),plot('관계: scatter',dots([[24,54],[62,32],[100,14]])))),
'33-1':g('고친 파일을 add로 고르고 commit으로 기록하고 push로 올림',row(box('고친 파일','내 폴더'),to('add'),box('고른 것','대기'),to('commit'),box('기록','내 PC','on'),to('push'),box('GitHub','인터넷')))
}})();
