// 코딩 문제의 "다음 줄 고르기" 보기를 JSON으로 내보냅니다: node blocks.js 씨앗개수 저장할곳 [all: BAD를 무시하고 모두]
const fs=require('fs'),vm=require('vm'),R=__dirname+'/../',n=+process.argv[2],F=['lessons','more','missions','more-missions','adv','pro','work','deep','gen','code-gen','blocks'];
const o=vm.runInNewContext(F.map(f=>fs.readFileSync(R+f+'.js','utf8')).join('\n')+`;const G=CGEN.names().flatMap(k=>{const o=[];for(let s=1;s<300&&o.length<${n};s++){const m=CGEN.make('k:'+k+':'+s*7919);if(m)o.push(m)}return o});
[...MS,...G].map(m=>({k:BLK.key(m),a:m.a,T:m.T,need:m.need,ask:BLK.ask(m).map(i=>[i,BLK[${process.argv[4]==='all'}?'all':'ok'](m,i)])}))`,{console});
fs.writeFileSync(process.argv[3],JSON.stringify(o));
