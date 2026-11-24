// R76：建「两说相持、正文存缺」台账——正文含□，且同段校记出现两说并存/未敢径补/存疑类措辞
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/) [1])-(+b.match(/-(\d+)\.js$/) [1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const A=/两说|二说|并存|未敢径补|未敢补|存疑|疑作|疑为|一说|或作|或谓|待定本|待重出叶|待访|无善本/;
let n=0, rows=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  (c.paras||[]).forEach((p,i)=>{
   if(!/□/.test(String(p.t||'')))return;
   const v=(p.v||[]).map(String);
   const hits=v.filter(s=>A.test(s));
   if(!hits.length)return;
   n++;
   rows.push({id,book:b.title||id,chap:c.title,seg:i,t:String(p.t||''),hits});
  });
 }}
for(const r of rows){
  console.log('\n----- '+r.id+' · '+r.chap+' 段'+r.seg);
  console.log('  正文：'+r.t.slice(0,120).replace(/□/g,'【□】'));
  r.hits.forEach(s=>console.log('  · '+s.slice(0,180)));
}
console.log('\n合计「正文存缺＋两说措辞」段：'+n);
