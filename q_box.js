// R73：清点正文／今译中的占位符（□ ● ? 等）及其所在章段
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
let tHit=0,gHit=0;
const rows=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  (c.paras||[]).forEach((p,i)=>{
   const t=String(p.t||''), g=String(p.g||'');
   const tc=(t.match(/□/g)||[]).length, gc=(g.match(/□/g)||[]).length;
   if(tc)tHit++; if(gc)gHit++;
   if(tc||gc)rows.push({id,title:c.title,i,tc,gc,snip:(tc?t:g).replace(/[^\u4e00-\u9fa5□]/g,'').slice(0,40)});
  });
 }}
console.log('含□的段：正文',tHit,'段／今译',gHit,'段');
fs.writeFileSync('_box.json',JSON.stringify(rows,null,1));
for(const r of rows)console.log((r.tc?'T':' ')+(r.gc?'G':' ')+' '+r.id+' · '+r.title+' 段'+r.i+'  「'+r.snip+'」');
