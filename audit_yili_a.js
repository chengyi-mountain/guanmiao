const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const KW=['义理','文义','文气','于义','於義','文意','语意','语义'];
const EVID=['本作','他本','校本','丛刊','御览','引作','宋本','道藏本','四库','王明','孙校','慎校','宝颜堂','崇文本','郝','杨明照','影印','旧本','古本','别本','一本','诸本','俗本','元本','明本'];
const Q=s=>{const m=[];const re=/「([^」]{1,24})」/g;let x;while((x=re.exec(s)))m.push(x[1]);return m;};
let total=0, noPrefix=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  const body=[], notes=[];
  const push=(n)=>{const s=String(n); if(s.startsWith('［')) notes.push(s); else body.push(s);};
  for(const p of c.paras||[]) if(p.v) for(const n of p.v) push(n);
  for(const q of c.couples||[]) if(q.v) for(const n of q.v) push(n);
  const B=body.join('\n');
  for(const s of notes){
   if(!KW.some(k=>s.includes(k)))continue;
   if(EVID.some(k=>s.includes(k)))continue;
   total++;
   const g=(/^［(按|校)·([甲乙丙])］/.exec(s)||[null,null,'—'])[2];
   const pref=!!/^［(按|校)·/.exec(s);
   if(!pref) noPrefix.push(b.title+'·'+c.title+'|'+s.slice(0,120));
   const pre=s.replace(/^［[^］]*］/,'');
   const type=/订正|改作|径作|径改/.test(pre)?'A':(/补|阙/.test(pre)?'C':'B');
   if(type==='A'||g==='甲'){
     const qs=Q(pre);
     const marks=qs.map(q=>q+'→'+(B.includes(q)?'在':'缺')).join(' , ');
     console.log(type+'|'+g+'|'+b.title+'·'+c.title+'|'+marks);
     console.log('   '+pre.slice(0,150));
   }
  }}}
console.log('总数',total);
console.log('无前缀',noPrefix.length); noPrefix.forEach(x=>console.log(x));
