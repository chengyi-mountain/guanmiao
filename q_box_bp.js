// R90：抱朴子正文含 □ 段清单（段号／正文字数／校记条数）
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f)&&/^baopuzi/.test(f));
const order=f=>f==='baopuzi.js'?0:+(f.match(/-(\d+)\.js$/)||[,'0'])[1];
const files=all.sort((a,b)=>order(a)-order(b));
const W={};
for(const f of files){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){console.log('ERR',f,e.message);}}
let n=0;
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  (c.paras||[]).forEach((p,i)=>{
   const t=String(p.t||'');
   if(t.includes('□')){n++;console.log(id+'|'+c.title+'|段'+i+'|字'+t.length+'|v'+(p.v||[]).length+'|'+t.slice(Math.max(0,t.indexOf('□')-14),t.indexOf('□')+14));}
  });
 }}
console.log('TOTAL',n);
