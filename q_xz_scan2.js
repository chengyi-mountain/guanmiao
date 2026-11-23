// 全库「已改字校记 ↔ 本段正文」复核：只取短引（1–3 字）成对，专挑「说改了，旧形却还在正文」者
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const STRONG=/径改|径作|已改|据正|订正|正之|改作|改为|据改|从义改|已正/;
const NOTDONE=/未改|不改|仍作|仍其旧|存底本|从底本|不敢|未敢|未从|仍存|存疑不改/;
const Q=/「([^「」]{1,3})」/g;
const res=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  for(const p of (c.paras||[])){
   const t=String(p.t||'');
   for(const n of (p.v||[])){
    const s=String(n);
    if(!STRONG.test(s)||NOTDONE.test(s))continue;
    const qs=[];let m;Q.lastIndex=0;
    while((m=Q.exec(s)))qs.push(m[1]);
    if(qs.length<2)continue;
    const o=qs[0],nn=qs[qs.length-1];
    if(o===nn)continue;
    if(!t.includes(o))continue;   // 旧形不在正文＝已改或所论不在本段，跳过
    if(t.includes(nn))continue;    // 新旧皆在，另案
    res.push({book:b.title||id,chap:c.title,lvl:(/^［(按|校)·([甲乙丙])］/.exec(s)||[])[2]||'—',o,nn,note:s.slice(0,180)});
   }}}
 }
console.log('命中',res.length);
fs.writeFileSync('_xz_scan2.json',JSON.stringify(res,null,1));
for(const r of res)console.log('\n-',r.book,'·',r.chap,'｜',r.lvl,'｜旧「'+r.o+'」新「'+r.nn+'」\n  ',r.note);
