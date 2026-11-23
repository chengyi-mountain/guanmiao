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
 for(const c of b.chapters||[]){for(const arr of [].concat((c.paras||[]).map(p=>p.v||[]),(c.couples||[]).map(q=>q.v||[]))) for(const n of arr){
   const s=String(n);
   if(!KW.some(k=>s.includes(k)))continue;
   if(EVID.some(k=>s.includes(k)))continue;
   const g=(/^［(按|校)·([甲乙丙])］/.exec(s)||[])[2]||'—';
   items.push({book:b.title||id,chap:c.title,g,note:s,rule:cur(s),B:bodyOf(c)});
  }}}
const quotes=s=>{const m=[];const re=/[「『]([^」』]{1,24})[」』]/g;let x;while((x=re.exec(s))!==null)m.push(x[1]);return m;}
const VERB=/据改|据订|据文义改|据文义订|据文义作|据正|径改|改作|当作|当是|当为|疑作|应作|正之|补作|今作|仍原文|不改|不补|存旧|存底本|存疑|仍其旧|不敢臆|不臆补|存原文/;
console.log('=== 兜底 B 60 条逐条：引文在正文存否 + 动词');
items.filter(i=>i.rule==='B#兜底').forEach((i,k)=>{
  const qs=quotes(i.note);
  const st=qs.map(q=>{const c=q.replace(/[□\s（）\?？]/g,'');if(!c)return q+':空';return q+':'+(i.B.includes(c)?'在':'缺');});
  const verbs=(i.note.match(VERB)||[]).join('/');
  console.log('\n#'+(k+1)+' ['+i.book+'·'+i.chap+'|'+i.g+']');
  console.log('  引文 ' + st.join('  '));
  console.log('  动词 ' + verbs);
  console.log('  原  ' + i.note.slice(0,150));
});
