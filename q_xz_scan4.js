// 第三轮：逐条打印命中段全文（含首尾），供人工判「改字是否真落正文」
const rows=JSON.parse(require('fs').readFileSync('_xz_scan3.json','utf8'));
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const find=(bk,cp,o)=>{
 for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];if((b.title||id)!==bk)continue;
  for(const c of b.chapters||[]){if(c.title!==cp)continue;
   for(const p of (c.paras||[])){const t=String(p.t||'');if(t.includes(o))return t;}
  }}
 return '';
};
rows.forEach((r,i)=>{
 const t=find(r.book,r.chap,r.o);
 const k=t.indexOf(r.o);
 const a=Math.max(0,k-40),b2=Math.min(t.length,k+r.o.length+40);
 console.log(`\n#${i+1} ${r.book}·${r.chap} 旧「${r.o}」新「${r.nn}」`);
 console.log('   …'+t.slice(a,b2)+'…');
});
