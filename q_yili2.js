const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const KW=['义理','文义','文气','于义','於義','文意','语意','语义'];
const EVID=['本作','他本','校本','丛刊','御览','引作','宋本','道藏本','四库','王明','孙校','慎校','宝颜堂','崇文本','郝','杨明照','影印','旧本','古本','别本','一本','诸本','俗本','元本','明本'];
const hits=[];let total=0,noyili=0;
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]) for(const p of c.paras||[]){
  if(typeof p==='string')continue;
  for(const n of p.v||[]){total++;
   const s=String(n);
   if(!KW.some(k=>s.includes(k)))continue;
   noyili++;
   if(EVID.some(k=>s.includes(k)))continue;
   hits.push({book:b.title||id,chap:c.title,note:s});
  }}}
console.log('校记='+total+' 含义理词='+noyili+' 纯理校候选='+hits.length);
const byBook={};hits.forEach(h=>byBook[h.book]=(byBook[h.book]||0)+1);
console.log(JSON.stringify(byBook,null,0));
fs.writeFileSync('_yili2.txt',hits.map(h=>h.book+'｜'+h.chap+'｜'+h.note).join('\n'),'utf8');
hits.slice(0,10).forEach(h=>console.log('- '+h.book+'｜'+h.chap+'｜'+h.note.slice(0,120)));
