// 코드 게임 3개. 각 게임은 (그릴 곳, 끝났을 때 부를 함수, 쓸 문제, 쉬움이면 참)을 받아 시작하고, 멈추는 함수를 돌려줍니다.
const GAMES={};
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

// ── 코드 뱀: 조각을 순서대로 먹어 한 줄 코드를 완성합니다 ──
const LINES=[['화면에 1을 보여줘','print ( 1 )'],['x에 5를 넣어','x = 5'],['a에 1을 더해','a += 1'],['0, 1, 2를 하나씩 꺼내 반복해','for i in range(3) :'],['x가 3보다 크면','if x > 3 :'],['리스트 a의 첫 값을 b에 넣어','b = a [ 0 ]'],['a 맨 뒤에 9를 붙여','a . append ( 9 )'],['x와 y가 같으면','if x == y :'],['n이 0보다 큰 동안','while n > 0 :'],['x를 받는 함수 f를 만들어','def f ( x ) :'],['a와 b를 더해 돌려줘','return a + b'],['입력받아 숫자로 바꿔 n에 넣어','n = int ( input() )'],['a의 길이를 보여줘','print ( len(a) )'],['math 도구를 불러와','import math'],['k가 d에 없으면','if k not in d :']];
const EASY=[['화면에 "하이"를 보여줘','print ( "하이" )'],['a에 b를 넣어','a = b'],['n에 1을 더해','n += 1'],['x가 3보다 크면','if x > 3'],['random 도구를 불러와','import random'],['x를 화면에 보여줘','print ( x )'],['a와 b가 같으면','if a == b'],['x를 돌려줘','return x'],['이름에 글자를 넣어','name = "민수"']];
GAMES.snake=(el,done,_,easy)=>{
 const N=8,U=N*10;let body,dir,turn,foods,life=easy?5:3,score=0,line,at,deck=mix(easy?EASY:LINES),timer=0,hint=0,over=false,paused=true,msg='';
 el.innerHTML=`<p class="task" id="gtask"></p><div class="made" id="gmade"></div><div class="gbar"><span id="glife"></span><span id="gscore"></span></div>
 <svg class="board" id="board" viewBox="0 0 80 80" role="img" aria-label="뱀 게임판"></svg>
 <div class="pad">${[['u','위','M6 15l6-6 6 6'],['l','왼쪽','M15 6l-6 6 6 6'],['d','아래','M6 9l6 6 6-6'],['r','오른쪽','M9 6l6 6-6 6']].map(([k,n,p])=>`<button data-dir="${k}" aria-label="${n}" style="grid-area:${k}"><svg viewBox="0 0 24 24"><path d="${p}"/></svg></button>`).join('')}</div>`;
 const $=i=>el.querySelector('#'+i),D={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
 const home=()=>{body=[[4,4],[3,4],[2,4]];dir=[1,0];turn=[]};
 const free=()=>{let p;do p=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)];while([...body,...foods].some(b=>b[0]===p[0]&&b[1]===p[1])||foods.some(f=>f[1]===p[1]&&Math.abs(f[0]-p[0])<2)||Math.abs(p[0]-body[0][0])+Math.abs(p[1]-body[0][1])<2);return p};
 const serve=()=>{foods=[];const t=line[1],want=t[at],extra=mix([...new Set([...t.slice(at+1),...t.slice(0,at),')',':','=','x'])].filter(x=>x!==want)).slice(0,easy?1:2);
  for(const w of mix([want,...extra]))foods.push([...free(),w])};
 const next=()=>{if(!deck.length)deck=mix(easy?EASY:LINES);const l=deck.pop();line=[l[0],l[1].split(' ')];at=0;hint=0;serve()};
 const text=()=>{$('gtask').textContent=line[0];$('gmade').innerHTML=line[1].map((t,i)=>`<i class="${i<at?'on':i===at?'now':''}">${easy||i<at||(hint&&i===at)?esc(t):'?'}</i>`).join('');
  $('glife').textContent='목숨 '+life;$('gscore').textContent='완성 '+score+(easy?' / 5줄':'줄')};
 const paint=()=>{const c=p=>p[0]*10+5+' '+(p[1]*10+5);let g='';for(let y=0;y<N;y++)for(let x=0;x<N;x++)if((x+y)%2)g+=`<rect x="${x*10}" y="${y*10}" width="10" height="10" class="g"/>`;
  body.forEach((b,i)=>{if(i)g+=`<rect x="${b[0]*10+1}" y="${b[1]*10+1}" width="8" height="8" rx="3" class="s${i%2}"/>`});
  const h=body[0],[dx,dy]=dir,ex=dy*2,ey=dx*2;g+=`<rect x="${h[0]*10+.3}" y="${h[1]*10+.3}" width="9.400" height="9.400" rx="4" class="h"/>`+[1,-1].map(s=>`<circle cx="${h[0]*10+5+dx*2+ex*s}" cy="${h[1]*10+5+dy*2+ey*s}" r="1.300" fill="#fff"/><circle cx="${h[0]*10+5+dx*2.500+ex*s}" cy="${h[1]*10+5+dy*2.500+ey*s}" r=".7" fill="#14183a"/>`).join('');
  for(const f of foods){const s=Math.max(3.1,Math.min(4.6,14/f[2].length)),w=Math.max(9.6,f[2].length*s*.6+2),x=Math.min(U-w,Math.max(0,f[0]*10+5-w/2));
   g+=`<rect x="${x}" y="${f[1]*10+1}" width="${w}" height="8" rx="2" class="f"${easy&&f[2]===line[1][at]?' style="fill:#6fe3b6"':''}/><text x="${x+w/2}" y="${f[1]*10+5}" font-size="${s}">${esc(f[2])}</text>`}
  if(paused||msg)g+=`<rect width="${U}" height="${U}" fill="#14183acc"/><text x="40" y="36" class="big1">${msg||'누르면 시작'}</text><text x="40" y="46" class="sm">${msg?'누르면 계속':easy?'초록 조각을 차례로 먹으세요':'다음에 올 조각을 먹으세요'}</text>`;
  $('board').innerHTML=g};
 const hurt=m=>{life--;hint=1;if(life<=0){stop();return done(score)}msg=m;paused=true;home();serve();text();paint()};
 const tick=()=>{if(over)return;timer=setTimeout(tick,easy?480:Math.max(190,340-score*10));if(paused)return;
  if(turn.length){const t=turn.shift();if(t[0]+dir[0]||t[1]+dir[1])dir=t}
  const h=[(body[0][0]+dir[0]+N)%N,(body[0][1]+dir[1]+N)%N],hit=foods.findIndex(f=>f[0]===h[0]&&f[1]===h[1]);
  if(!easy&&body.slice(0,-1).some(b=>b[0]===h[0]&&b[1]===h[1]))return hurt('몸에 부딪혔어요');
  body.unshift(h);
  if(hit<0)body.pop();else if(foods[hit][2]===line[1][at]){at++;hint=0;if(at===line[1].length){score++;if(body.length>(easy?5:8))body.length=4;if(easy&&score===5){stop();return done(score)}next()}else{body.pop();serve()}}else return hurt('순서가 달라요');
  text();paint()};
 const go=k=>{if(paused){paused=false;msg=''}if(turn.length<2)turn.push(D[k]);};
 let sx=null,sy;const b=$('board');
 const down=e=>{sx=e.clientX;sy=e.clientY},up=e=>{if(sx===null)return;const x=e.clientX-sx,y=e.clientY-sy;sx=null;if(Math.max(Math.abs(x),Math.abs(y))<14){if(paused){paused=false;msg='';paint()}return}go(Math.abs(x)>Math.abs(y)?x>0?'r':'l':y>0?'d':'u')};
 b.addEventListener('pointerdown',down);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',()=>sx=null);
 const pad=e=>{const k=e.target.closest('[data-dir]')?.dataset.dir;if(k){e.preventDefault();go(k)}};el.addEventListener('pointerdown',pad);
 const padKey=e=>{const k=e.target.closest('[data-dir]')?.dataset.dir;if(k&&e.detail===0)go(k)};el.addEventListener('click',padKey);
 const keys=e=>{const k={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[e.key];if(k){e.preventDefault();go(k)}};addEventListener('keydown',keys);
 const hide=()=>{if(document.hidden&&!paused){paused=true;msg='잠시 멈춤';paint()}};document.addEventListener('visibilitychange',hide);
 function stop(){over=true;clearTimeout(timer);removeEventListener('keydown',keys);el.removeEventListener('pointerdown',pad);el.removeEventListener('click',padKey);document.removeEventListener('visibilitychange',hide)}
 GAMES.peek=()=>({head:body[0],dir,food:foods.find(f=>f[2]===line[1][at]),bad:foods.filter(f=>f[2]!==line[1][at]),body,score,life});   // 시험용
 home();next();text();paint();tick();return stop};

// ── 스피드 OX: 60초 동안 실행 결과가 맞는지 판단합니다 ──
GAMES.speed=(el,done,pool,easy)=>{
 let end=Date.now()+60000,nth=0,score=0,combo=0,deck=[],cur,lock=false,over=false;
 el.innerHTML='<div class="gbar"><span id="gtime"></span><span id="gcombo"></span><span id="gscore"></span></div><div class="track"><i id="gfill"></i></div><div id="gcard"></div><div class="ox"><button data-ox="1">맞다</button><button data-ox="0">아니다</button></div>';
 const $=i=>el.querySelector('#'+i);
 const next=()=>{if(!deck.length)deck=mix(pool);const q=deck.pop(),yes=Math.random()<.5;cur={q,yes};lock=false;
  $('gcard').innerHTML=`<pre class="code">${esc(q.c.join('\n'))}</pre><p class="kind">실행 결과가 이것이다?</p><pre class="term">${esc(yes?q.o[0]:q.o[1+Math.floor(Math.random()*(q.o.length-1))])}</pre>`};
 const info=()=>{if(easy){$('gtime').textContent=Math.min(10,nth+1)+' / 10문제';$('gfill').style.width=nth*10+'%';$('gscore').textContent=score+'개 맞힘';return}const l=Math.max(0,end-Date.now());$('gtime').textContent=Math.ceil(l/1000)+'초';$('gfill').style.width=l/600+'%';$('gscore').textContent=score+'점';$('gcombo').textContent=combo>1?combo+'연속':''};
 const tick=setInterval(()=>{info();if(!easy&&Date.now()>=end){stop();done(score)}},200);
 const hit=e=>{const b=e.target.closest('[data-ox]');if(!b||lock||over)return;lock=true;const ok=(b.dataset.ox==='1')===cur.yes;
  if(ok){combo++;score+=!easy&&combo>=5?2:1}else{combo=0;end-=3000}
  const t=$('gcard').querySelector('.term');t.className='term '+(ok?'yes':'noo');if(!ok)t.textContent='정답: '+cur.q.o[0]+(easy?'\n'+cur.q.e.at(-1):'');nth++;info();setTimeout(()=>{if(over)return;if(easy&&nth===10){stop();return done(score)}next();info()},easy?ok?600:2600:ok?250:1300)};
 el.addEventListener('click',hit);function stop(){over=true;clearInterval(tick);el.removeEventListener('click',hit)}
 next();info();return stop};

// ── 짝 맞추기: 코드와 결과를 잇습니다. 빠를수록 좋습니다 ──
GAMES.pair=(el,done,pool,easy)=>{
 const R=3,K=easy?3:4,slip=new Set();let all=[],round=0,left=null,ok=0,add=0,t0=Date.now(),over=false;
 for(const r of mix(pool))if(all.length<R*K&&!all.some(x=>x[4]===r[4]))all.push(r);
 el.innerHTML='<div class="gbar"><span id="gtime"></span><span id="gscore"></span></div><p class="kind">코드를 누르고, 알맞은 결과를 누르세요.</p><div class="pairs" id="gp"></div>';
 const $=i=>el.querySelector('#'+i),sec=()=>Math.round((Date.now()-t0)/1000)+add,info=()=>{$('gtime').textContent=easy?'천천히 하세요':sec()+'초';$('gscore').textContent=round+1+' / '+R+'판'};
 const deal=()=>{const s=all.slice(round*K,round*K+K);ok=0;left=null;$('gp').innerHTML='<div>'+mix(s).map(r=>`<button data-l="${all.indexOf(r)}">${esc(r[3])}</button>`).join('')+'</div><div>'+mix(s).map(r=>`<button data-r="${all.indexOf(r)}">${esc(r[4])}</button>`).join('')+'</div>'};
 const tick=setInterval(info,500);
 const hit=e=>{const b=e.target.closest('button');if(!b||over)return;
  if(b.dataset.l){left?.classList.remove('sel');left=b;b.classList.add('sel');return}
  if(!b.dataset.r||!left)return;const l=left;
  if(l.dataset.l===b.dataset.r){for(const x of[l,b]){x.className='fit';x.disabled=true}left=null;if(++ok===K){if(++round===R){const s=easy?R*K-slip.size:sec();stop();return setTimeout(()=>done(s),350)}setTimeout(()=>{if(!over){deal();info()}},400)}}
  else{slip.add(l.dataset.l);add+=3;info();b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),350)}};
 el.addEventListener('click',hit);function stop(){over=true;clearInterval(tick);el.removeEventListener('click',hit)}
 deal();info();return stop};
GAMES.lines=[...LINES,...EASY];
GAMES.easyPairs=()=>{const E=['7 % 2','10 / 4','len("파이썬")','"하" * 3','"ab" + "cd"','"hello"[0]','[1, 2, 3][1]','max(3, 9, 4)','sum([1, 2, 3, 4])','sorted([3, 1, 2])','not True','abs(-20)','"Cat".upper()','int("12") + 1'];return[...GAMES.pairs.filter(p=>E.includes(p[3])),...[['3 + 4','7'],['10 - 2','8'],['5 * 3','15'],['5 > 3','True'],['1 == 2','False'],['min(6, 4, 8)','4'],['"a" + "b"','ab']].map(p=>['','','',...p])]};
GAMES.pairs=[["","","","7 // 2","3"],["","","","7 % 2","1"],["","","","2 ** 5","32"],["","","","10 / 4","2.5"],["","","","len(\"파이썬\")","3"],["","","","\"하\" * 3","하하하"],["","","","\"ab\" + \"cd\"","abcd"],["","","","\"hello\"[0]","h"],["","","","\"hello\"[-2:]","lo"],["","","","[1, 2, 3][1]","2"],["","","","max(3, 9, 4)","9"],["","","","sum([1, 2, 3, 4])","10"],["","","","sorted([3, 1, 2])","[1, 2, 3]"],["","","","list(range(4))","[0, 1, 2, 3]"],["","","","\"a,b\".split(\",\")","['a', 'b']"],["","","","\"-\".join(\"abc\")","a-b-c"],["","","","3 == 3.5","False"],["","","","not True","False"],["","","","5 > 3 and 2 > 4","False"],["","","","int(\"12\") + 1","13"],["","","","str(12) + \"1\"","121"],["","","","abs(-20)","20"],["","","","round(3.14159, 2)","3.14"],["","","","{\"a\": 7}[\"a\"]","7"],["","","","len({1, 1, 2, 2, 2, 2})","2"],["","","","\"Cat\".upper()","CAT"],["","","","[n * 2 for n in [5, 6]]","[10, 12]"],["","","","\"py\" in \"python\"","True"],["","","","list(\"가나\")","['가', '나']"],["","","","(1, 2) + (3,)","(1, 2, 3)"],["","","","min(\"b\", \"a\")","a"],["","","","[0] * 3","[0, 0, 0]"],["","","","\"x1y\".replace(\"1\", \"-\")","x-y"],["","","","divmod(17, 5)","(3, 2)"],["","","","bool([])","False"],["","","","\"abc\".find(\"c\") + 20","22"]];
}
