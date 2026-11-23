const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const KW=['义理','文义','文气','于义','於義','文意','语意','语义'];
const EVID=['本作','他本','校本','丛刊','御览','引作','宋本','道藏本','四库','王明','孙校','慎校','宝颜堂','崇文本','郝','杨明照','影印','旧本','古本','别本','一本','诸本','俗本','元本','明本'];
const Q=s=>{const m=[];const re=/「([^」]{1,24})」/g;let x;while((x=re.exec(s)))m.push(x[1]);return m;};
const rows=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  const body=[], notes=[];
  for(const p of c.paras||[]) if(p.v) for(const n of p.v){ (/^［(按|校|补)·/.test(String(n))?notes:body).push(String(n)); }
  for(const q of c.couples||[]) if(q.v) for(const n of q.v){ (/^［(按|校|补)·/.test(String(n))?notes:body).push(String(n)); }
  const B=body.join('\n');
  for(const s of notes){
   if(!KW.some(k=>s.includes(k)))continue;
   if(EVID.some(k=>s.includes(k)))continue;
   const g=(/^［(按|校)·([甲乙丙])］/.exec(s)||[])[2]||'—';
   let type;
   if(/大夏|群橑/.test(s)&&/当作/.test(s)) type='B';
   else if(/订正|改作|径作|径改/.test(s)) type='A';
   else if(/补|阙/.test(s)) type='C';
   else type='B';
   const qs=Q(s);
   let hitY=null,hitX=null;
   // 改后字：最后一个「…」且不含「底本」
   const after=qs.slice(); 
   let cambi=null;
   if(type==='A'){
     // 找 「X」…当作/讹作/改作/径改…「Y」
     const m=/(「[^」]{1,24}」)[^。]{0,20}(当作|讹作|改作|径改|订正)[^。]{0,12}(「[^」]{1,24}」)/.exec(s);
     if(m){cambi=m[3].replace(/[「」]/g,'');}
     if(!cambi&&qs.length){cambi=qs[qs.length-1];}
   }
   const has=new Set();
   if(cambi){const t=cambi.replace(/[（）()【】　 ]/g,''); if(t.length>=1&&B.includes(t))hitY=true; else hitY=false;}
   rows.push({book:b.title||id,chap:c.title,g,type,note:s,bodyHit:hitY,quotes:qs.slice(0,4)});
  }}}
fs.writeFileSync('_yili_audit.json',JSON.stringify(rows,null,1),'utf8');
const cnt={A:0,B:0,C:0}; rows.forEach(r=>cnt[r.type]++);
console.log('总数',rows.length,JSON.stringify(cnt));
// 体例冲突
const conf=[];
rows.forEach(r=>{
 if(r.type==='A'&&/不改|未改|存疑|存底本|两存|待考|仍作/.test(r.note))conf.push('A带不改语|'+r.book+'·'+r.chap+'|'+r.note.slice(0,90));
 if(r.type==='B'&&/径改|已改|径作|改作/.test(r.note)&&!/疑|当作|一说/.test(r.note))conf.push('B带改字语|'+r.book+'·'+r.chap+'|'+r.note.slice(0,90));
 if(r.type==='C'&&!/补|阙|□/.test(r.note))conf.push('C无补阙语|'+r.book+'·'+r.chap);
});
console.log('###冲突'+conf.length); conf.forEach(x=>console.log(x));
// A 类正文未命中改后字
console.log('###A未命中');
rows.filter(r=>r.type==='A'&&r.bodyHit===false).forEach(r=>console.log(r.book+'·'+r.chap+'|'+r.note.slice(0,110)));
