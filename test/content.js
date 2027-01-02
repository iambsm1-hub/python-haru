// 내용 검증: 모범 답안은 통과, 처음 코드는 실패, 퀴즈 정답은 실제 실행 결과와 일치
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),f=await b.newPage();await require('./serve')(f);await f.goto('https://x.test/index.html');
 const[part,of]=[+process.argv[2]||0,+process.argv[3]||1],out=await f.evaluate(async([part,of])=>{const mine=i=>i%of===part;const t0=Date.now(),L=[];let id=0,w;const W={};
  const boot=()=>new Promise((a,b)=>{w=new Worker('runner.js');w.onmessage=({data:d})=>{if(d.ready)a();if(d.failed)b(d.failed);if(d.id)W[d.id]?.(d)}});await boot();L.push('boot '+(Date.now()-t0)+'ms');
  // 끝나지 않는 코드는 앱과 똑같이 Timeout 에러로 보고 실행기를 새로 켭니다
  const run=(code,stdin='',calls=[],walk)=>new Promise(r=>{const t=setTimeout(async()=>{w.terminate();await boot();r({out:'',values:[],err:{type:'Timeout',msg:''}})},4000);W[++id]=d=>{clearTimeout(t);r(d)};w.postMessage({id,code,stdin,calls,walk})});
  const tidy=t=>t.split('\n').map(l=>l.trimEnd()).join('\n').trim();
  const pass=async(m,c)=>{for(const t of m.T){const r=await run(c,t.i||'',t.x?[t.x]:[]);if(r.err)return r.err.type+r.err.msg;const g=t.x?r.values[0]:tidy(r.out);if(g!==(t.x?t.v:tidy(t.o)))return g}
   return(m.need||[]).every(([x])=>new RegExp(x).test(c.replace(/#.*$/gm,'')))||'need'};
  for(const[i,m]of MS.entries()){if(!mine(i))continue;const a=await pass(m,m.a.join('\n'));if(a!==true)L.push(m.id+' 답안 실패 '+a);
   if(m.a.length!==m.e.length)L.push(m.id+' 해설 수');if(m.id!=='m9b'&&await pass(m,m.s)===true)L.push(m.id+' 처음 코드가 통과')}
  for(const x of part?[]:SAMPLES){const r=await run(x[1],x[2]);if(r.err)L.push('예제 '+x[0]+JSON.stringify(r.err));}
  for(const[i,c]of CH.entries())for(const l of c.l){if(i>=WORK||!mine(i))continue;const r=await run(l[2]);if(r.err||tidy(r.out)!==tidy(l[3]))L.push('개념 '+l[0]+r.out+JSON.stringify(r.err))}
  for(const[c,A]of OOPS.entries())for(const[k,[a,x,g,y,,no]]of A.entries()){if(!mine(c)||no||c>=WORK&&!MS.some(m=>m.c===c))continue;const r=await run(a),z=await run(g),e=/^\w+Error$/.test(x);if(e?r.err?.type!==x:r.err||tidy(r.out)!==x)L.push('실수 '+(c+1)+'장 '+k+' '+r.out+JSON.stringify(r.err));if(z.err||tidy(z.out)!==y)L.push('실수 고침 '+(c+1)+'장 '+k+' '+z.out+JSON.stringify(z.err))}
  // 따라가기 기록을 켜도 출력과 에러가 같은지, 걸음마다 설명이 나오는지
  const codes=[];CH.forEach((c,i)=>{if(i<WORK)c.l.forEach(l=>codes.push(l[2]))});Q.forEach(q=>{if(parseInt(q.id)<=WORK&&q.t!=='fill')codes.push(q.c.join('\n'))});OOPS.filter((_,c)=>c<WORK).flat().forEach(o=>codes.push(o[0],o[2]));
  for(const[i,c]of codes.entries()){if(!mine(i))continue;const a=await run(c,''),b=await run(c,'',[],true);if(!b.more&&(a.show!==b.show||a.err?.type!==b.err?.type))L.push('따라가기 다름 '+c+JSON.stringify(b.err));if(b.steps?.length){const s=b.steps,n=c.split('\n');if(s.length>300||s.some((_,i)=>/undefined|NaN/.test(WALK.why(n,s,i))||s[i][1].flat(3).some(v=>/ at 0x/.test(v))))L.push('따라가기 기록 '+c)}else if(!/Syntax|Indent/.test(b.err?.type))L.push('걸음 없음 '+c)}
  // 새로 나온 말: 예의 결과가 맞는지, 문제에 나온 안 배운 말에 모두 뜻이 있는지
  if(!part){for(const w in WORD){const[,x,r]=WORD[w];if(r===undefined)continue;const z=await run('print('+x+')');if(z.err||tidy(z.out)!==r)L.push('말 '+w+' '+z.out+JSON.stringify(z.err))}
   const A=[...Q.map(q=>[q.c,parseInt(q.id)-1,q.id]),...MS.map(m=>[m.a,m.c,m.id])];for(const k of GEN.names())for(let s=1;s<15;s++){const q=GEN.make('g:'+k+':'+s*7919);if(q)A.push([q.c,q.ch,'g:'+k])}for(const k of CGEN.names())for(let s=1;s<15;s++){const m=CGEN.make('k:'+k+':'+s*7919);if(m)A.push([m.a,m.c,'k:'+k])}
   const no={};for(const[c,ch,id]of A)for(const w of WORDS.miss(c.join('\n'),ch))if(!WORD[w]&&!/___$|^(double|b|save|\.push)$/.test(w))(no[w]??=new Set).add(id);for(const w in no)L.push('뜻이 없는 말 '+w+' '+[...no[w]])}
  for(const[i,r]of REF.entries()){if(r[5]||!mine(i))continue;const x=await run(r[3]);if(x.err||tidy(x.out)!==r[4])L.push('사전 '+r[1]+' '+x.out+JSON.stringify(x.err))}
  for(const[i,q]of Q.entries()){if(parseInt(q.id)>WORK||!mine(i))continue;if(q.t==='fill'){for(let k=0;k<q.o.length;k++){const r=await run(q.c.join('\n').replace('___',q.o[k])),same=!r.err&&tidy(r.out)===q.r;if(same!==(k===0))L.push(q.id+' 보기 '+q.o[k]+' '+r.out+JSON.stringify(r.err))}if(q.c.length!==q.e.length)L.push(q.id+' 해설 수');continue}const r=await run(q.c.join('\n'));
   if(q.t!=='bug'&&tidy(r.out)!==tidy(q.t==='read'?q.o[0]:q.r))L.push(q.id+' '+r.out+JSON.stringify(r.err));
   if(q.t==='bug'){const c=[...q.c];c[q.b]=q.f;const g=await run(c.join('\n'));if(g.err)L.push(q.id+' 고친 코드 에러 '+g.err.msg);const t=/^(\w+Error)/.exec(q.m)?.[1];if(q.id!=='9b'&&t!==r.err?.type)L.push(q.id+' '+t+' vs '+r.err?.type)}
   if(q.c.length!==q.e.length)L.push(q.id+' 해설 수')}
  for(const k in FIG){const[c,i]=k.split('-');if(!CH[c]?.l[i])L.push('그림 자리 '+k)}for(const x of NEWS)for(const[h,,go]of x.l)if(typeof go==='number'?!CH[go]:go&&!['code','game','lab','ref'].includes(go))L.push('소식 바로 가기 '+h);if(OOPS.length!==CH.length)L.push('실수 단원 수 '+OOPS.length);
  const ids=[...Q,...MS].map(x=>x.id);if(new Set(ids).size!==ids.length)L.push('id 겹침');L.push('단원 '+CH.length+' 묶음 '+GROUPS.length+' 사전 '+REF.length+' 장별 '+CH.map((_,c)=>Q.filter(q=>parseInt(q.id)-1===c).length+'/'+MS.filter(m=>m.c===c).length)+' 종합 '+MS.filter(m=>m.c===CH.length).length);L.push('문제 '+MS.length+' 퀴즈 '+Q.length);return L},[part,of]);await b.close();const bad=out.filter(x=>!/^(boot|단원|문제) /.test(x));console.log(part?'':out.slice(-2).join('\n'),'\n묶음',part,'실패',bad.length,bad.join('\n'));process.exit(bad.length?1:0)})().catch(e=>{console.log('ERR',e.message);process.exit(1)});
