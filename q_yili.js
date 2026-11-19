const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|-\d+\.js$/.test(f));
const W={};
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const KW=['义理','文义','文气','于义','於義','理校','语义','语意','词义','文意'];
const hits=[];let total=0;
for(const id of Object.keys(W.__BOOKS)){
 const b=W.__BOOKS[id];
 for(const c of b.chapters||[]) for(const p of c.paras||[]){
   if(typeof p==='string')continue;
   for(const n of p.v||[]){ total++;
     const s=String(n);
     if(KW.some(k=>s.includes(k))) hits.push({book:b.title||id,chap:c.title,note:s});
   }
 }
}
console.log('全库校记='+total+' 命中='+hits.length);
const byBook={};hits.forEach(h=>byBook[h.book]=(byBook[h.book]||0)+1);
console.log(JSON.stringify(byBook,null,0));
fs.writeFileSync(path.join(__dirname,'_yili.txt'),hits.map(h=>h.book+'｜'+h.chap+'｜'+h.note).join('\n'),'utf8');
console.log('--- 前 12 条 ---');
hits.slice(0,12).forEach(h=>console.log(h.book+'｜'+h.chap+'｜'+h.note.slice(0,110)));
