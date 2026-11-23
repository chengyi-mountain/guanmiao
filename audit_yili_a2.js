const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const KW=['义理','文义','文气','于义','於義','文意','语意','语义'];
const EVID=['本作','他本','校本','丛刊','御览','引作','宋本','道藏本','四库','王明','孙校','慎校','宝颜堂','崇文本','郝','杨明照','影印','旧本','古本','别本','一本','诸本','俗本','元本','明本'];
const Q=s=>{const m=[];const re=/「([^」]{1,30})」/g;let x;while((x=re.exec(s)))m.push(x[1]);return m;};
const rows=[]; const BODY={};
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  let body='';
  for(const p of c.paras||[]) if(p.t) body+=p.t+'\n';
  for(const q of c.couples||[]) if(q.t) body+=q.t+'\n';
  BODY[(b.title||id)+'·'+c.title]=body;
  const notes=[];
  for(const p of c.paras||[]) if(p.v) for(const n of (Array.isArray(p.v)?p.v:[p.v])) notes.push(String(n));
  for(const q of c.couples||[]) if(q.v) for(const n of (Array.isArray(q.v)?q.v:[q.v])) notes.push(String(n));
  for(const s of notes){
   if(!KW.some(k=>s.includes(k)))continue;
   if(EVID.some(k=>s.includes(k)))continue;
   const g=(/^［(?:按|校)·([甲乙丙])］/.exec(s)||[null,'—'])[1];
   const pre=s.replace(/^［[^］]*］/,'');
   let type;
   if(/大夏|群橑/.test(pre)&&/当作/.test(pre)) type='B';
   else if(/订正|改作|径作|径改/.test(pre)) type='A';
   else if(/补|阙/.test(pre)) type='C';
   else type='B';
   rows.push({book:b.title||id,chap:c.title,g,type,pre,full:s});
  }}}
fs.writeFileSync('_yili_rows.json',JSON.stringify(rows,null,1),'utf8');
const cnt={A:0,B:0,C:0}; rows.forEach(r=>cnt[r.type]++);
console.log('总数',rows.length,JSON.stringify(cnt));
rows.filter(r=>r.type==='A').forEach((r,i)=>{
 const B=BODY[r.book+'·'+r.chap]||'';
 const qs=Q(r.pre);
 console.log('\n['+(i+1)+'] '+r.book+'·'+r.chap+' |级'+r.g);
 console.log('   '+r.pre.slice(0,170));
 console.log('   引文: '+qs.map(q=>'「'+q+'」'+(B.includes(q)?'✔在':'✘缺')).join(' '));
});
