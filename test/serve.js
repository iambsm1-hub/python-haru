// 공용: 저장소 파일로 앱을 엽니다. over에 넣은 파일은 그 내용으로 바꿔 줍니다
const fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..')+'/',T={html:'text/html',js:'text/javascript',json:'application/json',wasm:'application/wasm',woff2:'font/woff2'};
module.exports=(ctx,o={})=>ctx.route('**/*',r=>{const n=new URL(r.request().url()).pathname.slice(1),t=T[n.split('.').pop()],f=(o.root||ROOT)+n;
 if(o.over?.[n])return r.fulfill({body:o.over[n],contentType:t});n&&fs.existsSync(f)?r.fulfill({body:fs.readFileSync(f),contentType:t}):(/fonts\./.test(r.request().url())||o.miss?.push(n),r.fulfill({status:404,body:''}))});
