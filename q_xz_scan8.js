// R70b：反向复核（精确版）——「『X』…存底本／照录／仍作／从之／今从／不改」，X 应仍在该段正文
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const KEEP=/「([^「」]{1,5})」([^。；！]{0,14}?)(?:存底本|存原文|照录|仍作|从之|今从底本|今从之|不臆改|不臆补|不改|存字)/g;
const res=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  const ct=(c.paras||[]).map(p=>String(p.t||'')).join('');
  for(const p of (c.paras||[])){
   const t=String(p.t||'');
   for(const n of (p.v||[])){
    const s=String(n);
    let m;KEEP.lastIndex=0;
    while((m=KEEP.exec(s))){
      const o=m[1];
      if(/[□●?\s]/.test(o)||o.length>3)continue;
      if(t.includes(o))continue;
      if(ct.includes(o))continue;
      res.push({book:b.title||id,chap:c.title,lvl:(/^［(按|校)·([甲乙丙])］/.exec(s)||[])[2]||'—',o,note:s.slice(0,200)});
    }
   }}}}
console.log('命中',res.length);
fs.writeFileSync('_xz_scan8.json',JSON.stringify(res,null,1));
for(const r of res)console.log('\n-',r.book,'·',r.chap,'｜',r.lvl,'｜「'+r.o+'」称存底本，正文已无\n  ',r.note);
