// 第二轮：对 33 条机器命中做章级复核——旧形/新形在全篇正文各出现几次
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const STRONG=/径改|径作|已改|据正|订正|正之|改作|改为|据改|从义改|已正/;
const NOTDONE=/未改|不改|仍作|仍其旧|存底本|从底本|不敢|未敢|未从|仍存|存疑不改/;
const Q=/「([^「」]{1,3})」/g;
const count=(s,sub)=>{let n=0,i=0;while((i=s.indexOf(sub,i))>=0){n++;i+=sub.length;}return n;};
const rows=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  const full=(c.paras||[]).map(p=>String(p.t||'')).join('\u0001');
  for(const p of (c.paras||[])){
   const t=String(p.t||'');
   for(const n of (p.v||[])){
    const s=String(n);
    if(!STRONG.test(s)||NOTDONE.test(s))continue;
    const qs=[];let m;Q.lastIndex=0;
    while((m=Q.exec(s)))qs.push(m[1]);
    if(qs.length<2)continue;
    const o=qs[0],nn=qs[qs.length-1];
    if(o===nn||!t.includes(o)||t.includes(nn))continue;
    const co=count(full,o),cn=count(full,nn);
    rows.push({book:b.title||id,chap:c.title,para:t.slice(0,30),o,nn,co,cn,note:s.slice(0,200)});
   }}}
 }
fs.writeFileSync('_xz_scan3.json',JSON.stringify(rows,null,1));
console.log('rows',rows.length);
for(const r of rows)console.log(`\n【${r.cn?'章内有新形':'章内无新形'}】${r.book} · ${r.chap} ｜旧「${r.o}」${r.co}次 新「${r.nn}」${r.cn}次\n  正文：${r.para}\n  校记：${r.note}`);
