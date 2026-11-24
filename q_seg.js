// R75b：打印指定探针所在段落正文（正文 t）与全部校记
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const probes=process.argv.slice(2);
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  (c.paras||[]).forEach((p,i)=>{
   const t=String(p.t||''), v=(p.v||[]).map(String).join('');
   if(!probes.some(q=>t.includes(q)||v.includes(q)))return;
   console.log('\n### '+id+' · '+c.title+' 段'+i);
   console.log('  正文：'+t);
   (p.v||[]).forEach((s,k)=>console.log('  v'+k+'：'+s));
  });
 }}
