const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const KW=['义理','文义','文气','于义','於義','文意','语意','语义'];
const EVID=['本作','他本','校本','丛刊','御览','引作','宋本','道藏本','四库','王明','孙校','慎校','宝颜堂','崇文本','郝','杨明照','影印','旧本','古本','别本','一本','诸本','俗本','元本','明本'];
const Q=s=>{const m=[];const re=/「([^」]{1,30})」/g;let x;while((x=re.exec(s)))m.push(x[1]);return m;};
const rows=[];const BODY={};
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  let body='';for(const p of c.paras||[]) if(p.t) body+=p.t+'\n';for(const q of c.couples||[]) if(q.t) body+=q.t+'\n';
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
   const B=BODY[(b.title||id)+'·'+c.title]||'';
   // 抓「旧」…当作/讹作/原作…「新」
   let 旧=null,新=null;
   const m1=/(?:底本|原作|原|实作)[^。]{0,8}「([^」]{1,30})」[^。]{0,26}(?:当作|讹作|原作|误作|径改作?|订正为?|改作)[^。]{0,14}「([^」]{1,30})」/.exec(pre);
   if(m1){旧=m1[1];新=m1[2];}
   const st={旧在:旧?B.includes(旧):null,新在:新?B.includes(新):null};
   rows.push({book:b.title||id,chap:c.title,g,type,pre,旧,新,旧在:st.旧在,新在:st.新在});
  }}}
fs.writeFileSync('_yili_rows.json',JSON.stringify(rows,null,1),'utf8');
const cnt={A:0,B:0,C:0};rows.forEach(r=>cnt[r.type]++);
console.log('总数',rows.length,JSON.stringify(cnt));
console.log('\n=== 疑点一：标 B 但旧形已不存、新形在（正文实际已改→疑应 A）');
rows.filter(r=>r.type==='B'&&r.旧&&r.新&&r.旧在===false&&r.新在===true).forEach(r=>console.log('·'+r.book+'·'+r.chap+' |级'+r.g+' |旧「'+r.旧+'」缺 / 新「'+r.新+'」在\n    '+r.pre.slice(0,120)));
console.log('\n=== 疑点二：标 A 但旧形仍在（疑未真改）');
rows.filter(r=>r.type==='A'&&r.旧&&r.旧在===true).forEach(r=>console.log('·'+r.book+'·'+r.chap+' |旧「'+r.旧+'」仍在\n    '+r.pre.slice(0,120)));
console.log('\n=== 疑点三：标 C 但补后形态在正文未检得');
rows.filter(r=>r.type==='C').forEach(r=>{
 if(!r.新) return;
 console.log('·'+r.book+'·'+r.chap+' |新「'+r.新+'」'+(r.新在?'在':'缺')+'\n    '+r.pre.slice(0,110));
});
console.log('\n=== 疑点四：B 类中旧形与新形并存（两存，合规，仅计数）');
let n=0;rows.filter(r=>r.type==='B'&&r.旧&&r.旧在&&r.新在).forEach(r=>{n++;});
console.log('共 '+n+' 条');
