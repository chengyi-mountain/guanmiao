const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const KW=['义理','文义','文气','于义','於義','文意','语意','语义'];
const EVID=['本作','他本','校本','丛刊','御览','引作','宋本','道藏本','四库','王明','孙校','慎校','宝颜堂','崇文本','郝','杨明照','影印','旧本','古本','别本','一本','诸本','俗本','元本','明本'];
function bodyOf(c){let s='';for(const p of c.paras||[])if(p.t)s+=p.t+'\n';for(const q of c.couples||[])if(q.t)s+=q.t+'\n';return s;}
function cur(s){
  if(/大夏|群橑/.test(s)&&/当作/.test(s))return 'B#例外';
  if(/订正|改作|径作|径改/.test(s))return 'A#径改';
  if(/补|阙/.test(s))return 'C#补阙';
  if(/不补|不改|存疑|存底本|两存|仍待考|出校/.test(s))return 'B#存疑';
  return 'B#兜底';
}
const items=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  for(const arr of [].concat((c.paras||[]).map(p=>p.v||[]),(c.couples||[]).map(q=>q.v||[]))) for(const n of arr){
   const s=String(n);
   if(!KW.some(k=>s.includes(k)))continue;
   if(EVID.some(k=>s.includes(k)))continue;
   const g=(/^［(按|校)·([甲乙丙])］/.exec(s)||[])[2]||'—';
   items.push({book:b.title||id,chap:c.title,g,note:s,rule:cur(s),B:bodyOf(c)});
  }}}

// 抓「底本「X」…当作/当是/当为/疑作「Y」」或「「X」…当作「Y」」
function pair(s){
  const pats=[
    /底本[「『]([^」』]{1,20})[」』][\s\S]{0,160}?(?:当作|当是|当为|疑作|应作|正作)[「『]([^」』]{1,20})[」』]/,
    /[「『]([^」』]{1,20})[」』][\s\S]{0,120}?(?:当作|当是|当为|疑作|应作|正作)[「『]([^」』]{1,20})[」』]/
  ];
  for(const p of pats){const m=p.exec(s);if(m)return [m[1],m[2]];}
  return null;
}
const rows=[];
items.filter(i=>i.rule.startsWith('B')).forEach(i=>{
  const pr=pair(i.note);
  if(!pr){rows.push({i,judge:'无成对引文',old:'—',neo:'—',o:'—',n:'—'});return;}
  const [oldS,neo]=pr;
  const oldClean=oldS.replace(/[□\s（）]/g,''), neoClean=neo.replace(/[□\s（）]/g,'');
  const o=oldClean?(i.B.includes(oldClean)?'在':'缺'):'空';
  const n=neoClean?(i.B.includes(neoClean)?'在':'缺'):'空';
  let judge;
  if(o==='在')judge='B正确（旧形仍在，未改）';
  else if(o==='缺'&&n==='在')judge='**疑应A**（旧形缺、新形在）';
  else if(n==='缺')judge='**新形亦缺**（按语所拟未落正文）';
  else judge='待人工';
  rows.push({i,judge,old:oldS,neo,o,n});
});

const d={};rows.forEach(r=>d[r.judge]=(d[r.judge]||0)+1);
console.log('=== B 类共 '+rows.length+' 条判定分布');console.log(JSON.stringify(d,null,1));

console.log('\n=== 疑应A（旧形缺、新形在）：请逐条再定');
rows.filter(r=>r.judge.startsWith('**疑应A')).forEach(r=>{
  console.log(' ['+r.i.book+'·'+r.i.chap+'|'+r.i.g+'] 底本「'+r.old+'」→「'+r.neo+'」');
  console.log('    '+r.i.note.slice(0,130));});

console.log('\n=== 新形亦缺（按语拟改而未落）');
rows.filter(r=>r.judge.startsWith('**新形亦缺')).forEach(r=>{
  console.log(' ['+r.i.book+'·'+r.i.chap+'|'+r.i.g+'] 底本「'+r.old+'」→「'+r.neo+'」');
  console.log('    '+r.i.note.slice(0,130));});

console.log('\n=== 无成对引文（需人工过）'+rows.filter(r=>r.judge==='无成对引文').length+' 条');
rows.filter(r=>r.judge==='无成对引文').forEach(r=>{
  console.log(' ['+r.i.book+'·'+r.i.chap+'|'+r.i.g+'] '+r.i.note.slice(0,120));});
