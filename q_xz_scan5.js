// R69：按「底本／原作／误作」定位旧形、「应作／当作／改作／正之」定位新形，纠正 R68 以「首引＝旧形」的度向错误
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const STRONG=/径改|径作|据正|订正|正之|改作|改为|据改|从义改|已正|应作|当作|当是|当为|宜作|讹作|误作/;
const NOTDONE=/未改|不改|不入径改|存疑不径改|仍作|仍其旧|存底本|从底本|从之|今从|存原文|照录|存校|不臆改|不臆补|不敢|未敢|未从|仍存|存疑|姑存|未覆|存字/;
const OLDCTX=/(?:底本|底书|原作|旧本|各本|坊本|俗本|一本|通行本|误作|讹作|讹为|误为|形误|误书)([^「」]{0,8})$/;
const NEWCTX=/(?:应作|当作|当是|当为|宜作|应改为|改作|改为|正之|订正为|据改正|径改|径作|已正|当从)([^「」]{0,6})$/;
const TOK=/「([^「」]{1,4})」/g;
const res=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){const ctitle=c.title||'';
  for(const p of (c.paras||[])){
   const t=String(p.t||'');
   for(const n of (p.v||[])){
    const s=String(n);
    if(!STRONG.test(s)||NOTDONE.test(s))continue;
    let m,ols=[],nws=[];TOK.lastIndex=0;
    while((m=TOK.exec(s))){
      const pre=s.slice(Math.max(0,m.index-12),m.index);
      if(OLDCTX.test(pre))ols.push(m[1]);
      if(NEWCTX.test(pre))nws.push(m[1]);
    }
    if(!ols.length||!nws.length)continue;
    const o=ols[0],nn=nws.find(x=>x!==o);
    if(!nn||o===nn)continue;
    if(!t.includes(o))continue;
    if(t.includes(nn))continue;
    res.push({book:b.title||id,chap:ctitle,lvl:(/^［(按|校)·([甲乙丙])］/.exec(s)||[])[2]||'—',o,nn,note:s.slice(0,200)});
   }}}}
console.log('命中',res.length);
fs.writeFileSync('_xz_scan5.json',JSON.stringify(res,null,1));
for(const r of res)console.log('\n-',r.book,'·',r.chap,'｜',r.lvl,'｜旧「'+r.o+'」→新「'+r.nn+'」\n  ',r.note);
