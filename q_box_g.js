// R74：今译含「□」逐段清单——给出正文、今译上下文、正文是否同处亦缺
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
let n=0;
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  (c.paras||[]).forEach((p,i)=>{
   const g=String(p.g||''), t=String(p.t||'');
   if(!g.includes('□'))return;
   n++;
   console.log('\n### '+n+'  '+id+' · '+c.title+' 段'+i);
   console.log('  正文：'+t.slice(0,600));
   let k=-1;
   while((k=g.indexOf('□',k+1))>=0){
     console.log('  今译□@'+k+'：…'+g.slice(Math.max(0,k-25),k+26)+'…');
   }
   console.log('  正文含□：'+(t.includes('□')?'是':'否'));
  });
 }}
console.log('\n合计今译含□段：'+n);
