const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const KW=['义理','文义','文气','于义','於義','文意','语意','语义'];
const EVID=['本作','他本','校本','丛刊','御览','引作','宋本','道藏本','四库','王明','孙校','慎校','宝颜堂','崇文本','郝','杨明照','影印','旧本','古本','别本','一本','诸本','俗本','元本','明本'];
const Q=s=>{const m=[];const re=/「([^」]{1,30})」/g;let x;while((x=re.exec(s)))m.push(x[1]);return m;};
const BODY={};
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){let t='';for(const p of c.paras||[]) if(p.t) t+=p.t+'\n';for(const q of c.couples||[]) if(q.t) t+=q.t+'\n';BODY[(b.title||id)+'·'+c.title]=t;}}
const out=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  const notes=[];
  for(const p of c.paras||[]) if(p.v) for(const n of p.v) notes.push(String(n));
  for(const q of c.couples||[]) if(q.v) for(const n of q.v) notes.push(String(n));
  for(const s of notes){
   if(!KW.some(k=>s.includes(k)))continue;
   if(EVID.some(k=>s.includes(k)))continue;
   const pre=s.replace(/^［[^］]*］/,'');
   if(!/讹析|残字|残形|拆写|形近|讹作|当作/.test(pre))continue;
   const g=(/^［(?:按|校)·([甲乙丙])］/.exec(s)||[null,'—'])[1];
   let type;
   if(/大夏|群橑/.test(pre)&&/当作/.test(pre)) type='B';
   else if(/订正|改作|径作|径改/.test(pre)) type='A';
   else if(/补|阙/.test(pre)) type='C';
   else type='B';
   const B=BODY[(b.title||id)+'·'+c.title]||'';
   // 取「当作/订正为」之后引文
   let newf=null;
   const m=/(?:当作|订正为?|改作|径作|径改|补作|正之|正作)[^。]{0,14}「([^」]{1,30})」/.exec(pre);
   if(m)newf=m[1].replace(/（.*?）/g,'');
   out.push({book:b.title||id,chap:c.title,g,type,newf,在:newf?B.includes(newf):null,pre});
  }}}
const sus=out.filter(r=>r.type==='B'&&r.在===true);
console.log('B类含讹析/形近且有新形者共 '+out.filter(r=>r.type==='B').length+' 条，其中新形已在正文 '+sus.length+' 条：');
sus.forEach(r=>console.log('·'+r.book+'·'+r.chap+' |级'+r.g+' |新「'+r.newf+'」在\n    '+r.pre.slice(0,120)));
