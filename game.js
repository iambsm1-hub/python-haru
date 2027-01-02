// 코드 게임 5개. 조작은 모두 "누르기" 하나이고, 시간 제한과 실패가 없습니다.
// 시작: GAMES.이름(그릴 곳, 끝났을 때 부를 함수(점수), 도구) → 멈추는 함수
// 도구: {best: 지금까지 기록, mem: 배운 데까지의 단원(0부터), mark(n): 판을 깬 기록 저장, paint: 코드 색칠, bugs: 버그 잡기 문제}
const GAMES={};
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),int=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=int(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
document.head.insertAdjacentHTML('beforeend',`<style>
#stage{display:flex;flex-direction:column;min-height:calc(100vh - 68px);min-height:calc(100dvh - 68px)}
.glv{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:700;font-variant-numeric:tabular-nums}.glv button{width:48px;min-height:44px;padding:0;display:grid;place-items:center;color:var(--blue)}.glv button:disabled{opacity:.25}.glv svg{width:26px;height:26px}.glv small{font-weight:500;color:var(--mut)}
.goal{font-size:1.15rem;font-weight:700;line-height:1.45;margin:4px 0 10px}
.map{display:block;stroke:none;width:100%;height:auto;max-height:24vh;border-radius:16px;background:#14183a}.map .c{fill:#232a5c}.map .r{transition:transform .28s}.map .hit{animation:bump .3s}@keyframes bump{50%{opacity:.35}}
.code.gcode{padding:10px 0;margin:10px 0 0;line-height:1.75;flex:none}.gcode .l{padding:0 14px 0 calc(16px + 1.6em);text-indent:-1.6em;border-left:5px solid transparent}.gcode .l.on{background:#3a4496;border-color:var(--hit)}.gcode .l.bad{background:#6b2338;border-color:#ff8b73}
.slot{display:inline-block;text-indent:0;min-width:3.4em;min-height:36px;padding:0 10px;margin:2px 1px;border-radius:9px;border:2px dashed #8f9ae0;background:#232a5c;color:#fff;font:600 .95rem/32px var(--mono);vertical-align:middle;white-space:pre}.slot.full{border-style:solid}.slot.cur{border-color:#ff8b73;box-shadow:0 0 0 3px #ff8b7355}
.gsay{min-height:3em;margin:0 0 8px;display:grid;align-items:center;font-weight:600;line-height:1.5}.gsay.good{color:var(--good)}.gsay.no{color:var(--bad)}
.gdock{position:sticky;bottom:0;margin-top:auto;background:var(--bg);padding:6px 0 14px;border-top:1px solid var(--line)}
.gchips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.gchips button{min-height:54px;min-width:64px;padding:4px 16px;border-radius:14px;background:var(--tint);color:var(--blue);font:600 1.05rem/1.3 var(--mono);white-space:pre-wrap}.gchips button:active{background:var(--hit);color:#1c0802}.gchips button:disabled{opacity:.28}.gchips .no{background:var(--badbg);color:var(--bad)}.gchips .yes{background:var(--goodbg);color:var(--good);opacity:1}
.gacts{display:grid;grid-template-columns:1fr 2fr;gap:10px;margin-top:10px}.gacts:empty{display:none}.gacts button{min-height:54px;margin:0}.gacts .wide{grid-column:1/-1}
.pics{display:grid;grid-template-columns:1fr 1fr;gap:12px}.pics figure{margin:0;background:#14183a;border-radius:16px;padding:10px;text-align:center}.pics figcaption{color:#c9d0ff;font-size:.85rem;font-weight:600;margin-bottom:6px}.pics svg{display:block;width:100%;height:auto;max-height:18vh;stroke:none}
.lineq{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:52px;padding:6px 8px;margin:4px 12px 4px 0;border-radius:10px;border:2px dashed #8f9ae0}.lineq button{min-height:38px;padding:0 10px;border-radius:9px;background:#3a4496;color:#fff;font:600 .95rem/1.2 var(--mono);white-space:pre}.lineq .no{background:#6b2338;box-shadow:inset 0 0 0 2px #ff8b73}.lineq small{color:#c9d0ff;text-indent:0;font-family:Pretendard,system-ui,sans-serif}.lineq.ok{border-style:solid;border-color:#6fe3b6}
.boxes{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;min-height:92px;align-items:flex-end;margin-top:14px;text-align:center}.boxes .bx b{font-size:1.25rem;min-width:3.4em;padding:10px 12px}.boxes .ask b{border-color:var(--hit);border-style:dashed;color:var(--hit)}.boxes .got b{border-color:var(--good);background:var(--goodbg);color:var(--good)}
.bugs{display:grid;gap:6px;margin-top:10px}.bugs button{min-height:50px;padding:8px 14px;text-align:left;border-radius:12px;background:var(--code);color:#f4f5ff;font:500 .95rem/1.5 var(--mono);white-space:pre-wrap;border:2px solid transparent;position:relative}.bugs .fine{opacity:.5}.bugs .fixed{border-color:#6fe3b6}
.want{display:grid;grid-template-columns:1fr 1fr;gap:10px}.want div{background:var(--card);border-radius:14px;padding:10px 14px;font:500 .95rem/1.5 var(--mono);white-space:pre-wrap;overflow-wrap:anywhere}.want small{display:block;font:600 .8rem/1.6 Pretendard,system-ui,sans-serif;color:var(--mut)}.want .b{background:var(--badbg);color:var(--bad)}
@media (max-height:720px){.map{max-height:20vh}.pics svg{max-height:15vh}}
</style>`);
const AR={p:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',n:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'};
const shell=(el,nav)=>{el.innerHTML=`<div class="glv">${nav?`<button data-nav="-1" aria-label="앞 판">${AR.p}</button>`:''}<span id="glv"></span>${nav?`<button data-nav="1" aria-label="다음 판">${AR.n}</button>`:'<span id="gsc"></span>'}</div><p class="goal" id="goal"></p><div id="pic"></div><div id="gcode"></div><div class="gdock"><p class="gsay" id="gsay" role="status"></p><div class="gchips" id="gchips"></div><div class="gacts" id="gacts"></div></div>`;
 const $=i=>el.querySelector('#'+i);return{$,say(t,c=''){$('gsay').textContent=t;$('gsay').className='gsay '+c}}};

// ── 빈칸에 코드 조각을 넣어 푸는 두 게임의 공통 부분 ──
// 판 = {t: 할 일, c: 코드({0}이 빈칸), s: [빈칸마다 고를 조각], a: [모범 답 번호]}
const slots=(el,done,x,LV,G)=>{
 const{$,say}=shell(el,true);let lv=x.best||0,top=lv,val,cur,busy,won,over=false,ts=[];if(lv===LV.length)lv=0;
 const later=(f,t)=>ts.push(setTimeout(()=>over||f(),t)),code=v=>LV[lv].c.replace(/\{(\d)\}/g,(_,i)=>v[i]??'?');
 const api={$,say,later,get L(){return LV[lv]},get val(){return val},code,line(i,c='on'){el.querySelectorAll('.gcode .l').forEach((l,k)=>l.className='l '+(k===i?c:''))},busy(b){busy=b;ui()},
  win(t){won=true;busy=false;top=Math.max(top,lv+1);say(t,'good');x.mark(Math.min(top,12));ui()}};
 const draw=()=>{$('gcode').className='code gcode';$('gcode').innerHTML=LV[lv].c.split('\n').map(l=>`<span class="l">${l.split(/(\{\d\})/).map(p=>{const m=/^\{(\d)\}$/.exec(p);if(!m)return x.paint(p);const i=+m[1],v=val[i];return `<button class="slot ${v===undefined?'':'full'} ${i===cur&&!won?'cur':''}" data-slot="${i}" aria-label="빈칸 ${i+1}${v===undefined?'':' '+esc(v)}">${v===undefined?'?':esc(v)}</button>`}).join('')}</span>`).join('')};
 const ui=()=>{$('glv').innerHTML=`${lv+1} / ${LV.length}판 <small>${esc(LV[lv].k)}</small>`;const[a,b]=el.querySelectorAll('[data-nav]');a.disabled=busy||lv===0;b.disabled=busy||lv>=Math.min(top,LV.length-1);
  $('gchips').innerHTML=won?'':LV[lv].s[cur].map((t,i)=>`<button data-chip="${i}" ${busy?'disabled':''}>${esc(t)}</button>`).join('');
  $('gacts').innerHTML=won?`<button class="go wide" data-act="next">${lv+1<LV.length?'다음 판':'결과 보기'}</button>`:G.run?`<button class="sub" data-act="hint" ${busy?'disabled':''}>힌트</button><button class="go" data-act="run" ${busy||val.includes(undefined)?'disabled':''}>실행</button>`:'<button class="sub wide" data-act="hint">힌트</button>'};
 const open=n=>{ts.forEach(clearTimeout);ts=[];lv=n;val=LV[n].s.map(()=>undefined);cur=0;busy=won=false;$('goal').textContent=LV[n].t;say(n?'':G.help);draw();ui();G.open(api)};
 const put=(i,v)=>{val[i]=v;const n=val.indexOf(undefined);if(n>=0)cur=n;say('');draw();ui();G.put?.(api,!val.includes(undefined))};
 const hit=e=>{const b=e.target.closest('button');if(!b||b.disabled||busy||over)return;const d=b.dataset;
  if(d.nav)return open(lv+ +d.nav);if(d.act==='next'){if(lv+1<LV.length)return open(lv+1);stop();return done(LV.length)}if(won)return;
  if(d.slot){cur=+d.slot;draw();ui()}else if(d.chip)put(cur,LV[lv].s[cur][d.chip]);else if(d.act==='run')G.run(api);
  else if(d.act==='hint'){const L=LV[lv],i=L.a.findIndex((a,i)=>val[i]!==L.s[i][a]);if(i<0)return say('이대로 실행해 보세요.');cur=i;const v=L.s[i][L.a[i]];put(i,v);if(!won)say(`${i+1}번째 빈칸에 ${v} 넣었어요.`)}};
 el.addEventListener('click',hit);function stop(){over=true;ts.forEach(clearTimeout);el.removeEventListener('click',hit)}
 // 시험용: 다음에 누를 곳
 GAMES.peek=()=>({lv,busy,won,next:won?'[data-act=next]':busy?null:(()=>{const L=LV[lv],i=L.a.findIndex((a,i)=>val[i]!==L.s[i][a]);return i<0?'[data-act=run]':i===cur?`[data-chip="${L.a[i]}"]`:`[data-slot="${i}"]`})()});
 open(lv);return stop};

// ── 1. 로봇 코딩: 지도 S 출발, G 별, # 바위 ──
const R='right()',L_='left()',U='up()',D_='down()';
const BOT=[
{k:'순서',t:'로봇을 별까지 보내세요',m:['S.G'],c:'right()\n{0}',s:[[U,R,L_]],a:[1]},
{k:'순서',t:'바위를 돌아 별까지 가세요',m:['S..','##G'],c:'{0}\n{1}\n{2}',s:[[R,D_,L_],[D_,R,U],[R,U,D_]],a:[0,1,2]},
{k:'순서',t:'위로 올라가서 별까지 가세요',m:['..G','S#.'],c:'{0}\n{1}\n{2}',s:[[R,U,D_],[U,R,D_],[L_,D_,R]],a:[1,1,2]},
{k:'반복 for',t:'같은 줄을 몇 번 반복할까요?',m:['S...G'],c:'for i in range({0}):\n    right()',s:[['2','3','4']],a:[2]},
{k:'반복 for',t:'무엇을 반복해야 할까요?',m:['S#','..','..','.G'],c:'for i in range(3):\n    {0}\n{1}',s:[[R,D_,U],[R,D_,L_]],a:[1,0]},
{k:'반복 두 번',t:'가로로 몇 칸, 세로로 몇 칸인가요?',m:['S...','###.','###G'],c:'for i in range({0}):\n    right()\nfor i in range({1}):\n    down()',s:[['2','3','4'],['1','2','3']],a:[1,1]},
{k:'묶어서 반복',t:'계단을 내려가세요. 두 줄을 함께 반복해요',m:['S.##','#..#','##..','###G'],c:'for i in range(3):\n    {0}\n    {1}',s:[[R,D_,L_],[R,U,D_]],a:[0,2]},
{k:'반복 while',t:'별에 닿을 때까지 계단을 올라가세요',m:['###G','##..','#..#','S.##'],c:'while not star():\n    {0}\n    {1}',s:[[U,R,D_],[U,R,L_]],a:[1,0]},
{k:'조건 if',t:'오른쪽이 막혔으면 어디로 갈까요?',m:['S.#..','#..#.','##..G'],c:'while not star():\n    if rock("right"):\n        {0}\n    else:\n        {1}',s:[[U,D_,L_],[R,U,L_]],a:[1,0]},
{k:'조건 if',t:'어디가 막혔는지 살펴봐야 할까요?',m:['#..G','..##','S###'],c:'while not star():\n    if rock({0}):\n        right()\n    else:\n        {1}',s:[['"down"','"up"','"right"'],[D_,U,L_]],a:[1,1]},
{k:'함수 def',t:'걸음 세 개를 step으로 묶어 부르세요',m:['S..##','##...','####G'],c:'def step():\n    right()\n    right()\n    {0}\n\nfor i in range({1}):\n    step()',s:[[U,R,D_],['1','2']],a:[2,1]},
{k:'반복 속 반복',t:'안쪽 반복은 위로 몇 번일까요?',m:['#.G','#.#','..#','.##','S##'],c:'for i in range(2):\n    for j in range({0}):\n        {1}\n    right()',s:[['1','2','3'],[L_,D_,U]],a:[1,2]}];
const DIR={right:[1,0],left:[-1,0],up:[0,-1],down:[0,1]};
// 코드를 실제로 따라가며 걸음을 적습니다: {l:줄, p:자리, bump:부딪힌 방향}
const sim=(src,map)=>{const L=src.split('\n'),T=[],fn={},END={},H=map.length,W=map[0].length,at=c=>{const y=map.findIndex(r=>r.includes(c));return[map[y].indexOf(c),y]};
 let p=at('S');const rock=d=>{const x=p[0]+DIR[d][0],y=p[1]+DIR[d][1];return x<0||y<0||x>=W||y>=H||map[y][x]==='#'},star=()=>map[p[1]][p[0]]==='G';
 const ind=l=>/^ */.exec(l)[0].length,body=i=>{let j=i+1;while(j<L.length&&(!L[j].trim()||ind(L[j])>ind(L[i])))j++;return j},see=l=>{T.push({l,p});if(T.length>120)throw END};
 const run=(i,z)=>{while(i<z){const t=L[i].trim(),j=body(i);let r;
  if(!t)i++;else if(r=/^def (\w+)/.exec(t)){fn[r[1]]=[i+1,j];i=j}
  else if(r=/^for \w+ in range\((\d+)\):/.exec(t)){for(let k=0;k<+r[1];k++){see(i);run(i+1,j)}i=j}
  else if(/^while not star\(\):/.test(t)){while(!star()){see(i);run(i+1,j)}i=j}
  else if(r=/^if rock\("(\w+)"\):/.exec(t)){const y=rock(r[1]);see(i);const e=body(j);y?run(i+1,j):run(j+1,e);i=e}
  else{r=/^(\w+)\(\)/.exec(t);if(fn[r[1]]){see(i);run(...fn[r[1]])}else{if(rock(r[1])){T.push({l:i,p,bump:r[1]});throw END}p=[p[0]+DIR[r[1]][0],p[1]+DIR[r[1]][1]];see(i);if(star())throw END}i++}}};
 try{run(0,L.length)}catch(e){if(e!==END)throw e}return{T,win:star(),s:at('S')}};
const pick=(...L)=>({s:L.map(o=>mix([...new Set(o)])),w:L.map(o=>o[0])}),made=o=>({...o,a:o.s.map((s,i)=>s.indexOf(o.w[i])),k:'새 판'}),near=(n,lo=1)=>[n,n+1,n>lo?n-1:n+2].map(String);
// 새 판: 걸음을 정하고 지나가는 칸만 열어 지도를 만듭니다
const lay=w=>{let x=0,y=0;const P=[[0,0],...w.map(d=>[x+=DIR[d][0],y+=DIR[d][1]])],ax=Math.min(...P.map(p=>p[0])),ay=Math.min(...P.map(p=>p[1])),g=Array.from({length:Math.max(...P.map(p=>p[1]))-ay+1},()=>Array(Math.max(...P.map(p=>p[0]))-ax+1).fill('#'));P.forEach((p,i)=>g[p[1]-ay][p[0]-ax]=i?i===P.length-1?'G':'.':'S');return g.map(r=>r.join(''))};
const two=()=>mix([mix(['right','left'])[0],mix(['up','down'])[0]]),fnc=(...d)=>d.map(x=>x+'()'),opp={right:'left',left:'right',up:'down',down:'up'},times=(n,a)=>Array.from({length:n},()=>a).flat();
const NEWBOT=[
()=>{const[a,b]=two(),n=int(2,4),m=int(2,4);return{t:'방향마다 몇 번씩 가야 할까요?',m:lay([...times(n,a),...times(m,b)]),c:`for i in range({0}):\n    ${a}()\nfor i in range({1}):\n    ${b}()`,...pick(near(n),near(m))}},
()=>{const[a,b]=two(),n=int(2,4);return{t:'두 줄을 묶어 계단을 지나가세요',m:lay(times(n,[a,b])),c:`for i in range({0}):\n    {1}\n    {2}`,...pick(near(n),fnc(a,b,opp[a]),fnc(b,a,opp[b]))}},
()=>{const[a,b]=two();let w;do w=mix([a,a,a,b,b]);while(w[4]===b&&w[3]===b||!w.join('').includes(b+a));return{t:'막혔을 때만 방향을 바꾸세요',m:lay(w),c:`while not star():\n    if rock({0}):\n        {1}\n    else:\n        ${a}()`,...pick([a,b,opp[a]].map(d=>`"${d}"`),fnc(b,opp[b],opp[a]))}},
()=>{const[a,b]=two();return{t:'걸음 세 개를 step으로 묶어 부르세요',m:lay(times(2,[a,a,b])),c:`def step():\n    ${a}()\n    {0}\n    {1}\n\nfor i in range({2}):\n    step()`,...pick(fnc(a,b,opp[a]),fnc(b,a,opp[b]),['2','1'])}},
()=>{const[a,b]=two(),n=DIR[a][0]?int(2,3):2;return{t:'안쪽 반복은 몇 번일까요?',m:lay(times(2,[...times(n,a),b])),c:`for i in range(2):\n    for j in range({0}):\n        ${a}()\n    {1}`,...pick(near(n),fnc(b,opp[b],a))}},
()=>{const[a,b]=two(),n=int(2,4);return{t:'별에 닿을 때까지 무엇을 되풀이할까요?',m:lay(times(n,[b,a])),c:`while not star():\n    {0}\n    {1}`,...pick(fnc(b,a,opp[b]),fnc(a,b,opp[a]))}}];
const KO={right:'오른쪽',left:'왼쪽',up:'위쪽',down:'아래쪽'};
GAMES.bot=(el,done,x)=>{const go=(a,p)=>{a.$('pic').querySelector('.r').style.transform=`translate(${p[0]*20}px,${p[1]*20}px)`};
 return slots(el,done,x,x.best>=12?[...BOT,...mix(NEWBOT).map(f=>made(f()))]:BOT,{help:'아래 조각을 누르면 빈칸에 들어가요. 다 채우고 실행을 누르세요.',
 open(a){const m=a.L.m,W=m[0].length,H=m.length;let g='',s;for(let y=0;y<H;y++)for(let c=0;c<W;c++){const k=m[y][c];if(k==='#')g+=`<path d="M${c*20+3} ${y*20+17}l2-9 5-4 6 5 1 8z" fill="#5f689f"/>`;else g+=`<rect class="c" x="${c*20+1}" y="${y*20+1}" width="18" height="18" rx="4"/>`;if(k==='S')s=[c,y];if(k==='G')g+=`<path transform="translate(${c*20+10} ${y*20+10})" d="M0-7l2 4.700 5 .4-3.800 3.300 1.200 5L0 3.800-4.400 6.400l1.200-5L-7-1.900l5-.4z" fill="#ffc53d"/>`}
  const pad=Math.max(0,(H*2.1-W)*10);a.$('pic').innerHTML=`<svg class="map" viewBox="${-pad} -4 ${W*20+pad*2} ${H*20+8}" role="img" aria-label="로봇 지도">${g}<g class="r"><rect x="4" y="5" width="12" height="11" rx="3" fill="#14a06f"/><path d="M10 5V2" stroke="#6fe3b6" stroke-width="1.500"/><circle cx="10" cy="2" r="1.300" fill="#ff8b73"/><circle cx="7.500" cy="10" r="1.600" fill="#fff"/><circle cx="12.500" cy="10" r="1.600" fill="#fff"/></g></svg>`;go(a,s)},
 run(a){const{T,win,s}=sim(a.code(a.val),a.L.m);let i=0;a.busy(true);a.say('실행하고 있어요');
  const fail=t=>{a.say(t,'no');a.later(()=>{go(a,s);a.busy(false)},1000)};
  const tick=()=>{if(i===T.length)return win?a.win('도착했어요! 이 코드가 로봇을 움직였어요.'):fail(T.length>100?'끝나지 않고 계속 돌아요. 빈칸을 눌러 바꿔 보세요.':'별에 닿기 전에 코드가 끝났어요. 빈칸을 눌러 바꿔 보세요.');
   const t=T[i++],same=i>1&&T[i-2].p+''===t.p+'';if(t.bump){a.line(t.l,'bad');const r=a.$('pic').querySelector('.r');r.classList.add('hit');setTimeout(()=>r.classList.remove('hit'),300);return fail(`${t.l+1}번째 줄에서 막혔어요. ${KO[t.bump]}에 바위나 벽이 있어요. 빈칸을 눌러 바꿔 보세요.`)}
   a.line(t.l);go(a,t.p);a.later(tick,T.length>100?25:same||i===1&&t.p+''===s+''?170:330)};tick()}})};

// ── 2. 코드 화가: 출력이 그림과 같아지게 만듭니다 ──
const ART=[
{k:'글자 곱하기',t:'■를 몇 개 그릴까요?',c:'print("■" * {0})',s:[['2','3','4','5']],a:[2],f:v=>[[v[0],0]]},
{k:'반복 for',t:'같은 줄을 몇 번 그릴까요?',c:'for i in range({0}):\n    print("■■■")',s:[['2','3','4','5']],a:[2],n:0,f:()=>['3',0]},
{k:'줄과 칸',t:'몇 줄, 몇 칸인가요?',c:'for i in range({0}):\n    print("■" * {1})',s:[['3','4','5'],['3','4','5']],a:[0,2],n:0,f:v=>[v[1],0]},
{k:'변수 i',t:'i는 0, 1, 2, 3으로 커져요. 계단을 만드세요',c:'for i in range(4):\n    print("■" * {0})',s:[['i','(i + 1)','4']],a:[1],f:v=>[v[0],0]},
{k:'거꾸로',t:'점점 줄어드는 계단이에요',c:'for i in range(4):\n    print("■" * {0})',s:[['(i + 1)','i','(4 - i)']],a:[2],f:v=>[v[0],0]},
{k:'두 가지 모양',t:'■는 늘고 ★은 줄어요',c:'for i in range(4):\n    print("■" * {0} + "★" * {1})',s:[['(4 - i)','(i + 1)','i'],['i','4','(4 - i)']],a:[1,2],f:v=>[v[0],v[1]]},
{k:'조건 if',t:'한 줄씩 번갈아 나와요. i % 2는 짝수 줄에서 0이에요',c:'for i in range(5):\n    if i % 2 == {0}:\n        print("■■■■")\n    else:\n        print({1})',s:[['0','1'],['"■■■■"','"★★★★"','"★"']],a:[0,1]},
{k:'빈칸 그리기',t:'앞에 빈칸을 넣어 오른쪽으로 붙이세요',c:'for i in range(4):\n    print(" " * {0} + "■" * {1})',s:[['i','(3 - i)','4'],['(i + 1)','(4 - i)','i']],a:[1,0]},
{k:'피라미드',t:'한 줄에 두 개씩 늘어나요',c:'for i in range(4):\n    print(" " * (3 - i) + "■" * {0})',s:[['(i + 1)','(i * 2)','(i * 2 + 1)']],a:[2]},
{k:'또는 or',t:'첫 줄과 마지막 줄만 가득 차요',c:'for i in range(4):\n    if i == 0 {0} i == 3:\n        print("■■■■")\n    else:\n        print({1})',s:[['and','or'],['"■■■■"','"■  ■"','"■"']],a:[1,1]},
{k:'리스트',t:'리스트에서 숫자를 하나씩 꺼내 그려요',c:'for n in [{0}, 3, {1}]:\n    print("■" * n)',s:[['1','3','5'],['1','3','5']],a:[0,2]},
{k:'반복 속 반복',t:'비스듬한 줄에만 ★을 넣으세요',c:'for i in range(4):\n    s = ""\n    for j in range(4):\n        s += "★" if {0} else "■"\n    print(s)',s:[['j == 0','i == j','i < j']],a:[1]}];
const ex=(s,i)=>{const r=/^\(?(?:(\d+) - i|i(?: \* (\d+))?(?: \+ (\d+))?|(\d+))\)?$/.exec(s);return r[4]?+r[4]:r[1]?r[1]-i:i*(r[2]||1)+ +(r[3]||0)},rp=(c,n)=>c.repeat(Math.max(0,n)),seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)),un=s=>s.slice(1,-1);
// 판마다 빈칸 값으로 나올 그림(줄들). test/check.py가 모든 경우를 진짜 파이썬과 비교합니다
const OUT=[v=>[rp('■',+v[0])],v=>seq(+v[0],()=>'■■■'),v=>seq(+v[0],()=>rp('■',+v[1])),v=>seq(4,i=>rp('■',ex(v[0],i))),v=>seq(4,i=>rp('■',ex(v[0],i))),v=>seq(4,i=>rp('■',ex(v[0],i))+rp('★',ex(v[1],i))),
 v=>seq(5,i=>i%2===+v[0]?'■■■■':un(v[1])),v=>seq(4,i=>rp(' ',ex(v[0],i))+rp('■',ex(v[1],i))),v=>seq(4,i=>rp(' ',3-i)+rp('■',ex(v[0],i))),v=>seq(4,i=>(v[0]==='or'?i===0||i===3:false)?'■■■■':un(v[1])),v=>[v[0],3,v[1]].map(n=>rp('■',+n)),v=>seq(4,i=>seq(4,j=>({'j == 0':j===0,'i == j':i===j,'i < j':i<j})[v[0]]?'★':'■').join(''))];
ART.forEach((l,i)=>l.o=OUT[i]);
// 12판을 다 깬 뒤에는 할 때마다 새 판 6개를 만들어 붙입니다. 고를 조각은 [정답, 틀린 것...]으로 적고 섞습니다
const NEWART=[
()=>{const[A,B]=mix(['■','★']),n=int(3,5),p=int(1,3),q=int(1,3);return{t:`${A}와 ${B}를 몇 개씩 이어 붙일까요?`,c:`for i in range({0}):\n    print("${A}" * {1} + "${B}" * {2})`,...pick(near(n),near(p),near(q)),o:v=>seq(+v[0],()=>rp(A,+v[1])+rp(B,+v[2]))}},
()=>{const[A,B]=mix(['■','★']),n=int(3,5),u='(i + 1)',d=`(${n} - i)`,[a,b]=mix([u,d]);return{t:`${A}와 ${B}는 각각 늘어날까요, 줄어들까요?`,c:`for i in range(${n}):\n    print("${A}" * {0} + "${B}" * {1})`,...pick([a,b,'i'],[b,a,String(n)]),o:v=>seq(n,i=>rp(A,ex(v[0],i))+rp(B,ex(v[1],i)))}},
()=>{const[A,B]=mix(['■','★']),w=int(3,5),k=int(0,1),L=[`"${A.repeat(w)}"`,`"${B.repeat(w)}"`,`"${B}"`],y=mix(L.slice(1));return{t:'한 줄씩 번갈아 나오게 하세요',c:`for i in range(5):\n    if i % 2 == {0}:\n        print("${A.repeat(w)}")\n    else:\n        print({1})`,...pick([String(k),String(1-k)],[y[0],y[1],L[0]]),o:v=>seq(5,i=>i%2===+v[0]?A.repeat(w):un(v[1]))}},
()=>{const A=mix(['■','★'])[0],[a,b,c,d]=seq(4,()=>int(1,5));return{t:'리스트의 숫자만큼 그려요. 빠진 숫자는?',c:`for n in [${a}, {0}, ${c}, {1}]:\n    print("${A}" * n)`,...pick(near(b),near(d)),o:v=>[a,v[0],c,v[1]].map(n=>rp(A,+n))}},
()=>{const[A,B]=mix(['■','★']),C={'i == j':(i,j)=>i===j,'i < j':(i,j)=>i<j,'i > j':(i,j)=>i>j,'j == 0':(i,j)=>j===0,'i == 0':i=>i===0,'i + j == 3':(i,j)=>i+j===3},k=mix(Object.keys(C)).slice(0,3);return{t:`i는 줄, j는 칸 번호예요. ${A}가 나오는 조건은?`,c:`for i in range(4):\n    s = ""\n    for j in range(4):\n        s += "${A}" if {0} else "${B}"\n    print(s)`,...pick(k),o:v=>seq(4,i=>seq(4,j=>C[v[0]](i,j)?A:B).join(''))}},
()=>{const A=mix(['■','★'])[0],n=int(3,5);return{t:'앞에 빈칸을 넣어 오른쪽으로 붙이세요',c:`for i in range(${n}):\n    print(" " * {0} + "${A}" * {1})`,...pick([`(${n-1} - i)`,'i',`(${n} - i)`],['(i + 1)','i',`(${n} - i)`]),o:v=>seq(n,i=>rp(' ',ex(v[0],i))+rp(A,ex(v[1],i)))}}];
GAMES.art=(el,done,x)=>{const want=a=>a.L.o(a.L.a.map((k,i)=>a.L.s[i][k])),trim=r=>r.map(l=>l.trimEnd());
 const pic=(rows,W,H,bad=-1)=>{let g='';for(let y=0;y<H;y++)for(let c=0;c<W;c++){const k=(rows?.[y]||'')[c];g+=k==='■'?`<rect x="${c*20+1}" y="${y*20+1}" width="18" height="18" rx="3" fill="#7f95ff"/>`:k==='★'?`<path transform="translate(${c*20+10} ${y*20+10}) scale(1.2)" d="M0-7l2 4.700 5 .4-3.800 3.300 1.200 5L0 3.800-4.400 6.400l1.200-5L-7-1.900l5-.4z" fill="#ffc53d"/>`:`<circle cx="${c*20+10}" cy="${y*20+10}" r="1.500" fill="#4a5290"/>`}
  if(bad>=0)g+=`<rect x=".5" y="${bad*20+.5}" width="${W*20-1}" height="19" rx="4" fill="none" stroke="#ff8b73" stroke-width="2"/>`;return `<svg viewBox="0 0 ${W*20} ${H*20}">${g}</svg>`};
 const show=(a,rows,bad)=>{const w=want(a),W=Math.max(5,...w.map(l=>l.length),...(rows||[]).map(l=>l.length)),H=Math.max(w.length,rows?.length||0,a.L.s.length&&3);
  a.$('pic').innerHTML=`<div class="pics"><figure role="img" aria-label="목표 그림"><figcaption>이렇게 만드세요</figcaption>${pic(w,W,H)}</figure><figure role="img" aria-label="내 코드의 그림"><figcaption>내 코드의 결과</figcaption>${pic(rows,W,H,bad)}</figure></div>`};
 return slots(el,done,x,x.best>=12?[...ART,...mix(NEWART).map(f=>made(f()))]:ART,{help:'조각을 누르면 오른쪽 그림이 바로 바뀌어요. 왼쪽과 같게 만드세요.',open:a=>show(a),
 put(a,full){if(!full)return show(a);const r=a.L.o(a.val),w=want(a),A=trim(r),B=trim(w);let b=-1;for(let i=0;i<Math.max(A.length,B.length)&&b<0;i++)if(A[i]!==B[i])b=i;show(a,r,b);b<0?a.win('똑같아요! 코드로 그림을 그렸어요.'):a.say(`${b+1}번째 줄이 달라요. ${a.L.s.length>1?'빈칸을 눌러 바꿔':'다른 조각을 눌러'} 보세요.`,'no')}})};

// ── 3. 한 줄 만들기: 조각을 차례로 눌러 빠진 줄을 씁니다 ──
// [단원, 할 일, 조각들, 가짜 조각, 앞뒤 코드(@가 빠진 줄), 실행 결과, 이것도 정답]
const LINE=[
[0,'화면에 안녕을 보여 주세요','print( "안녕" )','안녕','@','안녕'],[0,'x 상자에 5를 넣으세요','x = 5','==','@\nprint(x)','5'],[0,'x를 1 줄이세요','x = x - 1','+','x = 3\n@\nprint(x)','2'],
[1,'s의 글자 수를 보여 주세요','print( len( s ) )','max(','s = "hello"\n@','5'],[1,'7을 2로 나눈 나머지를 보여 주세요','print( 7 % 2 )','//','@','1'],[1,'글자 "12"를 숫자로 바꿔 n에 넣으세요','n = int( "12" )','str(','@\nprint(n + 1)','13'],
[2,'x가 3보다 크면','if x > 3 :','=','x = 5\n@\n    print("크다")','크다'],[2,'x가 5와 같으면','if x == 5 :','=','x = 5\n@\n    print("같다")','같다',['if 5 == x :']],
[3,'a의 첫 값을 보여 주세요','print( a [0] )','[1]','a = [10, 20]\n@','10'],[3,'a의 맨 뒤에 9를 붙이세요','a .append( 9 )','=','a = [1]\n@\nprint(a)','[1, 9]'],
[4,'0, 1, 2를 차례로 꺼내 반복하세요','for i in range( 3 ) :','while','@\n    print(i)','0\n1\n2'],[4,'a에서 값을 하나씩 꺼내 x에 담으세요','for x in a :','if','a = [5, 6]\n@\n    print(x)','5\n6'],
[5,'x를 받는 함수 f를 만드세요','def f( x ) :','return','@\n    return x + 1\nprint(f(4))','5'],[5,'a에서 b를 뺀 값을 돌려주세요','return a - b','print(','def sub(a, b):\n    @\nprint(sub(5, 2))','3'],
[6,'귤의 값을 보여 주세요','print( p ["귤"] )','[0]','p = {"귤": 500}\n@','500'],[6,'p에 배를 900으로 넣으세요','p ["배"] = 900','==','p = {}\n@\nprint(p)',"{'배': 900}"],
[7,'name을 글자 사이에 끼워 보여 주세요','print( f"{name}님" )','"{name}님"','name = "지우"\n@','지우님'],[7,'쉼표를 기준으로 잘라 a에 넣으세요','a = s .split( "," )','.join(','s = "빵,우유"\n@\nprint(a)',"['빵', '우유']"],
[8,'n이 0보다 큰 동안 되풀이하세요','while n > 0 :','if','n = 2\n@\n    print(n)\n    n -= 1','2\n1'],[9,'a를 정렬해 다시 a에 넣으세요','a = sorted( a )','.sort(','a = [3, 1]\n@\nprint(a)','[1, 3]'],
[9,'a의 값을 모두 2배로 만들어 b에 넣으세요','b = [ x*2 for x in a ]','if','a = [1, 2]\n@\nprint(b)','[2, 4]'],[10,'p의 두 값을 x와 y에 나눠 담으세요','x , y = p','==','p = (3, 5)\n@\nprint(x, y)','3 5'],
[11,'숫자로 못 바꾼 에러를 처리하세요','except ValueError :','else','try:\n    int("가")\n@\n    print("숫자가 아님")','숫자가 아님'],[12,'math에서 sqrt만 꺼내세요','from math import sqrt','def','@\nprint(sqrt(9))','3.0'],
[13,'받은 이름을 객체에 저장하세요','self.name = name','name.self','class Dog:\n    def __init__(self, name):\n        @\nprint(Dog("초코").name)','초코'],[14,'a.txt를 열어 f라고 부르세요','with open( "a.txt" ) as f :','=','open("a.txt", "w").write("안녕")\n@\n    print(f.read())','안녕'],
[0,'x와 y를 쉼표로 나란히 보여 주세요','print( x , y )','=','x = 1\ny = 2\n@','1 2'],[0,'x를 2배로 만드세요','x = x * 2','+','x = 6\n@\nprint(x)','12',['x = 2 * x']],[0,'name 상자에 "지우"를 넣으세요','name = "지우"','지우','@\nprint(name)','지우'],
[0,'b에서 a를 뺀 값을 c에 넣으세요','c = b - a','+','a = 2\nb = 9\n@\nprint(c)','7'],[0,'줄을 바꿔 안녕과 반가워를 보여 주세요','print( "안녕\\n반가워" )','안녕','@','안녕\n반가워'],[0,'y에 x의 값을 넣으세요','y = x','==','x = 4\n@\nprint(y)','4'],
[1,'7을 2로 나눈 몫만 보여 주세요','print( 7 // 2 )','%','@','3'],[1,'2의 5제곱을 보여 주세요','print( 2 ** 5 )','*','@','32'],[1,'글자 "하"를 3번 이어 보여 주세요','print( "하" * 3 )','+','@','하하하',['print( 3 * "하" )']],
[1,'s의 첫 글자를 보여 주세요','print( s [0] )','[1]','s = "hello"\n@','h'],[1,'숫자 n을 글자로 바꿔 "살" 앞에 붙이세요','print( str( n ) + "살" )','int(','n = 20\n@','20살'],
[2,'x가 10이 아니면','if x != 10 :','=','x = 3\n@\n    print("아님")','아님',['if 10 != x :']],[2,'x가 5 이상이면','if x >= 5 :','==','x = 8\n@\n    print("통과")','통과'],[2,'위의 조건이 아니고 x가 0보다 크면','elif x > 0 :','else','x = 3\nif x > 10:\n    print("큼")\n@\n    print("보통")','보통'],
[2,'x가 0보다 크고 9보다 작으면','if 0 < x < 9 :','=','x = 4\n@\n    print("한 자리")','한 자리'],[3,'a의 길이를 보여 주세요','print( len( a ) )','sum(','a = [4, 5, 6]\n@','3'],[3,'a의 첫 값을 9로 바꾸세요','a [0] = 9','[1]','a = [1, 2]\n@\nprint(a)','[9, 2]'],
[3,'3이 a에 들어 있는지 보여 주세요','print( 3 in a )','for','a = [1, 3]\n@','True'],[3,'a의 합계를 t에 넣으세요','t = sum( a )','max(','a = [1, 2, 3]\n@\nprint(t)','6'],[3,'a에서 맨 뒤 값을 꺼내 x에 넣으세요','x = a .pop( )','.append(','a = [7, 8]\n@\nprint(x)','8'],
[4,'t에 n을 더해 나가세요','t += n','=','t = 0\nfor n in [1, 2, 3]:\n    @\nprint(t)','6'],[4,'1부터 3까지 반복하세요','for i in range( 1 , 4 ) :','3','@\n    print(i)','1\n2\n3'],[4,'글자를 하나씩 꺼내 c에 담으세요','for c in "가나" :','if','@\n    print(c)','가\n나'],
[5,'f에 3을 넣어 부르고 y에 담으세요','y = f( 3 )','def','def f(x):\n    return x * 2\n@\nprint(y)','6'],[5,'재료 없이 부르는 함수 hi를 만드세요','def hi( ) :','return','@\n    print("안녕")\nhi()','안녕'],[5,'b의 기본값을 2로 정하세요','def f( a , b = 2 ) :','==','@\n    return a - b\nprint(f(5))','3'],
[6,'p에 "귤"이 있으면','if "귤" in p :','==','p = {"귤": 500}\n@\n    print("있음")','있음'],[6,'p의 이름과 값을 함께 꺼내세요','for k , v in p .items( ) :','.keys(','p = {"귤": 500}\n@\n    print(k, v)','귤 500'],
[7,'s를 대문자로 바꿔 다시 s에 넣으세요','s = s .upper( )','.lower(','s = "cat"\n@\nprint(s)','CAT'],[7,'a를 - 로 이어 보여 주세요','print( "-" .join( a ) )','.split(','a = ["가", "나"]\n@','가-나'],[8,'반복을 바로 끝내세요','break','continue','while True:\n    print("한 번")\n    @','한 번']];
const tidy=t=>t.join(' ').replace(/([([]) /g,'$1').replace(/ ([)\]:,.])/g,'$1').replace(/(\w) (\[["\d])/g,'$1$2');
GAMES.line=(el,done,x)=>{
 const{$,say}=shell(el),m=Math.max(4,x.mem+1),deck=mix(LINE.filter(l=>l[0]<=m)).slice(0,8).sort((a,b)=>a[0]-b[0]);let n=0,score=0,q,tok,want,got,slip,won,over=false;
 const open=()=>{q=deck[n];want=q[2].split(' ');tok=mix([...want,q[3]]);got=[];slip=won=false;$('goal').textContent=q[1];say(n?'':'조각을 차례로 눌러 빠진 줄을 만드세요. 넣은 조각을 누르면 빠져요.');draw()};
 const draw=(bad=-1)=>{$('glv').textContent=`${n+1} / ${deck.length}문제`;$('gsc').textContent=`한 번에 ${score}개`;
  $('gcode').className='code gcode';$('gcode').innerHTML=q[4].split('\n').map(l=>{const i=l.indexOf('@');if(i<0)return `<span class="l">${x.paint(l)}</span>`;return won?`<span class="l on">${x.paint(l.replace('@',tidy(got.map(g=>tok[g]))))}</span>`:`<div class="lineq" style="margin-left:${16+i*9}px">${got.map((g,k)=>`<button data-take="${k}" class="${k===bad?'no':''}">${esc(tok[g])}</button>`).join('')||'<small>여기에 들어갈 줄</small>'}</div>`}).join('');
  $('pic').innerHTML='';$('gchips').innerHTML=won?'':tok.map((t,i)=>`<button data-tok="${i}" ${got.includes(i)?'disabled':''}>${esc(t)}</button>`).join('');
  $('gacts').innerHTML=won?`<button class="go wide" data-act="next">${n+1<deck.length?'다음 문제':'결과 보기'}</button>`:''};
 const check=()=>{const g=got.map(i=>tok[i]),s=g.join(' ');if(g.length<want.length)return draw();if([q[2],...q[6]||[]].includes(s)){won=true;if(!slip)score++;draw();return say(`맞아요! 실행 결과는 ${q[5].replace(/\n/g,', ')}`,'good')}
  slip=true;const b=g.findIndex((t,i)=>t!==want[i]);draw(b);say(`빨간 조각부터 달라요. 눌러서 빼고 다시 골라 보세요.`,'no')};
 const hit=e=>{const b=e.target.closest('button');if(!b||b.disabled||over)return;const d=b.dataset;if(d.act){if(++n<deck.length)return open();stop();return done(score)}if(won)return;
  if(d.take){got.splice(+d.take);say('');draw()}else if(d.tok&&got.length<want.length){got.push(+d.tok);say('');check()}};
 el.addEventListener('click',hit);function stop(){over=true;el.removeEventListener('click',hit)}
 GAMES.peek=()=>{if(won)return{won,next:'[data-act=next]'};const b=got.findIndex((g,i)=>tok[g]!==want[i]);if(b>=0)return{next:`[data-take="${b}"]`};return{next:`[data-tok="${tok.findIndex((t,i)=>t===want[got.length]&&!got.includes(i))}"]`,wrong:`[data-tok="${tok.indexOf(q[3])}"]`}};
 open();return stop};

// ── 4. 내가 컴퓨터: 한 줄씩 실행하며 상자에 들어갈 값을 고릅니다 ──
// 만들기 → {n: 단원, c: 코드 줄들, s: [[줄, 상자, 값, [틀린 값들], 설명]...]}  상자가 ?로 시작하면 조건의 참·거짓
const PROG=[
()=>{const a=int(2,9),b=int(2,9);return{n:0,c:[`x = ${a}`,`x = x + ${b}`,'y = x * 2'],s:[[0,'x',a,[0,a+1],`x 상자에 ${a}을(를) 넣어요.`],[1,'x',a+b,[a,b],`원래 있던 ${a}에 ${b}를 더해 다시 x에 넣어요.`],[2,'y',(a+b)*2,[a*2,a+b],`지금 x는 ${a+b}이고, 그 2배예요.`]]}},
()=>{const a=int(1,9),b=a+int(1,9);return{n:0,c:[`a = ${a}`,`b = ${b}`,'a = b','b = a'],s:[[0,'a',a,[b,0],'a 상자에 넣어요.'],[2,'a',b,[a,a+b],`b에 있는 값 ${b}이 a에 복사돼요.`],[3,'b',b,[a,a+b],`a는 이미 ${b}로 바뀌었어요. 그래서 b도 그대로예요.`]]}},
()=>{const a=int(3,9),k=int(4,7);const y=a>k;return{n:2,c:[`x = ${a}`,`if x > ${k}:`,'    x = x - 1','else:','    x = x + 10'],s:[[1,`?x > ${k}`,y?'True':'False',[y?'False':'True'],`${a}은(는) ${k}보다 ${y?'커요':'크지 않아요'}.`],[y?2:4,'x',y?a-1:a+10,[a,y?a+10:a-1],y?'조건이 맞아 if 안쪽만 실행해요.':'조건이 틀려 else 안쪽만 실행해요.']]}},
()=>{const v=[int(1,9),int(1,9),int(1,9)],t=[v[0],v[0]+v[1],v[0]+v[1]+v[2]];return{n:4,c:['t = 0',`for n in [${v.join(', ')}]:`,'    t = t + n'],s:v.map((n,i)=>[2,'t',t[i],[n===t[i]?n+10:n,(t[i-1]??0)+(i?0:n*2+1)],`n은 ${n}이고, 지금까지의 ${t[i-1]??0}에 더해요.`])}},
()=>{const a=int(1,9),b=int(1,9);return{n:3,c:[`a = [${a}]`,`a.append(${b})`,'n = len(a)','x = a[0]'],s:[[1,'a',`[${a}, ${b}]`,[`[${b}]`,`[${b+1}, ${a}]`],'맨 뒤에 하나 붙어요.'],[2,'n',2,[1,a+b+2],'값이 두 개 들어 있어요.'],[3,'x',a,[b===a?b+1:b,0===a?1:a+10],'번호는 0부터라 a[0]은 첫 값이에요.']]}},
()=>{const w=['ab','hi','ok'][int(0,2)],e=['c','y','!'][int(0,2)];return{n:1,c:[`s = "${w}"`,`s = s + "${e}"`,'n = len(s)'],s:[[0,'s',`'${w}'`,["'s'",`'${e}'`],'따옴표 안의 글자가 들어가요.'],[1,'s',`'${w+e}'`,[`'${e}'`,`'${e+w}'`],'글자끼리 더하면 이어 붙어요.'],[2,'n',3,[2,4],'글자 수를 세요.']]}},
()=>{const a=int(9,31);let n=a;const s=[];while(n>3){const o=n;n=n>>1;s.push([2,'n',n,[o,n+1],`${o}을(를) 2로 나눈 몫이에요.`])}return{n:8,c:[`n = ${a}`,'while n > 3:','    n = n // 2'],s}},
()=>{const a=int(2,6);return{n:5,c:['def f(x):','    return x * 2',`y = f(${a})`,'y = f(y)'],s:[[2,'y',a*2,[a,a+2],`f가 ${a}를 받아 2배를 돌려줘요.`],[3,'y',a*4,[a*2,a*3],`이번에는 ${a*2}를 넣었어요.`]]}},
()=>{const a=int(1,9),b=int(1,9);return{n:6,c:[`p = {"귤": ${a}}`,`p["귤"] = p["귤"] + ${b}`,'n = p["귤"]'],s:[[1,'p',`{'귤': ${a+b}}`,[`{'귤': ${a}}`,`{'귤': ${b===a+b?0:b}}`],'있는 이름이면 값이 바뀌어요.'],[2,'n',a+b,[a,b],'이름으로 값을 꺼내요.']]}},
()=>{const a=int(5,20),b=int(2,4);return{n:1,c:[`a = ${a}`,`q = a // ${b}`,`r = a % ${b}`],s:[[1,'q',Math.floor(a/b),[Math.floor(a/b)+1,a%b===Math.floor(a/b)?a:a-b],`${a}를 ${b}로 나눈 몫이에요.`],[2,'r',a%b,[a%b+1,Math.floor(a/b)===a%b?a:Math.floor(a/b)],'나누고 남은 나머지예요.']]}},
()=>{const a=int(5,9),b=int(1,4);return{n:0,c:[`x = ${a}`,`y = ${b}`,'t = x','x = y','y = t'],s:[[2,'t',a,[b,0],'x의 값을 t에 잠깐 맡겨 둬요.'],[3,'x',b,[a,a+b],`y에 있는 ${b}가 x로 와요.`],[4,'y',a,[b,a+b],'맡겨 둔 값을 꺼내요. 두 상자의 값이 서로 바뀌었어요.']]}},
()=>{const a=int(10,40),b=int(2,9);return{n:0,c:[`price = ${a}`,`n = ${b}`,'total = price * n','total = total - 5'],s:[[2,'total',a*b,[a+b,a],`${a} 곱하기 ${b}예요.`],[3,'total',a*b-5,[a*b,a*b+5],'지금 값에서 5를 빼고 다시 넣어요.']]}},
()=>{const v=int(0,100),g=v>=90?0:v>=70?1:2,L=['A','B','C'];return{n:2,c:[`score = ${v}`,'if score >= 90:','    g = "A"','elif score >= 70:','    g = "B"','else:','    g = "C"'],s:[[1,'?score >= 90',g?'False':'True',[g?'True':'False'],`${v}은(는) 90${g?'보다 작아요':' 이상이에요'}.`],[[2,4,6][g],'g',`'${L[g]}'`,L.filter((_,i)=>i!==g).map(x=>`'${x}'`),'조건이 맞는 첫 번째 칸만 실행해요.']]}},
()=>{const a=int(1,9),b=int(1,9),y=a>3&&b>3;return{n:2,c:[`a = ${a}`,`b = ${b}`,'ok = a > 3 and b > 3','no = not ok'],s:[[2,'ok',y?'True':'False',[y?'False':'True'],'and는 두 조건이 모두 맞아야 True예요.'],[3,'no',y?'False':'True',[y?'True':'False'],'not은 참과 거짓을 뒤집어요.']]}},
()=>{const v=mix([1,2,3,4,5,6,7,8,9]).slice(0,3);let m=0;const s=[];v.forEach((n,i)=>{const y=n>m;s.push([2,'?n > m',y?'True':'False',[y?'False':'True'],`지금 n은 ${n}, m은 ${m}.`]);if(y){m=n;s.push([3,'m',n,[v[(i+1)%3],0],'더 큰 값을 찾아서 m을 바꿔요.'])}});return{n:4,c:['m = 0',`for n in [${v.join(', ')}]:`,'    if n > m:','        m = n'],s}},
()=>{const a=int(2,5);let t=0;return{n:4,c:['t = 0',`for i in range(${a}):`,'    t = t + i'],s:Array.from({length:a},(_,i)=>{const o=t;t+=i;return[2,'t',t,[o+i+1,i===o?i+7:i+10],`원래 t는 ${o}. 거기에 i의 값 ${i}만큼 더해요.`]})}},
()=>{const v=[int(1,9),int(1,9),int(1,9)],k=int(10,99);return{n:3,c:[`a = [${v.join(', ')}]`,`a[1] = ${k}`,'x = a[-1]'],s:[[1,'a',`[${v[0]}, ${k}, ${v[2]}]`,[`[${k}, ${v[1]}, ${v[2]}]`,`[${v.join(', ')}, ${k}]`],'번호 1은 두 번째 칸이에요.'],[2,'x',v[2],[v[0],k],'-1은 맨 뒤를 뜻해요.']]}},
()=>{const a=int(1,9),b=int(1,9);return{n:5,c:['def add(a, b):','    return a + b',`x = add(${a}, ${b})`,'y = add(x, 10)'],s:[[2,'x',a+b,[a*b,a],`${a}와 ${b}를 더한 값이 돌아와요.`],[3,'y',a+b+10,[a+b,a+10],`지금 x의 값 ${a+b}에 10을 더해요.`]]}}];
// 값 읽는 소리에 맞게 을(를), 은(는)을 정리하고, 겹치는 보기를 바꿉니다
const neat=p=>{for(const s of p.s){s[2]=String(s[2]);s[4]=s[4].replace(/(\d)(을\(를\)|은\(는\)|이 |를 )/g,(_,d,j)=>{const b='013678'.includes(d);return d+(j[0]==='을'||j==='를 '?(b?'을':'를')+(j==='를 '?' ':''):j[0]==='은'?b?'은':'는':(b?'이':'가')+' ')});const o=[];for(let w of s[3]){w=String(w);while(w===s[2]||o.includes(w))w=/^-?\d+$/.test(w)?String(+w+1):w+' ';o.push(w)}s[3]=o}return p};
GAMES.box=(el,done,x)=>{
 const{$,say}=shell(el),m=Math.max(4,x.mem+1),deck=mix(PROG.map(f=>neat(f())).filter(p=>p.n<=m)).slice(0,5).sort((a,b)=>a.n-b.n),all=deck.reduce((n,p)=>n+p.s.length,0);let n=0,k=0,seen=0,score=0,slip,won,ops,box,over=false;
 // 묻지 않는 줄의 값은 미리 채웁니다
 const fill=(p,a,b)=>{for(let i=a;i<b;i++){const r=/^(\w+) = (\d+|\[\d+\]|\{.+\}|".+")$/.exec(p.c[i]);if(r&&!p.s.some(s=>s[0]===i))box[r[1]]=r[2].replace(/"/g,"'")}};
 const open=()=>{const p=deck[n],s=p.s[k];if(!k){box={};fill(p,0,s[0])}else fill(p,p.s[k-1][0]+1,s[0]);won=slip=false;ops=mix([s[2],...s[3]]);say(seen?'':'색칠된 줄을 실행하면 상자가 어떻게 될까요? 아래에서 고르세요.');draw()};
 const draw=()=>{const p=deck[n],s=p.s[k],q=s[1][0]==='?';$('glv').textContent=`${n+1} / ${deck.length}번째 코드`;$('gsc').textContent=`${score} / ${all}점`;$('goal').textContent=q?`${s[1].slice(1)} 는 참일까요, 거짓일까요?`:`이 줄을 실행하면 ${s[1]} 상자에는?`;
  $('pic').className='code gcode';$('pic').innerHTML=p.c.map((l,i)=>`<span class="l ${i===s[0]?'on':''}">${x.paint(l)}</span>`).join('');
  const names=[...new Set([...Object.keys(box),...q?[]:[s[1]]])];$('gcode').innerHTML=`<div class="boxes">${names.map(v=>{const ask=v===s[1];return `<span class="bx ${ask?won?'got':'ask':''}"><small>${esc(v)}</small><b>${ask&&!won?'?':esc(ask?s[2]:box[v])}</b></span>`}).join('')}</div>`;
  $('gchips').innerHTML=won?'':ops.map((o,i)=>`<button data-op="${i}">${esc(o)}</button>`).join('');$('gacts').innerHTML=won?`<button class="go wide" data-act="next">${seen<all?k+1<p.s.length?'다음 줄 실행':'다음 코드':'결과 보기'}</button>`:''};
 const hit=e=>{const b=e.target.closest('button');if(!b||b.disabled||over)return;const s=deck[n].s[k];
  if(b.dataset.act){if(s[1][0]!=='?')box[s[1]]=s[2];if(++k===deck[n].s.length){k=0;n++}if(n<deck.length)return open();stop();return done(score)}
  if(!b.dataset.op)return;if(ops[b.dataset.op]===s[2]){won=true;seen++;if(!slip)score++;draw();say(s[4],'good')}else{slip=true;b.className='no';b.disabled=true;say('아니에요. '+s[4],'no')}};
 el.addEventListener('click',hit);function stop(){over=true;el.removeEventListener('click',hit)}
 GAMES.peek=()=>{const s=deck[n].s[k];return won?{won,next:'[data-act=next]'}:{next:`[data-op="${ops.indexOf(s[2])}"]`,wrong:`[data-op="${ops.findIndex(o=>o!==s[2])}"]`}};
 open();return stop};

// ── 5. 버그 잡기: 잘못된 줄을 찾아 누르면 고쳐집니다 ──
GAMES.bug=(el,done,x)=>{
 const{$,say}=shell(el),deck=mix(x.bugs).slice(0,6).sort((a,b)=>a.n-b.n);let n=0,score=0,slip,won,fine,over=false;
 const open=()=>{won=slip=false;fine=new Set();say(n?'':'결과가 이상한 까닭이 되는 줄을 찾아 누르세요.');draw()};
 const draw=()=>{const q=deck[n];$('glv').textContent=`${n+1} / ${deck.length}마리`;$('gsc').textContent=`한 번에 ${score}마리`;$('goal').textContent=won?'버그를 잡았어요':'버그가 숨은 줄은 어디일까요?';
  $('pic').innerHTML=`<div class="want">${won?`<div style="grid-column:1/-1"><small>고친 코드의 결과</small>${esc(q.y||'에러 없이 실행돼요')}</div>`:`<div><small>나와야 하는 결과</small>${esc(q.y||'에러 없이 실행')}</div><div class="b"><small>지금 결과</small>${esc(q.x||'아무것도 안 나옴')}</div>`}</div>`;
  $('gcode').innerHTML=`<div class="bugs">${q.c.map((l,i)=>`<button data-line="${i}" class="${won&&i===q.b?'fixed':fine.has(i)?'fine':''}" ${won||fine.has(i)?'disabled':''}>${x.paint(won&&i===q.b?q.f:l)}</button>`).join('')}</div>`;
  $('gacts').innerHTML=won?`<button class="go wide" data-act="next">${n+1<deck.length?'다음 버그':'결과 보기'}</button>`:''};
 const hit=e=>{const b=e.target.closest('button');if(!b||b.disabled||over)return;const q=deck[n];if(b.dataset.act){if(++n<deck.length)return open();stop();return done(score)}
  if(b.dataset.line===undefined)return;const i=+b.dataset.line;if(i===q.b){won=true;if(!slip)score++;draw();say(q.m,'good')}else{slip=true;fine.add(i);draw();say('이 줄은 괜찮아요. 다른 줄을 살펴보세요.','no')}};
 el.addEventListener('click',hit);function stop(){over=true;el.removeEventListener('click',hit)}
 GAMES.peek=()=>won?{won,next:'[data-act=next]'}:{next:`[data-line="${deck[n].b}"]`,wrong:`[data-line="${deck[n].b?0:1}"]`};
 open();return stop};
// 버그 퀴즈에는 결과가 적혀 있지 않아 여기에 둡니다: 퀴즈 id → [나와야 하는 결과, 지금 결과]
GAMES.res=/*RES*/{"1c":["민수","NameError"],"1e":["결과\n7","SyntaxError"],"2c":["나이: 20","TypeError"],"3b":["다섯","SyntaxError"],"3c":["덥다","SyntaxError"],"4b":["30","IndexError"],"5b":["0\n1\n2","IndentationError"],"5e":["6","3"],"6b":["8","None"],"6e":["12","TypeError"],"7b":["0","KeyError"],"8c":["15","TypeError"],"8e":["HELLO","hello"],"9b":["1\n2\n3","1\n0\n-1\n…"],"10c":["[1, 2]","None"],"11a":["(9, 2)","TypeError"],"12c":["나눌 수 없음","ZeroDivisionError"],"13a":["3.141592653589793","NameError"],"14b":["야옹","TypeError"],"15c":["{\"a\": 1}","TypeError"],"16c":["2.0","3.0"],"17b":["3\n2\n1","RecursionError"],"18c":["없음","AttributeError"],"19b":["[1]\n[2]","[1]\n[1, 2]"],"20b":["1\n2\n3","1"],"21b":["5.0\n0","ZeroDivisionError"],"21d":["만점","보통"],"22d":["비었음","IndexError"],"23c":["Box(size=3)","TypeError"],"24c":["1\n2\n3\n4","1\n3\n4\n2"],"25c":["55","RecursionError"]};
// 버그 잡기에만 나오는 문제: [단원, 코드, 버그 줄, 고친 줄, 나와야 하는 결과, 지금 결과, 설명]
GAMES.more=[
[0,'x = 5\nx + 1\nprint(x)',1,'x = x + 1','6','5','더하기만 하고 결과를 x에 다시 넣지 않았어요.'],[0,'a = 3\nb = 4\nprint("a + b")',2,'print(a + b)','7','a + b','따옴표로 감싸면 계산하지 않고 글자 그대로 나와요.'],[0,'w = 5\nh = 4\narea = w + h\nprint(area)',2,'area = w * h','20','9','넓이는 더하기가 아니라 곱하기예요.'],
[0,'Name = "지우"\nprint(name)',0,'name = "지우"','지우','NameError','파이썬은 대문자와 소문자를 다른 이름으로 봐요.'],[0,'print("시작")\nprint("점수:, 90)',1,'print("점수:", 90)','시작\n점수: 90','SyntaxError','따옴표가 닫히지 않았어요.'],[0,'price = 1000\nn = 3\nn = price * n\nprint(price)',3,'print(n)','3000','1000','계산한 값이 든 상자는 n이에요.'],
[1,'a = "3"\nb = "4"\nprint(a + b)',2,'print(int(a) + int(b))','7','34','글자끼리 더하면 이어 붙기만 해요.'],[1,'s = "python"\nprint(s[1])',1,'print(s[0])','p','y','번호는 0부터 시작해요.'],[1,'total = 7\nn = 2\nprint(total // n)',2,'print(total / n)','3.5','3','// 는 몫만 남겨요. 소수까지 구하려면 / 를 써요.'],
[1,'n = 15\nprint(n / 10)',1,'print(n % 10)','5','1.5','나머지를 구하는 기호는 % 예요.'],[1,'s = "안녕"\nprint(s.len())',1,'print(len(s))','2','AttributeError','길이는 len(s)처럼 감싸서 구해요.'],
[2,'age = 20\nif age < 20:\n    print("어른")\nelse:\n    print("아이")',1,'if age >= 20:','어른','아이','부등호의 방향이 반대예요.'],[2,'n = 7\nif n % 2 == 0:\n    print("홀수")\nelse:\n    print("짝수")',1,'if n % 2 == 1:','홀수','짝수','2로 나눈 나머지가 1이면 홀수예요.'],[2,'x = 3\nif x > 0:\nprint("양수")',2,'    print("양수")','양수','IndentationError','if 아래 줄은 안쪽으로 들여 써야 해요.'],
[2,'a = 5\nif a == "5":\n    print("같다")\nelse:\n    print("다르다")',1,'if a == 5:','같다','다르다','숫자 5와 글자 "5"는 서로 달라요.'],[3,'a = [1, 2]\na = [3]\nprint(a)',1,'a.append(3)','[1, 2, 3]','[3]','새 리스트로 통째로 바꿔 버렸어요.'],[3,'a = [5, 8]\nprint(a(0))',1,'print(a[0])','5','TypeError','리스트의 번호는 대괄호에 넣어요.'],
[3,'a = [3, 9, 4]\nbig = min(a)\nprint(big)',1,'big = max(a)','9','3','가장 큰 값은 max예요.'],[4,'for i in range(3):\n    print(i)',0,'for i in range(1, 4):','1\n2\n3','0\n1\n2','range(3)은 0부터 2까지예요.'],[4,'t = 1\nfor n in [2, 3]:\n    t = t + n\nprint(t)',0,'t = 0','5','6','합계는 0에서 시작해야 해요.'],
[4,'n = 2\nfor i in n:\n    print("하")',1,'for i in range(n):','하\n하','TypeError','숫자는 하나씩 꺼낼 수 없어요. range로 감싸요.'],[5,'def hi():\n    return "안녕"\nprint(hi)',2,'print(hi())','안녕','함수 정보가 나옴','괄호가 있어야 함수를 실행해요.'],[5,'def add(a, b):\n    return a\nprint(add(2, 3))',1,'    return a + b','5','2','b를 더하지 않고 돌려줬어요.'],
[6,'p = {"귤": 500}\np["귤"] + 100\nprint(p["귤"])',1,'p["귤"] = p["귤"] + 100','600','500','계산한 값을 다시 넣지 않았어요.'],[6,'p = {"귤": 500}\nprint(p[귤])',1,'print(p["귤"])','500','NameError','이름표가 글자이면 따옴표로 감싸요.']].map(([n,c,b,f,y,x,m])=>({n,c:c.split('\n'),b,f,y,x,m}));
// 시험용 자료
GAMES.data=()=>{const all=s=>s.reduce((a,o)=>a.flatMap(v=>o.map(x=>[...v,x])),[[]]),fillc=(c,v)=>c.replace(/\{(\d)\}/g,(_,i)=>v[i]);
 const NB=[...BOT,...times(6,NEWBOT).map(f=>made(f()))],NA=[...ART,...times(6,NEWART).map(f=>made(f()))];return{bot:NB.flatMap((l,i)=>all(l.s).map(v=>{const r=sim(fillc(l.c,v),l.m);return{i,m:l.m,c:fillc(l.c,v),win:r.win,ans:v.every((x,k)=>x===l.s[k][l.a[k]])}})),art:NA.flatMap((l,i)=>all(l.s).map(v=>({i,c:fillc(l.c,v),o:l.o(v),ans:v.every((x,k)=>x===l.s[k][l.a[k]])}))),
 line:LINE.flatMap(q=>[q[2],...q[6]||[]].map(s=>({c:q[4].replace('@',tidy(s.split(' '))),o:q[5]}))),box:Array.from({length:40},()=>PROG.map(f=>neat(f()))).flat()}};
}
