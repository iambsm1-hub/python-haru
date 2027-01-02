// 코드 게임 5개와, 세 게임을 한 판씩 잇는 '바로 시작'(mix). 한 판은 30초 안팎으로 짧습니다.
// 조작은 "아래 조각을 한 번 누르기" 하나입니다. 누르면 바로 결과가 나오고, 틀린 조각은 꺼져서 막히지 않습니다. 시간 제한과 실패가 없습니다.
// 시작: GAMES.이름(그릴 곳, 끝났을 때 부를 함수(점수), 도구) → 멈추는 함수
// 도구: {best: 지금까지 기록, first: 처음이면 참, mem: 배운 데까지의 단원(0부터), mark(n): 깬 판 저장, star(실수 수): 별 주기 → {n, combo}, hat: 고른 꾸미기, paint: 코드 색칠, bugs: 버그 문제, only: 한 판만}
const GAMES={};
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),int=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=int(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
document.head.insertAdjacentHTML('beforeend',`<style>
.stg{display:flex;flex-direction:column;min-height:calc(100vh - 72px);min-height:calc(100dvh - 72px)}.stg .stg{min-height:0;flex:1}
.gmid{flex:1;display:flex;flex-direction:column;justify-content:center;padding-bottom:8px}
.glv{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:700;font-variant-numeric:tabular-nums}.glv button{width:48px;min-height:44px;padding:0;display:grid;place-items:center;color:var(--blue)}.glv button:disabled{opacity:.25}.glv svg{width:26px;height:26px}.glv[hidden]{display:none}.glv small{font-weight:500;color:var(--mut)}
.goal{font-size:1.15rem;font-weight:700;line-height:1.45;margin:4px 0 10px}
.map{display:block;stroke:none;width:100%;height:auto;max-height:var(--mh,24vh);border-radius:20px}.map .r{transition:transform .26s cubic-bezier(.5,0,.5,1)}.map .in3{transform-box:fill-box;transform-origin:50% 100%}.map .hop{animation:hop .26s}@keyframes hop{0%{transform:scale(1.12,.85)}45%{transform:translateY(-5px) scale(.92,1.1)}100%{transform:scale(1)}}.map .gl{animation:gl 1.1s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes gl{from{transform:scale(.88) rotate(-8deg)}to{transform:scale(1.08) rotate(8deg)}}.map .got{animation:got .5s forwards}@keyframes got{to{transform:translateY(-16px) scale(1.7);opacity:0}}.map .fp{animation:pop .2s backwards}.map .hit{animation:bump .3s}@keyframes bump{50%{opacity:.35}}
.code.gcode{padding:10px 0;margin:10px 0 0;line-height:1.75;flex:none}.gcode .l{padding:0 14px 0 calc(16px + 1.6em);text-indent:-1.6em;border-left:5px solid transparent}.gcode .l.on{background:#3a4496;border-color:var(--hit)}.gcode .l.bad{background:#6b2338;border-color:#ff8b73}
.slot{display:inline-block;text-indent:0;min-width:3.4em;min-height:36px;padding:0 10px;margin:2px 1px;border-radius:9px;border:2px dashed #8f9ae0;background:#232a5c;color:#fff;font:600 .95rem/32px var(--mono);vertical-align:middle;white-space:pre}.slot.full{border-style:solid}.slot.sure{border-color:#6fe3b6;color:#6fe3b6}.slot.cur{border-color:#ff8b73;box-shadow:0 0 0 3px #ff8b7355}
.talk{display:grid;grid-template-columns:62px 1fr auto;gap:12px;align-items:center;min-height:76px}.bud svg{display:block;width:62px;height:72px;stroke:none;overflow:visible}
.gsay{position:relative;background:var(--card);border-radius:16px;padding:9px 13px;font-weight:600;line-height:1.45;min-height:3.4em;display:grid;align-content:center}.gsay::before{content:"";position:absolute;left:-7px;top:50%;margin-top:-7px;border:7px solid transparent;border-left:0;border-right-color:var(--card)}.gsay.good{background:var(--goodbg);color:var(--good)}.gsay.good::before{border-right-color:var(--goodbg)}.gsay.no{background:var(--badbg);color:var(--bad)}.gsay.no::before{border-right-color:var(--badbg)}
.gst{display:flex;align-items:center;gap:2px}.gst svg{width:26px;height:26px;stroke:#b87400;stroke-width:1.5;fill:none;opacity:.4}.gst .on{fill:#ffb21f;opacity:1;animation:pop .35s backwards}.gst .on:nth-child(2){animation-delay:.12s}.gst .on:nth-child(3){animation-delay:.24s}.gst b{margin-left:8px}@keyframes pop{from{transform:scale(0)}60%{transform:scale(1.35)}}
.tipb{width:60px;min-height:60px;padding:0;border-radius:16px;background:var(--tint);color:var(--blue);font-size:.85rem;font-weight:700;line-height:1.3}.tipb svg{display:block;width:26px;height:26px;margin:0 auto}
.gdock{position:sticky;bottom:0;background:var(--bg);padding:8px 0 14px;display:flex;flex-direction:column;justify-content:flex-end;gap:10px}
.gchips{display:grid;gap:10px;grid-template-columns:repeat(var(--n,3),minmax(0,1fr))}.gchips:empty,.gacts:empty{display:none}.gchips button{min-height:64px;padding:4px 6px;border-radius:16px;background:var(--tint);color:var(--blue);border-bottom:4px solid light-dark(#b9c4ff,#3a479c);font:700 1.15rem/1.25 var(--mono);font-size:min(1.15rem,calc((100vw - 108px)/var(--n,3)/var(--l,4)/.62));white-space:pre-wrap;overflow-wrap:anywhere}.gchips button:active{transform:translateY(3px);border-bottom-width:1px}.gchips button:disabled{opacity:.45}.gchips .dead{background:var(--card);color:var(--mut);border-color:transparent;text-decoration:line-through;opacity:.6}.gchips .used{visibility:hidden}
.gacts button{width:100%;min-height:64px;margin:0;font-size:1.15rem}
.tip{animation:tip 1s ease-in-out infinite alternate}@keyframes tip{from{box-shadow:0 0 0 3px var(--hit)}to{box-shadow:0 0 0 9px #ff8b7366}}.shake{animation:shake .3s}@keyframes shake{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}.joy{animation:joy .45s ease-in-out 3 alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes joy{50%{transform:translateY(-18%) rotate(-6deg)}to{transform:translateY(0) rotate(6deg)}}
.trip{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:6px}.trip i{height:8px;border-radius:4px;background:var(--line)}.trip .on{background:var(--good)}.trip .now{background:var(--hit)}
@media (prefers-reduced-motion:reduce){.tip{animation:none;box-shadow:0 0 0 5px var(--hit)}.shake,.joy,.gst .on{animation:none}}
.pics{display:grid;grid-template-columns:1fr 1fr;gap:12px}.pics figure{margin:0;background:#14183a;border-radius:16px;padding:10px;text-align:center}.pics figcaption{color:#c9d0ff;font-size:.85rem;font-weight:600;margin-bottom:6px}.pics svg{display:block;width:100%;height:auto;max-height:var(--mh,18vh);stroke:none}
.lineq{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:52px;padding:6px 8px;margin:4px 12px 4px 0;border-radius:10px;background:#232a5c}.lineq b{min-height:36px;display:grid;place-items:center;padding:0 9px;border-radius:9px;background:#3a4496;color:#fff;font:600 .95rem/1.2 var(--mono);white-space:pre}.lineq i{width:26px;height:34px;border-radius:9px;border:2px dashed #8f9ae0;box-sizing:border-box}.lineq .cur{border-color:#ff8b73;box-shadow:0 0 0 3px #ff8b7355}
.boxes{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;min-height:92px;align-items:flex-end;margin-top:12px;text-align:center}.boxes .bx b{font-size:1.25rem;min-width:3.4em;padding:10px 12px}.boxes .ask b{border-color:var(--hit);border-style:dashed;color:var(--hit)}.boxes .got b{border-color:var(--good);background:var(--goodbg);color:var(--good)}
.bugs{display:grid;gap:6px;margin-top:10px}.bugs button{min-height:56px;padding:8px 14px;text-align:left;border-radius:12px;background:var(--code);color:#f4f5ff;font:500 .95rem/1.5 var(--mono);white-space:pre-wrap;border:2px solid transparent;position:relative}.bugs .fine{opacity:.5}.bugs .fixed{border-color:#6fe3b6}
.want{display:grid;grid-template-columns:1fr 1fr;gap:10px}.want div{background:var(--card);border-radius:14px;padding:10px 14px;font:500 .95rem/1.5 var(--mono);white-space:pre-wrap;overflow-wrap:anywhere}.want small{display:block;font:600 .8rem/1.6 Pretendard,system-ui,sans-serif;color:var(--mut)}.want .b{background:var(--badbg);color:var(--bad)}
.gacts.duo{display:grid;grid-template-columns:1fr 2fr;gap:10px}.gacts .sub{border-radius:18px;padding-inline:6px}
.pics .px{animation:pop .22s backwards;transform-box:fill-box;transform-origin:center}
.tv{margin-top:10px;background:var(--card);border-radius:16px;padding:10px 16px;font:500 1rem/1.5 var(--mono);white-space:pre-wrap;overflow-wrap:anywhere;border:2px solid transparent}.tv small{display:block;font:600 .8rem/1.6 Pretendard,system-ui,sans-serif;color:var(--mut)}.tv.ran{border-color:var(--good);background:var(--goodbg)}.tv.ran small{color:var(--good)}.tv.ran span::after{content:"";display:inline-block;width:.5em;height:1.05em;margin-left:2px;vertical-align:-.15em;background:var(--good);animation:blink .8s steps(2) infinite}@keyframes blink{50%{opacity:0}}.tv:empty{display:none}
.boxes .bx{position:relative;padding-top:12px}.boxes .bx b{border-radius:4px 4px 14px 14px;border-top-width:6px;overflow:hidden}.boxes .got b span{display:block;animation:drop .4s cubic-bezier(.3,1.5,.6,1)}@keyframes drop{from{transform:translateY(-190%)}}.boxes .ask{animation:lift 1s ease-in-out infinite alternate}@keyframes lift{to{transform:translateY(-5px)}}
.bugs{position:relative;padding-top:24px}.crit{position:absolute;top:0;left:0;width:34px;height:28px;animation:crawl 7s linear infinite;pointer-events:none}.crit svg,.gone svg{display:block;width:34px;height:28px;stroke-width:2.500}@keyframes crawl{0%{left:0;transform:rotate(90deg)}47%{left:calc(100% - 34px);transform:rotate(90deg)}50%{left:calc(100% - 34px);transform:rotate(-90deg)}97%{left:0;transform:rotate(-90deg)}100%{left:0;transform:rotate(90deg)}}@media (max-height:720px){.crit{display:none}.bugs{padding-top:0}}.gone{position:absolute;right:16px;top:50%;margin-top:-14px;animation:gone 1s .15s forwards}@keyframes gone{30%{transform:translateY(-34px) rotate(160deg)}100%{transform:translateY(150px) rotate(420deg);opacity:0}}.bugs .fixed{animation:fixed .5s}@keyframes fixed{40%{background:#1f7d5c}}
.fx{position:fixed;z-index:8;pointer-events:none;left:0;top:0}.fx svg{display:block;width:30px;height:30px;fill:#ffb21f;stroke:#b87400;stroke-width:1.5}.fx i{display:block;width:9px;height:9px;border-radius:2px}
@media (prefers-reduced-motion:reduce){.crit,.map *,.boxes *,.bugs .fixed,.gone,.pics .px,.tv span::after{animation:none!important}.gone{display:none}}
</style>`);
const sel=(k,i)=>i<0?null:`[data-${k}="${i}"]`;
const AR={p:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',n:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'};
// 로봇 친구: 별을 모으면 꾸미기가 열립니다. [이름, 필요한 별, 그림]
const ANT='<path d="M10 5V2" stroke="#6fe3b6" stroke-width="1.5"/><circle cx="10" cy="1.500" r="1.400" fill="#ff8b73"/>';
GAMES.hats=[['기본',0,ANT],['모자',5,'<path d="M4 5.800a6 5.500 0 0 1 12 0z" fill="#ffc53d"/><rect x="11" y="4.600" width="8.500" height="1.700" rx=".85" fill="#e09b00"/>'],['리본',15,'<path d="M13 4L9 1.500v5zM13 4l4-2.500v5z" fill="#ff7aa2"/><circle cx="13" cy="4" r="1.300" fill="#ffd0dc"/>'],['헤드폰',30,'<path d="M3.500 10a6.500 7.500 0 0 1 13 0" stroke="#7f95ff" stroke-width="1.800" fill="none"/><rect x="2" y="8" width="3" height="5.500" rx="1.400" fill="#a9b8ff"/><rect x="15" y="8" width="3" height="5.500" rx="1.400" fill="#a9b8ff"/>'],['안경',50,ANT+'<path d="M5 10a2.500 2.500 0 1 0 5 0 2.500 2.500 0 1 0-5 0M10 10a2.500 2.500 0 1 0 5 0 2.500 2.500 0 1 0-5 0" stroke="#ffc53d" stroke-width="1" fill="none"/>'],['요리사',75,'<path d="M5 5.800V2.500a2.500 2.500 0 0 1 1.500-4.300 4 4 0 0 1 7 0A2.500 2.500 0 0 1 15 2.500v3.300z" fill="#fff" stroke="#c9d0ff" stroke-width=".5"/>'],['마법사',105,'<path d="M5 5.500L11.500-4.500l3.500 10z" fill="#8a5cf0"/><ellipse cx="10" cy="5.500" rx="8" ry="1.300" fill="#6a3fd0"/><circle cx="10.500" cy="2" r="1" fill="#ffc53d"/>'],['왕관',140,'<path d="M4.500 5.800V-1l3 3L10-2l2.500 4 3-3v6.800z" fill="#ffc53d" stroke="#e09b00" stroke-width=".5"/><circle cx="10" cy="3.500" r=".9" fill="#ff5a7a"/>']];
const face=(hat=0,mood='')=>`<rect x="4" y="5" width="12" height="11" rx="3" fill="#14a06f"/>${mood==='good'?'<path d="M6 10.300q1.500-2 3 0M11 10.300q1.500-2 3 0" stroke="#fff" stroke-width="1.100" fill="none" stroke-linecap="round"/><path d="M7.500 12.300h5a2.500 2.300 0 0 1-5 0z" fill="#fff"/>':`<circle cx="7.500" cy="9.800" r="1.600" fill="#fff"/><circle cx="12.500" cy="9.800" r="1.600" fill="#fff"/><circle cx="7.800" cy="10" r=".7" fill="#14183a"/><circle cx="12.800" cy="10" r=".7" fill="#14183a"/><path d="${mood==='no'?'M8.300 14q1.700-1.600 3.400 0':'M8.300 12.900q1.700 1.500 3.400 0'}" stroke="#fff" stroke-width=".9" fill="none" stroke-linecap="round"/>`}${GAMES.hats[hat]?.[2]||ANT}`;
GAMES.bud=(hat,mood)=>`<svg viewBox="1 -5 18 21.500" aria-hidden="true"><g class="${mood==='good'?'joy':''}">${face(hat,mood)}</g></svg>`;
// 짧은 소리: 음 [높이(Hz), 시작(초)]. 끄면 GAMES.mute=true
let ac;const TONE={tap:[[520,0]],step:[[330,0]],no:[[220,0],[175,.12]],good:[[523,0],[659,.09],[784,.18],[1047,.27]],gift:[[523,0],[659,.1],[784,.2],[1047,.3],[1319,.42]]};
GAMES.snd=(k,up=0)=>{if(GAMES.mute)return;try{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();for(const[f,d]of TONE[k]){const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+d;o.type='triangle';o.frequency.value=f*2**(Math.min(up,9)/12);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(k==='step'||k==='tap'?.07:.14,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+.17);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+.2)}}catch{}};
// 꽃가루가 터지고 별 n개가 위쪽 별 자리로 날아갑니다
GAMES.fx=(from,n)=>{if(!from||!from.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=from.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,add=(h,k,o)=>{const e=document.createElement('div');e.className='fx';e.setAttribute('aria-hidden','true');e.innerHTML=h;document.body.append(e);e.animate(k,o).onfinish=()=>e.remove()};
 for(let i=0;i<22;i++){const a=i/22*6.28+Math.random()*.4,d=70+Math.random()*120,dx=Math.cos(a)*d,dy=Math.sin(a)*d-60;add(`<i style="background:${['#ff6a4d','#7f95ff','#ffb21f','#14a06f','#ff7aa2'][i%5]}"></i>`,[{transform:`translate(${x}px,${y}px)`},{transform:`translate(${x+dx}px,${y+dy}px) rotate(300deg)`,opacity:1,offset:.55},{transform:`translate(${x+dx*1.2}px,${y+dy+150}px) rotate(700deg)`,opacity:0}],{duration:900+Math.random()*400,easing:'cubic-bezier(.2,.7,.5,1)',fill:'both'})}
 const g=document.getElementById('gstar');if(!g)return;const t=g.getBoundingClientRect();for(let i=0;i<n;i++)add(`<svg viewBox="0 0 24 24">${STAR}</svg>`,[{transform:`translate(${x-15}px,${y-15}px) scale(.3)`},{transform:`translate(${x+(i-1)*44-15}px,${y-90}px) scale(1.5)`,offset:.4},{transform:`translate(${t.left}px,${t.top}px) scale(.7)`}],{duration:850,delay:i*110,easing:'ease-in-out',fill:'both'});
 g.animate([{transform:'scale(1)'},{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:400,delay:850})};
const YAY=['좋아요!','훌륭해요!','바로 그거예요!','멋져요!','정확해요!'],STAR='<path d="M12 3l2.700 5.800 6.300.7-4.700 4.300 1.300 6.200L12 16.900 6.400 20l1.300-6.200L3 9.500l6.300-.7z"/>';
const shell=(el,x,nav)=>{const one=x.only;el.innerHTML=`<div class="glv" ${one?'hidden':''}>${nav?`<button data-nav="-1" aria-label="앞 판">${AR.p}</button>`:''}<span id="glv"></span>${nav?`<button data-nav="1" aria-label="다음 판">${AR.n}</button>`:'<span id="gsc"></span>'}</div><p class="goal" id="goal"></p><div class="gmid" id="gmid"><div id="pic"></div><div id="gcode"></div><div id="tv" class="tv"></div></div><div class="gdock" id="gdock"><div class="talk"><span class="bud" id="gbud"></span><p class="gsay" id="gsay" role="status"></p><button class="tipb" id="gtip" data-act="tip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M8.500 15a6 6 0 1 1 7 0v0h-7z"/></svg>힌트</button></div><div class="gchips" id="gchips"></div><div class="gacts" id="gacts"></div></div>`;
 const $=i=>el.querySelector('#'+i);let wonAt=0;
 // 키보드나 화면 읽기로 눌렀을 때, 다시 그린 뒤에도 초점이 단추에 남게 합니다
 el.onclick=e=>{if(e.detail===0)setTimeout(()=>{if(!document.activeElement||document.activeElement===document.body)(el.querySelector('[data-act=next]')||el.querySelector('.gchips button:not(:disabled),.bugs button:not(:disabled)'))?.focus({preventScroll:true})})};
 const say=(t,c='')=>{$('gsay').innerHTML=c==='good'?t:esc(t);$('gsay').className='gsay '+c;$('gbud').innerHTML=GAMES.bud(x.hat,c)};
 const S={$,say,
  win(t,slips){wonAt=Date.now();const r=x.star(slips);GAMES.snd('good',r.combo-1);$('gtip').hidden=true;say(`<span class="gst" aria-label="별 ${r.n}개">${[1,2,3].map(i=>`<svg viewBox="0 0 24 24" class="${i<=r.n?'on':''}">${STAR}</svg>`).join('')}<b>${r.combo>1?r.combo+'번 연속 성공!':YAY[int(0,4)]}</b></span><span>${esc(t)}</span>`,'good');GAMES.fx($('gbud'),r.n)},
  right(t){GAMES.snd('good');wonAt=Date.now();say(esc(t),'good')},
  ready:()=>Date.now()-wonAt>300,   // 빨리 두 번 눌러도 설명을 건너뛰지 않게 합니다
  tip(){const q=GAMES.peek().next;el.querySelectorAll('.tip').forEach(b=>b.classList.remove('tip'));if(q)el.querySelector(q)?.classList.add('tip')},
  chips(a){const L=Math.max(0,...a.map(c=>c[0].length)),n=a.length;$('gchips').style.setProperty('--l',L>16?16:Math.max(3,L));$('gchips').style.setProperty('--n',L>16?1:L>9?2:n<=3?n:L>6?Math.min(3,n):n===4?4:n<=6&&L>4?3:4);$('gchips').innerHTML=a.map(([t,at])=>`<button ${at}>${esc(t)}</button>`).join('')},
  next(t,quit){$('gacts').className='gacts'+(t&&quit?' duo':'');$('gacts').innerHTML=t?(quit?'<button class="sub" data-act="stop">그만</button>':'')+`<button class="go" data-act="next">${t}</button>`:''},
  // 남는 자리만큼 그림을 키우고, 모자라면 줄입니다. 아래 단추 자리는 판이 끝날 때까지 움직이지 않습니다
  fit(){const d=$('gdock'),m=$('gmid'),h=innerHeight;$('gtip').hidden=false;d.style.minHeight='';m.style.removeProperty('--mh');d.style.minHeight=d.offsetHeight+'px';const sv=m.querySelector('#pic svg');if(!sv)return;const used=[...m.children].reduce((n,c)=>n+c.offsetHeight,0)+18,free=m.clientHeight-used-Math.max(0,document.documentElement.scrollHeight-h);m.style.setProperty('--mh',Math.round(Math.max(h*.13,Math.min(h*.4,sv.getBoundingClientRect().height+free)))+'px')}};
 return S};

// ── 빈칸에 코드 조각을 넣어 푸는 두 게임의 공통 부분 ──
// 판 = {t: 할 일, c: 코드({0}이 빈칸), s: [빈칸마다 고를 조각], a: [모범 답 번호]}
const slots=(el,done,x,LV,G)=>{
 if(x.only)LV=[LV.length>12?LV[int(12,LV.length-1)]:LV[int(Math.max(0,x.best-2),Math.min(11,x.best))]];
 const S=shell(el,x,true),{$,say}=S;let lv=x.only?0:x.best||0,top=lv,val,cur,dead,slips,busy,won,over=false,ts=[];if(lv===LV.length)lv=0;
 const later=(f,t)=>ts.push(setTimeout(()=>over||f(),t)),code=v=>LV[lv].c.replace(/\{(\d)\}/g,(_,i)=>v[i]??'?'),ans=i=>LV[lv].s[i][LV[lv].a[i]],guide=()=>x.first&&!lv&&!slips;
 const api={$,say,later,get lv(){return lv},get L(){return LV[lv]},get val(){return val},code,line(i,c='on'){el.querySelectorAll('.gcode .l').forEach((l,k)=>l.className='l '+(k===i?c:''))},
  win(t){won=true;busy=false;top=Math.max(top,lv+1);if(!x.only)x.mark(Math.min(top,12));S.win(t,slips);ui()},
  // 맞은 칸은 남기고, 틀린 칸만 비우고 그 조각을 끕니다
  fail(t){slips++;GAMES.snd('no');say(t,'no');later(()=>{val.forEach((v,i)=>{if(v!==ans(i)){dead[i].add(v);val[i]=undefined}});cur=val.indexOf(undefined);busy=false;G.reset(api);draw();ui();if(slips>1)S.tip()},1300)}};
 const draw=()=>{$('gcode').className='code gcode';$('gcode').innerHTML=LV[lv].c.split('\n').map(l=>`<span class="l">${l.split(/(\{\d\})/).map(p=>{const m=/^\{(\d)\}$/.exec(p);if(!m)return x.paint(p);const i=+m[1],v=val[i],sure=v!==undefined&&slips&&!busy;return `<button class="slot ${v===undefined?'':'full'} ${sure?'sure':''} ${i===cur&&!won&&!busy?'cur':''}" data-slot="${i}" aria-label="빈칸 ${i+1}${v===undefined?'':' '+esc(v)}">${v===undefined?'?':esc(v)}</button>`}).join('')}</span>`).join('')};
 const ui=()=>{$('glv').innerHTML=`${G.at?G.at(lv)+' ':''}${lv+1}판 <small>${esc(LV[lv].k)}</small>`;const[a,b]=el.querySelectorAll('[data-nav]');a.disabled=busy||lv===0;b.disabled=busy||lv>=Math.min(top,LV.length-1);$('gtip').disabled=busy;
  S.chips(won?[]:LV[lv].s[cur].map((t,i)=>[t,`data-chip="${i}" class="${dead[cur].has(t)?'dead':''}" ${busy||dead[cur].has(t)?'disabled':''}`]));S.next(won&&(x.only?'다음':lv+1<LV.length?'다음 판':'결과 보기'),!x.only&&lv+1<LV.length);if(!won&&!busy&&guide())S.tip()};
 const open=n=>{ts.forEach(clearTimeout);ts=[];lv=n;val=LV[n].s.map(()=>undefined);dead=val.map(()=>new Set());cur=slips=0;busy=won=false;$('goal').textContent=LV[n].t;draw();ui();say(guide()?'반짝이는 조각을 눌러 보세요!':n&&!x.only?'? 칸에 들어갈 조각을 누르세요.':G.help);G.open(api);S.fit()};
 const hit=e=>{const b=e.target.closest('button');if(!b||b.disabled||busy||over)return;const d=b.dataset;
  if(d.nav)return open(lv+ +d.nav);if(d.act==='stop'){if(S.ready())document.getElementById('quit').click();return}if(d.act==='next'){if(!S.ready())return;if(lv+1<LV.length)return open(lv+1);stop();return done(LV.length)}if(won)return;
  if(d.act==='tip'){slips++;cur=val.findIndex((v,i)=>v!==ans(i));draw();ui();S.tip();return say('반짝이는 조각을 눌러 보세요.')}
  if(d.slot){cur=+d.slot;draw();ui()}else if(d.chip){GAMES.snd('tap');val[cur]=LV[lv].s[cur][d.chip];const n=val.indexOf(undefined);if(n>=0){cur=n;say('좋아요, 다음 ? 칸이에요.');draw();return ui()}busy=true;draw();ui();G.run(api)}};
 el.addEventListener('click',hit);function stop(){over=true;ts.forEach(clearTimeout);el.removeEventListener('click',hit)}
 // 시험용: 다음에 누를 곳과 틀린 곳
 GAMES.peek=()=>({lv,busy,won,next:won?'[data-act=next]':busy?null:(()=>{const i=val.findIndex((v,i)=>v!==ans(i));return i===cur?`[data-chip="${LV[lv].a[i]}"]`:`[data-slot="${i}"]`})(),wrong:won||busy?null:sel('chip',LV[lv].s[cur].findIndex(v=>v!==ans(cur)&&!dead[cur].has(v)))});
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
// 세계: [이름, 바탕, 길 두 색, 바위, 바위 그늘, 바위 위, 장식]
const WORLD=[['풀밭','#3da564','#f0e2b4','#e6d59f','#8b93a8','#6d758c','#7ccf6f','<path d="M3 7l1-3 1 3M6 7l.8-2 .8 2" stroke="#8fe08a" stroke-width=".9" fill="none"/>'],['바닷가','#2f8fd0','#fbe3ab','#f3d592','#8d99ad','#6a768e','#bfe6ff','<path d="M2 6q1.500-1.600 3 0t3 0" stroke="#8fd0f7" stroke-width=".9" fill="none"/>'],['눈밭','#8fb9e3','#fff','#eaf3ff','#8a9bb8','#6b7c9b','#fff','<circle cx="4" cy="5" r="1" fill="#fff"/><circle cx="9" cy="3" r=".7" fill="#fff"/>'],['우주','#171b45','#4a52a8','#414896','#a07bc9','#7c59a6','#c9a6ec','<circle cx="4" cy="4" r=".7" fill="#fff"/><circle cx="14" cy="16" r=".5" fill="#ffe08a"/>']];
const world=lv=>WORLD[lv<12?lv/3|0:lv%4];
const sim=(src,map)=>{const L=src.split('\n'),T=[],fn={},END={},H=map.length,W=map[0].length,at=c=>{const y=map.findIndex(r=>r.includes(c));return[map[y].indexOf(c),y]};
 let p=at('S');const rock=d=>{const x=p[0]+DIR[d][0],y=p[1]+DIR[d][1];return x<0||y<0||x>=W||y>=H||map[y][x]==='#'},star=()=>map[p[1]][p[0]]==='G';
 const ind=l=>/^ */.exec(l)[0].length,body=i=>{let j=i+1;while(j<L.length&&(!L[j].trim()||ind(L[j])>ind(L[i])))j++;return j},see=(l,w)=>{T.push({l,p,w});if(T.length>120)throw END};
 const run=(i,z)=>{while(i<z){const t=L[i].trim(),j=body(i);let r;
  if(!t)i++;else if(r=/^def (\w+)/.exec(t)){fn[r[1]]=[i+1,j];i=j}
  else if(r=/^for \w+ in range\((\d+)\):/.exec(t)){for(let k=0;k<+r[1];k++){see(i,`${+r[1]}번 가운데 ${k+1}번째 반복!`);run(i+1,j)}i=j}
  else if(/^while not star\(\):/.test(t)){while(!star()){see(i,'아직 별이 아니에요. 계속!');run(i+1,j)}i=j}
  else if(r=/^if rock\("(\w+)"\):/.exec(t)){const y=rock(r[1]);see(i,`${KO[r[1]]}에 바위가 있나? ${y?'네!':'아니요!'}`);const e=body(j);y?run(i+1,j):run(j+1,e);i=e}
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
GAMES.bot=(el,done,x)=>{const go=(a,p)=>{a.$('pic').querySelector('.r').style.transform=`translate(${p[0]*20}px,${p[1]*20}px)`},hop=a=>{const e=a.$('pic').querySelector('.in3');e.classList.remove('hop');void e.getBoundingClientRect();e.classList.add('hop')};
 return slots(el,done,x,x.best>=12?[...BOT,...mix(NEWBOT).map(f=>made(f()))]:BOT,{help:'? 칸에 들어갈 조각을 누르세요. 제가 바로 움직일게요!',at:n=>world(n)[0],reset(a){const m=a.L.m,y=m.findIndex(r=>r.includes('S'));a.$('pic').querySelector('.tr').innerHTML='';go(a,[m[y].indexOf('S'),y])},
 open(a){const m=a.L.m,W=m[0].length,H=m.length,[,bg,p1,p2,rk,sh,top,deco]=world(a.lv);let g='',s;const pad=Math.max(0,(H*2.1-W)*10),px=Math.ceil(pad/20);
  for(let y=0;y<H;y++)for(let c=-px;c<W+px;c++){const k=m[y][c]??' ',t=`transform="translate(${c*20} ${y*20})"`;if(k===' '||k==='#')g+=`<g ${t}>${(c*7+y*5)%3?'':deco}</g>`;if(k==='#')g+=`<g ${t}><ellipse cx="10" cy="17" rx="8.500" ry="2" fill="#0003"/><path d="M2.500 17c-.5-4 1.200-7.500 3.800-10.200 2.200-2.300 5.200-2.600 7.600-.6 2.800 2.400 4 6.500 3.600 10.800z" fill="${rk}"/><path d="M12 5.300c3.700 2 5.800 6.700 5.500 11.700h-5c1.500-4 1.300-8-.5-11.700z" fill="${sh}"/><path d="M4.700 9c.5-.8 1-1.500 1.600-2.200 2.200-2.300 5.200-2.600 7.600-.6.7.6 1.200 1.300 1.700 2-1.800 1-3-.3-4.500.6S7.500 9.800 4.700 9z" fill="${top}"/></g>`;else if(k!==' '){g+=`<rect x="${c*20-.3}" y="${y*20-.3}" width="20.600" height="20.600" rx="2" fill="${(c+y)%2?p1:p2}"/>`}if(k==='S')s=[c,y]}
  g+=`<circle cx="${s[0]*20+10}" cy="${s[1]*20+15}" r="6" fill="#0001"/><g class="tr"></g>`;for(let y=0;y<H;y++){const c=m[y].indexOf('G');if(c>=0)g+=`<ellipse cx="${c*20+10}" cy="${y*20+17.500}" rx="5" ry="1.400" fill="#0003"/><g class="gl"><path transform="translate(${c*20+10} ${y*20+9.500})" d="M0-7l2 4.700 5 .4-3.800 3.300 1.200 5L0 3.800-4.400 6.400l1.200-5L-7-1.900l5-.4z" fill="#ffc53d" stroke="#c98a00" stroke-width=".8" stroke-linejoin="round"/></g>`}
  a.$('pic').innerHTML=`<svg class="map" style="background:${bg}" viewBox="${-pad} -4 ${W*20+pad*2} ${H*20+8}" role="img" aria-label="로봇 지도">${g}<g class="r"><ellipse cx="10" cy="17" rx="6" ry="1.600" fill="#0004"/><g class="in3">${face(x.hat)}</g></g></svg>`;go(a,s)},
 run(a){const{T,win,s}=sim(a.code(a.val),a.L.m);let i=0,at=s;a.say('갑니다!');
  const tick=()=>{if(i===T.length){if(!win)return a.fail(T.length>100?'끝나지 않고 계속 돌아요.':'별에 닿기 전에 코드가 끝났어요.');a.$('pic').querySelector('.gl').classList.add('got');a.$('pic').querySelector('.in3').innerHTML=face(x.hat,'good');a.$('pic').querySelector('.in3').className.baseVal='in3 joy';return a.win('코드대로 별에 도착했어요.')};
   const t=T[i++],mv=t.p+''!==at+'';if(t.bump){a.line(t.l,'bad');const r=a.$('pic').querySelector('.r');r.classList.add('hit');setTimeout(()=>r.classList.remove('hit'),300);return a.fail(`쿵! ${t.l+1}번째 줄에서 막혔어요. ${KO[t.bump]}은 못 가요.`)}
   a.line(t.l);if(t.w&&T.length<60)a.say(t.w);if(mv){a.$('pic').querySelector('.tr').insertAdjacentHTML('beforeend',`<circle class="fp" cx="${at[0]*20+10}" cy="${at[1]*20+10}" r="2" fill="#14a06f"/>`);GAMES.snd('step',i);go(a,t.p);hop(a)}at=t.p;a.later(tick,T.length>60?25:mv?T.length>9?250:320:T.length>12?230:330)};tick()}})};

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
GAMES.art=(el,done,x)=>{const HUE=['#7f95ff','#6fb6ff','#5fd6c8','#8fe08a','#ffa37f'];const want=a=>a.L.o(a.L.a.map((k,i)=>a.L.s[i][k])),trim=r=>r.map(l=>l.trimEnd());
 const pic=(rows,W,H,bad=-1,nw=-1)=>{let g='';for(let y=0;y<H;y++)for(let c=0;c<W;c++){const k=(rows?.[y]||'')[c];g+=k==='■'?`<rect x="${c*20+1}" y="${y*20+1}" width="18" height="18" rx="3" ${y===nw?`class="px" style="animation-delay:${c*.03}s"`:''} fill="${HUE[y%5]}"/>`:k==='★'?`<g ${y===nw?`class="px" style="animation-delay:${c*.03}s"`:''}><path transform="translate(${c*20+10} ${y*20+10}) scale(1.2)" d="M0-7l2 4.700 5 .4-3.800 3.300 1.200 5L0 3.800-4.400 6.400l1.200-5L-7-1.900l5-.4z" fill="#ffc53d"/></g>`:`<circle cx="${c*20+10}" cy="${y*20+10}" r="1.500" fill="#4a5290"/>`}
  if(bad>=0)g+=`<rect x=".5" y="${bad*20+.5}" width="${W*20-1}" height="19" rx="4" fill="none" stroke="#ff8b73" stroke-width="2"/>`;return `<svg viewBox="0 0 ${W*20} ${H*20}">${g}</svg>`};
 const show=(a,rows,bad,nw)=>{const w=want(a),R=a.r||rows||[],W=Math.max(5,...w.map(l=>l.length),...R.map(l=>l.length)),H=Math.max(w.length,R.length,3);
  a.$('pic').innerHTML=`<div class="pics"><figure role="img" aria-label="목표 그림"><figcaption>이렇게 만드세요</figcaption>${pic(w,W,H)}</figure><figure role="img" aria-label="내 코드의 그림"><figcaption>내 코드의 결과</figcaption>${pic(rows,W,H,bad,nw)}</figure></div>`};
 return slots(el,done,x,x.best>=12?[...ART,...mix(NEWART).map(f=>made(f()))]:ART,{help:'왼쪽 그림과 같아지게, ? 칸에 들어갈 조각을 누르세요.',open(a){a.r=null;show(a)},reset(){},
 run(a){const r=a.L.o(a.val),w=want(a),A=trim(r),B=trim(w);let b=-1;for(let i=0;i<Math.max(A.length,B.length)&&b<0;i++)if(A[i]!==B[i])b=i;a.r=r;const pl=a.L.c.split('\n').findLastIndex?.(l=>/print/.test(l))??-1;let k=0;a.say('한 줄씩 그려 볼게요!');
  const tick=()=>{if(k<r.length){show(a,r.slice(0,k+1),-1,k);a.line(pl);GAMES.snd('step',k*2);k++;return a.later(tick,r.length>4?170:220)}a.line(-1);show(a,r,b);b<0?a.win('코드로 똑같이 그렸어요.'):a.fail(`아깝다! ${b+1}번째 줄이 달라요.`)};tick()}})};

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
 const S=shell(el,x),{$,say}=S,m=Math.max(4,x.mem+1),deck=mix(LINE.filter(l=>l[0]<=m)).slice(0,x.only?1:3).sort((a,b)=>a[0]-b[0]);let n=0,score=0,ty=0,q,tok,want,got,slips,here,won,over=false;
 const open=()=>{q=deck[n];want=[q[2],...q[6]||[]].map(s=>s.split(' '));tok=mix([...want[0],q[3]]);got=[];slips=here=0;won=false;$('goal').textContent=q[1];tv();draw();say(x.first&&!n?'반짝이는 조각을 차례로 눌러 보세요!':'앞에서부터 차례로 조각을 누르세요.');S.fit()};
 // 나와야 하는 결과를 먼저 보여 주고, 다 만들면 한 글자씩 찍어 냅니다
  const tv=run=>{clearInterval(ty);$('tv').className='tv'+(run?' ran':'');$('tv').innerHTML=`<small>${run?'실행 결과':'나와야 하는 결과'}</small><span>${esc(run?'':q[5])}</span>`;if(!run)return;const c=[...q[5]],e=$('tv').querySelector('span');let i=0;const step=()=>{e.textContent=c.slice(0,i+=Math.max(1,c.length>>4)).join('');if(i>=c.length)clearInterval(ty)};ty=setInterval(step,45);step()};
  const fits=(g,t)=>want.some(w=>[...g,t].every((v,i)=>v===w[i])),now=()=>got.map(g=>tok[g]);
 const draw=()=>{$('glv').textContent=`${n+1} / ${deck.length}문제`;$('gsc').textContent=`한 번에 ${score}개`;
  $('gcode').className='code gcode';$('gcode').innerHTML=q[4].split('\n').map(l=>{const i=l.indexOf('@');if(i<0)return `<span class="l">${x.paint(l)}</span>`;return won?`<span class="l on">${x.paint(l.replace('@',tidy(now())))}</span>`:`<div class="lineq" style="margin-left:${16+i*9}px">${want[0].map((_,k)=>k<got.length?`<b>${esc(tok[got[k]])}</b>`:`<i class="${k===got.length?'cur':''}"></i>`).join('')}</div>`}).join('');
  S.chips(won?[]:tok.map((t,i)=>[t,`data-tok="${i}" class="${got.includes(i)?'used':''}" ${got.includes(i)?'disabled':''}`]));S.next(won&&(n+1<deck.length||x.only?'다음':'결과 보기'));if(!won&&(here>1||x.first&&!n))S.tip()};
 const hit=e=>{const b=e.target.closest('button');if(!b||b.disabled||over)return;const d=b.dataset;if(d.act==='next'){if(!S.ready())return;if(++n<deck.length)return open();stop();return done(score)}if(won)return;
  if(d.act==='tip'){slips++;here=2;draw();return say('반짝이는 조각을 눌러 보세요.')}if(!d.tok)return;
  if(!fits(now(),tok[d.tok])){slips++;here++;GAMES.snd('no');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');if(here>1)S.tip();return say(here>1?'반짝이는 조각이 들어갈 차례예요.':`‘${tok[d.tok]}’ 조각은 이 자리가 아니에요.`,'no')}
  got.push(+d.tok);here=0;if(got.length<want[0].length){GAMES.snd('tap');say('좋아요, 계속!');return draw()}won=true;if(!slips)score++;draw();S.win('완성한 줄을 실행했어요.',slips);tv(1)};
 el.addEventListener('click',hit);function stop(){over=true;clearInterval(ty);el.removeEventListener('click',hit)}
 GAMES.peek=()=>won?{won,next:'[data-act=next]'}:{next:`[data-tok="${tok.findIndex((t,i)=>!got.includes(i)&&fits(now(),t))}"]`,wrong:`[data-tok="${tok.findIndex((t,i)=>!got.includes(i)&&!fits(now(),t))}"]`};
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
 const S=shell(el,x),{$,say}=S,m=Math.max(4,x.mem+1),deck=(()=>{const A=mix(PROG.map(f=>neat(f())).filter(p=>p.n<=m&&p.s.length<6)),o=[A.shift()];if(!x.only&&o[0].s.length<3)o.push(A.find(p=>p.s.length<4));return o.sort((a,b)=>a.n-b.n)})(),all=deck.reduce((n,p)=>n+p.s.length,0);let n=0,k=0,seen=0,score=0,slip,all3=0,won,ops,box,over=false;
 // 묻지 않는 줄의 값은 미리 채웁니다
 const fill=(p,a,b)=>{for(let i=a;i<b;i++){const r=/^(\w+) = (\d+|\[\d+\]|\{.+\}|".+")$/.exec(p.c[i]);if(r&&!p.s.some(s=>s[0]===i))box[r[1]]=r[2].replace(/"/g,"'")}};
 const open=()=>{const p=deck[n],s=p.s[k];if(!k){box={};fill(p,0,s[0])}else fill(p,p.s[k-1][0]+1,s[0]);won=slip=false;ops=mix([s[2],...s[3]]);draw();say(x.first&&!seen?'제가 색칠된 줄을 실행해요. 상자에 뭐가 들어갈까요?':'색칠된 줄을 실행해요. 어떻게 될까요?');S.fit();if(x.first&&!seen)S.tip()};
 const draw=()=>{const p=deck[n],s=p.s[k],q=s[1][0]==='?';$('glv').textContent=deck.length>1?`${n+1} / ${deck.length}번째 코드`:`${k+1} / ${p.s.length}번째 줄`;$('gsc').textContent=`${score} / ${all}점`;$('goal').textContent=q?`${s[1].slice(1)} 는 참일까요, 거짓일까요?`:`이 줄을 실행하면 ${s[1]} 상자에는?`;
  $('pic').className='code gcode';$('pic').innerHTML=p.c.map((l,i)=>`<span class="l ${i===s[0]?'on':''}">${x.paint(l)}</span>`).join('');
  const names=[...new Set([...Object.keys(box),...q?[]:[s[1]]])];$('gcode').innerHTML=`<div class="boxes">${names.map(v=>{const ask=v===s[1];return `<span class="bx ${ask?won?'got':'ask':''}"><small>${esc(v)}</small><b><span>${ask&&!won?'?':esc(ask?s[2]:box[v])}</span></b></span>`}).join('')}</div>`;
  S.chips(won?[]:ops.map((o,i)=>[o,`data-op="${i}"`]));S.next(won&&(k+1<p.s.length?'다음 줄 실행':seen<all||x.only?'다음':'결과 보기'))};
 const hit=e=>{const b=e.target.closest('button');if(!b||b.disabled||over)return;const s=deck[n].s[k];
  if(b.dataset.act==='tip'){slip=true;all3++;S.tip();return say('반짝이는 값을 눌러 보세요.')}if(b.dataset.act){if(!S.ready())return;if(s[1][0]!=='?')box[s[1]]=s[2];if(++k===deck[n].s.length){k=0;n++;all3=0}if(n<deck.length)return open();stop();return done(score)}
  if(!b.dataset.op)return;if(ops[b.dataset.op]===s[2]){won=true;seen++;if(!slip)score++;draw();if(k+1===deck[n].s.length)S.win(s[4],all3);else S.right(s[4])}else{slip=true;all3++;GAMES.snd('no');b.className='dead';b.disabled=true;say('앗, 아니에요. '+s[4],'no');if(all3>1)S.tip()}};
 el.addEventListener('click',hit);function stop(){over=true;el.removeEventListener('click',hit)}
 GAMES.peek=()=>{const s=deck[n].s[k];return won?{won,next:'[data-act=next]'}:{next:`[data-op="${ops.indexOf(s[2])}"]`,wrong:sel('op',ops.findIndex((o,i)=>o!==s[2]&&!el.querySelector(sel('op',i)).disabled))}};
 open();return stop};

// ── 5. 버그 잡기: 잘못된 줄을 찾아 누르면 고쳐집니다 ──
const CRIT='<svg viewBox="0 0 34 28" aria-hidden="true"><path d="M11 7L7 2M23 7l4-5M8 14H2M26 14h6M9 20l-5 4M25 20l5 4" stroke="#d9482b" fill="none" stroke-linecap="round"/><ellipse cx="17" cy="15" rx="9" ry="10" fill="#ff6a4d" stroke="none"/><path d="M17 8v17" stroke="#14183a" stroke-width="1.500"/><circle cx="13" cy="9" r="2.400" fill="#fff" stroke="none"/><circle cx="21" cy="9" r="2.400" fill="#fff" stroke="none"/><circle cx="13" cy="8.500" r="1.100" fill="#14183a" stroke="none"/><circle cx="21" cy="8.500" r="1.100" fill="#14183a" stroke="none"/><circle cx="12.500" cy="16" r="1.500" fill="#14183a" stroke="none"/><circle cx="21.500" cy="18" r="1.500" fill="#14183a" stroke="none"/></svg>';
GAMES.bug=(el,done,x)=>{
 const S=shell(el,x),{$,say}=S,deck=mix(x.bugs.filter(q=>q.c.length<6&&(innerHeight>720||q.c.join('').length<100))).slice(0,x.only?1:3)   // 한눈에 들어오는 길이만
  .sort((a,b)=>a.n-b.n);let n=0,score=0,slip,won,fine,over=false;
 const open=()=>{won=slip=false;fine=new Set();draw();say(x.first&&!n?'반짝이는 줄에 버그가 숨어 있어요. 눌러서 잡아 보세요!':'버그가 숨은 줄을 눌러서 잡으세요.');S.fit();if(x.first&&!n)S.tip()};
 const draw=()=>{const q=deck[n];$('glv').textContent=`${n+1} / ${deck.length}마리`;$('gsc').textContent=`한 번에 ${score}마리`;$('goal').textContent=won?'버그를 잡았어요':'버그가 숨은 줄은 어디일까요?';
  $('pic').innerHTML=`<div class="want">${won?`<div style="grid-column:1/-1"><small>고친 코드의 결과</small>${esc(q.y||'에러 없이 실행돼요')}</div>`:`<div><small>나와야 하는 결과</small>${esc(q.y||'에러 없이 실행')}</div><div class="b"><small>지금 결과</small>${esc(q.x||'아무것도 안 나옴')}</div>`}</div>`;
  $('gcode').innerHTML=`<div class="bugs">${won?'':`<span class="crit">${CRIT}</span>`}${q.c.map((l,i)=>`<button data-line="${i}" class="${won&&i===q.b?'fixed':fine.has(i)?'fine':''}" ${won||fine.has(i)?'disabled':''}>${x.paint(won&&i===q.b?q.f:l)}${won&&i===q.b?`<span class="gone">${CRIT}</span>`:''}</button>`).join('')}</div>`;
  S.next(won&&(n+1<deck.length||x.only?'다음':'결과 보기'))};
 const hit=e=>{const b=e.target.closest('button');if(!b||b.disabled||over)return;const q=deck[n];if(b.dataset.act==='tip'){slip=true;S.tip();return say('반짝이는 줄을 자세히 보세요.')}if(b.dataset.act){if(!S.ready())return;if(++n<deck.length)return open();stop();return done(score)}
  if(b.dataset.line===undefined)return;const i=+b.dataset.line;if(i===q.b){won=true;if(!slip)score++;draw();S.win(q.m,fine.size+(slip&&!fine.size))}else{slip=true;GAMES.snd('no');fine.add(i);draw();say('이 줄은 괜찮아요. 다른 줄을 보세요.','no');if(fine.size>1)S.tip()}};
 el.addEventListener('click',hit);function stop(){over=true;el.removeEventListener('click',hit)}
 GAMES.peek=()=>won?{won,next:'[data-act=next]'}:{next:`[data-line="${deck[n].b}"]`,wrong:sel('line',deck[n].c.findIndex((_,i)=>i!==deck[n].b&&!fine.has(i)))};
 open();return stop};
// ── 바로 시작: 로봇이나 그림 하나와 다른 게임 둘을 한 판씩 이어서 합니다. 점수는 모은 별(최고 9) ──
GAMES.mix=(el,done,x)=>{const[a,b]=mix(['line','box','bug']),L=[a,mix(['bot','art'])[0],b];let i=0,sum=0,halt;el.innerHTML='<div class="trip" id="trip" role="img"></div><div class="stg" id="sub"></div>';
 const go=()=>{const t=el.querySelector('#trip');t.setAttribute('aria-label',`3판 가운데 ${i+1}번째`);t.innerHTML=L.map((_,k)=>`<i class="${k<i?'on':k===i?'now':''}"></i>`).join('');scrollTo(0,0);
  halt=GAMES[L[i]](el.querySelector('#sub'),()=>{if(++i<L.length)go();else done(sum)},{...x,only:1,best:x.bests[L[i]]||0,first:x.bests[L[i]]===undefined&&x.first,star(s){const r=x.star(s);sum+=r.n;return r}})};
 go();return()=>halt?.()};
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
