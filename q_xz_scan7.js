// R70：反向复核——校记声称「未改／存底本／照录」，但正文里的旧形已不见（可能是后批改字后校记未同步）
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const NEG=/未改|不改|仍作|仍其旧|存底本|从底本|存原文|照录|存校|不臆补|未敢|姑存|存字|今从底本/;
const OLD=/(?:底本|底书|原作|旧本|顾本)([^「」]{0,10})「([^「」]{1,4})」/g;
const res=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  const ct=(c.paras||[]).map(p=>String(p.t||'')).join('');
  for(const p of (c.paras||[])){
   const t=String(p.t||'');
   for(const n of (p.v||[])){
    const s=String(n); if(!NEG.test(s))continue;
    let m;OLD.lastIndex=0;
    while((m=OLD.exec(s))){
      const o=m[2];
      if(/[□●\s]/.test(o))continue;
      if(t.includes(o))continue;
      if(ct.includes(o))continue;
      res.push({book:b.title||id,chap:c.title,lvl:(/^［(按|校)·([甲乙丙])］/.exec(s)||[])[2]||'—',o,note:s.slice(0,200)});
    }
   }}}}
console.log('命中',res.length);
fs.writeFileSync('_xz_scan7.json',JSON.stringify(res,null,1));
for(const r of res)console.log('\n-',r.book,'·',r.chap,'｜',r.lvl,'｜声称存底本「'+r.o+'」，正文/全篇已无\n  ',r.note);
