const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const Q=process.argv[2]; const KEY=process.argv[3];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){ if(Q && !(c.title||'').includes(Q)) continue;
  for(const p of (c.paras||[])){
   const t=String(p.t||'');
   if(KEY && !t.includes(KEY)) continue;
   console.log('\n====',b.title||id,'·',c.title);
   const i=t.indexOf(KEY);
   console.log('正文：',(i>40?t.slice(i-60,i+80):t.slice(0,160)));
   for(const n of (p.v||[])) console.log('  校记：',String(n).slice(0,220));
  }}}
