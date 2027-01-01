// 쉬운 게임 3개: 시간 제한도 목숨도 없습니다. game.js와 같은 방법으로 시작하고 멈춥니다.
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),rnd=n=>Math.floor(Math.random()*n);
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
document.head.insertAdjacentHTML('beforeend',`<style>
.gsay{min-height:28px;margin:10px 0;font-weight:600;text-align:center}.gsay.good{color:var(--good)}.gsay.no{color:var(--bad)}
.rb{display:block;stroke:none;height:auto;aspect-ratio:1;width:100%;max-width:330px;margin:10px auto;border-radius:16px;background:#14183a}.rb .c{fill:#232a5c}.rb .r{transition:transform .3s}
.cmds{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:330px;margin:auto}.cmds button{min-height:56px;background:var(--tint);color:var(--blue)}.cmds svg{display:block;margin:auto;width:28px;height:28px;stroke-width:3}
.prog{display:flex;flex-wrap:wrap;gap:6px;min-height:44px;max-width:330px;margin:10px auto;padding:6px;border-radius:12px;border:2px dashed var(--line)}.prog i{width:32px;height:32px;border-radius:8px;background:var(--tint);color:var(--blue);display:grid;place-items:center;font-style:normal;font-weight:700}.prog i.on{background:#ffd0dc;color:#14183a}.prog i.no{background:var(--badbg);color:var(--bad)}.prog small{align-self:center;padding-left:6px}
.acts{display:grid;grid-template-columns:1fr 1fr 2fr;gap:8px;max-width:330px;margin:auto}.acts button{min-height:52px;background:var(--tint);color:var(--blue);padding:0 6px}.acts .run{background:#ff6b4a;color:#14183a}
.asp{max-width:330px;margin:14px auto 0}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.cards.k4{grid-template-columns:repeat(2,1fr)}.cards button{box-sizing:border-box;height:92px;min-height:0;margin:0;padding:6px;border:2px solid var(--line);background:#2b46dc;color:#fff;font-weight:700;font-size:1.05rem;line-height:1.35}.cards button.up{background:var(--bg);color:var(--ink)}.cards button.fit{background:var(--goodbg);color:var(--good);border-color:transparent;opacity:1}.cards .mono{font-family:var(--mono)}
.sky{position:relative;height:min(56vh,440px);overflow:hidden;border-radius:16px;background:linear-gradient(#232a5c,#14183a);touch-action:manipulation}.sky button{position:absolute;left:0;top:0;width:31%;height:92px;padding:0 2px 14px;background:none;color:#14183a;font:700 1rem/1.1 var(--mono)}.sky button svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}.sky button{z-index:1;isolation:isolate}.sky .pop{opacity:0;scale:1.4;transition:opacity .25s,scale .25s;pointer-events:none}
</style>`);

// ── 로봇 길찾기: 화살표로 명령을 쌓고 실행해 별까지 보냅니다 ──
GAMES.robot=(el,done)=>{
 const D={u:[0,-1,'↑','up'],d:[0,1,'↓','down'],l:[-1,0,'←','left'],r:[1,0,'→','right']},LV=[[4,0,2],[4,2,3],[4,3,4],[5,4,4],[5,5,5],[5,7,6]];
 let lv=0,score=0,map,cmd=[],miss=0,busy=false,over=false,show=false,ts=[];
 const later=(f,t)=>ts.push(setTimeout(()=>over||f(),t));
 const path=m=>{const q=[[m.a,'']],s=new Set([m.a+'']);while(q.length){const[p,w]=q.shift();if(p+''===m.b+'')return w;for(const k in D){const n=[p[0]+D[k][0],p[1]+D[k][1]];if(n[0]<0||n[1]<0||n[0]>=m.n||n[1]>=m.n||s.has(n+'')||m.w.has(n+''))continue;s.add(n+'');q.push([n,w+k])}}return null};
 const make=()=>{const[n,w,len]=LV[lv];for(;;){const all=mix(Array.from({length:n*n},(_,i)=>[i%n,Math.floor(i/n)])),m={n,a:all[0],b:all[1],w:new Set(all.slice(2,2+w).map(String))};m.p=path(m);if(m.p?.length===len)return m}};
 const ar={u:'M6 15l6-6 6 6',l:'M15 6l-6 6 6 6',d:'M6 9l6 6 6-6',r:'M9 6l6 6-6 6'},nm={l:'왼쪽',u:'위',d:'아래',r:'오른쪽'};
 el.innerHTML=`<div class="gbar"><span id="glv"></span><span id="gscore"></span></div><svg class="rb" id="rb" role="img" aria-label="로봇 지도"></svg><p class="gsay" id="gsay" role="status"></p><div class="cmds">${'ludr'.split('').map(k=>`<button data-cmd="${k}" aria-label="${nm[k]}으로"><svg viewBox="0 0 24 24"><path d="${ar[k]}"/></svg></button>`).join('')}</div><div class="prog" id="prog"></div><div class="acts"><button data-act="del">지우기</button><button data-act="hint">힌트</button><button data-act="run" class="run">출발</button></div><div class="asp" id="asp"></div>`;
 const $=i=>el.querySelector('#'+i),say=(t,c='')=>{$('gsay').textContent=t;$('gsay').className='gsay '+c};
 const bot=p=>{el.querySelector('.r').style.transform=`translate(${p[0]*20}px,${p[1]*20}px)`};
 const draw=()=>{const m=map;let g='';for(let y=0;y<m.n;y++)for(let x=0;x<m.n;x++){g+=`<rect class="c" x="${x*20+1}" y="${y*20+1}" width="18" height="18" rx="4"/>`;if(m.w.has([x,y]+''))g+=`<path d="M${x*20+4} ${y*20+16}l2-8 5-4 5 5 1 7z" fill="#8b93c4"/>`}
  if(show){let p=m.a;for(const k of m.p.slice(0,-1)){p=[p[0]+D[k][0],p[1]+D[k][1]];g+=`<circle cx="${p[0]*20+10}" cy="${p[1]*20+10}" r="2.500" fill="#ffd0dc"/>`}}
  g+=`<path transform="translate(${m.b[0]*20+10} ${m.b[1]*20+10})" d="M0-7l2 4.700 5 .4-3.800 3.300 1.200 5L0 3.800-4.400 6.400l1.200-5L-7-1.900l5-.4z" fill="#ffc53d"/><g class="r"><rect x="4" y="5" width="12" height="11" rx="3" fill="#14a06f"/><path d="M10 5V2" stroke="#6fe3b6" stroke-width="1.500"/><circle cx="10" cy="2" r="1.300" fill="#ff8b73"/><circle cx="7.500" cy="10" r="1.600" fill="#fff"/><circle cx="12.500" cy="10" r="1.600" fill="#fff"/></g>`;
  $('rb').setAttribute('viewBox',`0 0 ${m.n*20} ${m.n*20}`);$('rb').innerHTML=g;bot(m.a)};
 const list=(on=-1,bad)=>{$('prog').innerHTML=cmd.length?cmd.map((k,i)=>`<i class="${i===on?bad?'no':'on':''}">${D[k][2]}</i>`).join(''):'<small>화살표를 누르면 여기에 쌓입니다</small>';
  const L=[];for(let i=0;i<cmd.length;){let j=i;while(cmd[j]===cmd[i])j++;const f=D[cmd[i]][3]+'()';L.push(...j-i>1?[`for i in range(${j-i}):`,'    '+f]:[f]);i=j}
  $('asp').innerHTML=L.length?`<p class="kind">내 명령을 파이썬으로 쓰면</p><pre class="code">${esc(L.join('\n'))}</pre>`:''};
 const start=()=>{map=make();cmd=[];miss=0;show=false;busy=false;$('glv').textContent=lv+1+' / '+LV.length+'판';$('gscore').textContent='별 '+score+'개';draw();list();say(lv?'이번에도 별까지 보내 주세요.':'로봇을 별까지 보내 주세요.')};
 const run=()=>{if(!cmd.length)return say('먼저 화살표를 눌러 주세요.');busy=true;say('가는 중…');let p=map.a,i=0;
  const fail=(t,n)=>{miss++;list(n,true);say(t,'no');later(()=>{bot(map.a);busy=false},900)};
  const go=()=>{if(i===cmd.length)return fail('아직 별에 못 갔어요. 명령을 더 넣어 보세요.',-1);const n=[p[0]+D[cmd[i]][0],p[1]+D[cmd[i]][1]];list(i);
   if(n[0]<0||n[1]<0||n[0]>=map.n||n[1]>=map.n)return fail(`${i+1}번째 명령에서 밖으로 나가요.`,i);if(map.w.has(n+''))return fail(`${i+1}번째 명령에서 바위에 막혀요.`,i);
   p=n;bot(p);i++;later(p+''===map.b+''?()=>{const s=show||miss>1?1:miss?2:3;score+=s;$('gscore').textContent='별 '+score+'개';say(`도착! 별 ${s}개`,'good');lv++;later(()=>{if(lv===LV.length){stop();done(score)}else start()},1100)}:go,380)};go()};
 const hit=e=>{const b=e.target.closest('button');if(!b||busy||over)return;const d=b.dataset;if(d.cmd){if(cmd.length<16)cmd.push(d.cmd);list();say('')}else if(d.act==='del'){cmd.pop();list();say('')}else if(d.act==='hint'){show=true;draw();say('분홍 점을 따라가 보세요.')}else if(d.act==='run')run()};
 el.addEventListener('click',hit);function stop(){over=true;ts.forEach(clearTimeout);el.removeEventListener('click',hit)}
 GAMES.peek=()=>({path:map.p,lv,busy,score});start();return stop};

// ── 카드 뒤집기: 파이썬 낱말과 뜻을 짝지어 찾습니다 ──
const WORDS=[['print','보여주기'],['input','입력받기'],['if','만약'],['else','아니면'],['for','하나씩 반복'],['while','~하는 동안'],['def','함수 만들기'],['return','돌려주기'],['import','불러오기'],['int','정수'],['float','소수'],['str','글자'],['list','목록'],['len','길이'],['max','가장 큰 값'],['min','가장 작은 값'],['sum','합계'],['sorted','정렬하기'],['True','참'],['False','거짓'],['==','같다'],['!=','다르다'],['*','곱하기'],['%','나머지'],['#','메모'],['and','그리고'],['or','또는'],['not','반대로']];
GAMES.flip=(el,done)=>{
 const R=[4,6],deck=mix(WORDS);let rd=0,n=0,open=[],left,lock,over=false,ts=[];const later=(f,t)=>ts.push(setTimeout(()=>over||f(),t));
 el.innerHTML='<div class="gbar"><span id="glv"></span><span id="gscore"></span></div><p class="gsay" id="gsay" role="status"></p><div id="gc"></div>';const $=i=>el.querySelector('#'+i);let cs;
 const info=()=>{$('glv').textContent=rd+1+' / '+R.length+'판';$('gscore').textContent=n+'번 뒤집음'},say=(t,c='')=>{$('gsay').textContent=t;$('gsay').className='gsay '+c};
 const face=(b,up)=>{const c=cs[b.dataset.card];b.className=(up?'up':'')+(c[2]?'':' mono');b.textContent=up?c[1]:'?';b.setAttribute('aria-label',up?c[1]:'뒤집힌 카드')};
 const deal=()=>{const k=R[rd];cs=mix(deck.splice(0,k).flatMap(([a,b])=>[[a,a,0],[a,b,1]]));left=k;open=[];lock=true;$('gc').innerHTML=`<div class="cards k${k}">${cs.map((_,i)=>`<button data-card="${i}"></button>`).join('')}</div>`;const all=[...el.querySelectorAll('[data-card]')];all.forEach(b=>face(b,true));info();say('자리를 잘 봐 두세요.');later(()=>{all.forEach(b=>face(b,false));lock=false;say('낱말과 뜻을 짝지어 보세요.')},k*800)};
 const hit=e=>{const b=e.target.closest('[data-card]');if(!b||lock||over||b.disabled||open.includes(b))return;face(b,true);open.push(b);if(open.length<2)return;n++;info();const[x,y]=open.map(b=>cs[b.dataset.card]);
  if(x[0]===y[0]){for(const o of open){o.classList.add('fit');o.disabled=true}const w=WORDS.find(w=>w[0]===x[0]);say(`${w[0]} : ${w[1]}`,'good');open=[];if(!--left){lock=true;later(()=>{if(++rd===R.length){stop();done(n)}else deal()},1000)}}
  else{lock=true;const o=open;open=[];later(()=>{o.forEach(b=>face(b,false));lock=false},1100)}};
 el.addEventListener('click',hit);function stop(){over=true;ts.forEach(clearTimeout);el.removeEventListener('click',hit)}
 GAMES.peek=()=>({cards:cs.map(c=>c[0]),lock,rd});deal();return stop};

// ── 풍선 터뜨리기: 말한 종류의 값만 누릅니다 ──
const KINDS={int:['숫자',()=>String(rnd(4)?rnd(100):-1-rnd(9)),'숫자'],str:['따옴표가 있는 글자',()=>`"${['하이','사과','cat','7','안녕','hi','봄','42'][rnd(8)]}"`,'글자'],bool:['참과 거짓',()=>['True','False'][rnd(2)],'참과 거짓'],list:['목록(리스트)',()=>['[1, 2]','[5]','[3, 4]','[ ]'][rnd(4)],'목록']};
const josa=w=>w.endsWith('자')?'예요':'이에요';
GAMES.balloon=(el,done)=>{
 const ms=mix(Object.keys(KINDS)).slice(0,3),COL=['#ffd0dc','#6fe3b6','#ffd68a','#a9b8ff'];let m=0,score=0,bs=[],left,wait=0,last=0,raf,over=false,quiet=0,plan,lane=-1;
 el.innerHTML='<div class="gbar"><span id="glv"></span><span id="gscore"></span></div><p class="task" id="gtask" style="text-align:center;margin-bottom:10px"></p><div class="sky" id="sky"></div><p class="gsay" id="gsay" role="status"></p>';const $=i=>el.querySelector('#'+i),sky=$('sky');
 const say=(t,c='')=>{$('gsay').textContent=t;$('gsay').className='gsay '+c};
 const begin=()=>{const k=ms[m],rest=Object.keys(KINDS).filter(x=>x!==k);plan=mix([...Array(6).fill(k),...Array.from({length:5},()=>rest[rnd(3)])]);wait=600;$('glv').textContent=m+1+' / '+ms.length+'판';$('gscore').textContent=score+'점';$('gtask').textContent=KINDS[k][0]+' 풍선만 터뜨리세요';say('놓쳐도 괜찮아요. 천천히 하세요.')};
 const add=()=>{const k=plan.pop(),b=document.createElement('button');let l;do l=rnd(3);while(l===lane);lane=l;b.dataset.kind=k;b.innerHTML=`<svg viewBox="0 0 64 92" preserveAspectRatio="none" aria-hidden="true"><path d="M32 74v18" stroke="#fff8" stroke-width="1.500"/><ellipse cx="32" cy="38" rx="31" ry="37" fill="${COL[rnd(4)]}" stroke="none"/><path d="M27 78l5-5 5 5z" fill="#fff" stroke="none"/></svg><span>${esc(KINDS[k][1]())}</span>`;sky.append(b);bs.push({b,l,y:sky.clientHeight})};
 const frame=t=>{if(over)return;raf=requestAnimationFrame(frame);const dt=Math.min(50,t-(last||t));last=t;wait-=dt;if(plan.length&&wait<=0){add();wait=1250}
  const v=(sky.clientHeight+92)/7500;bs=bs.filter(o=>{if(!o.dead)o.y-=v*dt;if(o.y<-92){o.b.remove();return false}o.b.style.transform=`translate(${o.l*107+4}%,${o.y}px)`;return !o.gone});
  if(!plan.length&&!bs.length){if(++m===ms.length){stop();return done(score)}begin()}};
 const hit=e=>{const b=e.target.closest('[data-kind]');if(!b||over)return;const o=bs.find(x=>x.b===b);if(!o||o.dead)return;const k=b.dataset.kind;
  if(k===ms[m]){o.dead=true;b.classList.add('pop');setTimeout(()=>{o.gone=true;b.remove()},260);score++;$('gscore').textContent=score+'점';say('좋아요!','good')}
  else{const w=KINDS[k][2];say(`${b.textContent} : 이건 ${w}${josa(w)}.`,'no')}};
 sky.addEventListener('pointerdown',hit);const key=e=>{if(e.detail===0)hit(e)};sky.addEventListener('click',key);
 function stop(){over=true;cancelAnimationFrame(raf);sky.removeEventListener('pointerdown',hit);sky.removeEventListener('click',key)}
 GAMES.peek=()=>({want:ms[m],m,score});begin();raf=requestAnimationFrame(frame);return stop};
GAMES.words=WORDS;
}
