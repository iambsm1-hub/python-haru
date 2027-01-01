// 생성 문제와 실무 단원(앱 안에서 실행할 수 없는 것)을 JSON으로 내보냅니다: node dump.js 틀마다개수 저장할곳
const fs=require('fs'),vm=require('vm'),R=__dirname+'/../',n=+process.argv[2]||60,F=['lessons','more','missions','more-missions','adv','pro','work','deep','gen','code-gen','walk','game'].filter(f=>fs.existsSync(R+f+'.js'));
const o=vm.runInNewContext(F.map(f=>fs.readFileSync(R+f+'.js','utf8')).join('\n').replace('document.head','({insertAdjacentHTML(){}})')+`;const out=[],info=[];
for(const k of GEN.names()){const seen=new Set();let bad=0;for(let s=1;seen.size<${n}&&s<${n}*12;s++){const q=GEN.make('g:'+k+':'+s*7919);if(!q){bad++;continue}const t=JSON.stringify([q.c,q.o,q.r]);if(seen.has(t))continue;seen.add(t);out.push(q)}info.push([k,GEN[k].ch+1,seen.size,bad])}
const mk=[];for(const k of CGEN.names())for(let s=1,n=0;n<25&&s<300;s++){const m=CGEN.make('k:'+k+':'+s*7919);if(m){mk.push(m);n++}}
({game:GAMES.data(),out,info,mk,order:Q.filter(q=>q.t==='order'&&!(typeof WORK!=='undefined'&&parseInt(q.id)-1>=WORK)),bank:typeof WORK==='undefined'?[]:Q.filter(q=>parseInt(q.id)-1>=WORK),oops:OOPS.flatMap((A,c)=>c<WORK?[]:A.filter(o=>!o[5]).map(o=>[c+1,...o])),ch:typeof WORK==='undefined'?[]:CH.slice(WORK)})`,{console});
fs.writeFileSync(process.argv[3],JSON.stringify(o));
