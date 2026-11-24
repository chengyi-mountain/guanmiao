// R69b：只认「执行声明」——今从／径改／据改／据补／已改／改为／正之／订正＋引号目标，直接回检正文是否落地
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const CLAIM=/(?:今从[^「」]{0,12}|径改[^「」]{0,8}|径作[^「」]{0,8}|据改[^「」]{0,8}|据补[^「」]{0,8}|据正[^「」]{0,8}|已改为?|改为|改作|正之[^「」]{0,6}|订正为?|已正)(?:[^「」]{0,6})「([^「」]{1,6})」/g;
const NEG=/未改|未从|不改|不入径改|存疑不径改|仍作|仍其旧|存底本|存原文|照录|不敢|未敢|姑存|未覆/;
const res=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  const ct=(c.paras||[]).map(p=>String(p.t||'')).join('');
  for(const p of (c.paras||[])){
   const t=String(p.t||'');
   for(const n of (p.v||[])){
    const s=String(n); if(NEG.test(s))continue;
    let m;CLAIM.lastIndex=0;
    while((m=CLAIM.exec(s))){
      const tgt=m[1];
      if(t.includes(tgt))continue;
      if(ct.includes(tgt))continue; if(/[□□●\s]/.test(tgt)||tgt.length>3)continue;  // 落在本篇别段，另案
      res.push({book:b.title||id,chap:c.title,lvl:(/^［(按|校)·([甲乙丙])］/.exec(s)||[])[2]||'—',tgt,note:s.slice(0,200)});
    }
   }}}}
console.log('命中',res.length);
fs.writeFileSync('_xz_scan6.json',JSON.stringify(res,null,1));
for(const r of res)console.log('\n-',r.book,'·',r.chap,'｜',r.lvl,'｜应见「'+r.tgt+'」未见\n  ',r.note);

