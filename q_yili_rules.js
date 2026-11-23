const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const KW=['义理','文义','文气','于义','於義','文意','语意','语义'];
const EVID=['本作','他本','校本','丛刊','御览','引作','宋本','道藏本','四库','王明','孙校','慎校','宝颜堂','崇文本','郝','杨明照','影印','旧本','古本','别本','一本','诸本','俗本','元本','明本'];

function bodyOf(c){let s='';for(const p of c.paras||[])if(p.t)s+=p.t+'\n';for(const q of c.couples||[])if(q.t)s+=q.t+'\n';return s;}
// 当前规则（照抄 q_yili3.js 顺序）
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

console.log('=== 一、规则命中分布（现行 q_yili3.js 顺序）');
const d={};items.forEach(i=>d[i.rule]=(d[i.rule]||0)+1);console.log(JSON.stringify(d,null,1));

console.log('\n=== 二、疑似规则顺序错误：「含『不补』却因『补』先命中落 C」');
let bad=0;
items.forEach(i=>{if(i.rule.startsWith('C')&&/不补|未补|阙疑|不臆补/.test(i.note)){bad++;console.log(' ['+i.book+'·'+i.chap+'] '+i.note.slice(0,90));}});
console.log('  合 '+bad+' 条');

console.log('\n=== 三、全部 C 类逐条：所拟补字在正文存否');
const quoted=s=>{const m=[];const re=/「([^」]{1,18})」/g;let x;while((x=re.exec(s))!==null)m.push(x[1]);return m;};
items.filter(i=>i.rule.startsWith('C')).forEach(i=>{
  const qs=quoted(i.note);
  const rep=qs.map(q=>{
    const clean=q.replace(/[□\s]/g,'');
    if(!clean)return q+':空';
    return q+':'+(i.B.includes(clean)?'在':'缺');
  }).join('  ');
  console.log(' ['+i.book+'·'+i.chap+'] '+rep);
  console.log('    原：'+i.note.slice(0,140));
});

console.log('\n=== 四、假设修正规则顺序（不补／不改先判，再加「当作…」入 A）后的模拟分布');
function fix(s){
  if(/不补|未补|阙疑|不臆补|存底本|仍待考/.test(s))return 'B#先判不改';
  if(/大夏|群橑/.test(s)&&/当作/.test(s))return 'B#例外';
  if(/订正|改作|径作|径改/.test(s))return 'A#径改';
  if(/当作|当是|当为|疑作/.test(s))return 'A#当作(拟)';
  if(/补|阙/.test(s))return 'C#补阙';
  return 'B#兜底';
}
const d2={};items.forEach(i=>{const r=fix(i.note);d2[r]=(d2[r]||0)+1;});
console.log(JSON.stringify(d2,null,1));
console.log('\n=== 五、模拟中新进 A 的条（当作类，正文应已改）');
items.filter(i=>fix(i.note).startsWith('A#当作')).forEach(i=>{
  console.log(' ['+i.book+'·'+i.chap+'] '+i.note.slice(0,110));});
