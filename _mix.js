const fs=require('fs'),path=require('path');
const dir='data';const skip=/\.bak_|\.tmp$|\.bak$/;
let files=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!skip.test(f));
const W={};
for(const f of files){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){console.log('loadfail '+f);}}
const ED=/(四部丛刊|铁琴铜剑楼|涵芬楼|影宋|宋本|元本|明本|嘉靖本|顾从德|道藏本|正统道藏|四库本|文渊阁|中华书局本|王弼本|河上公本|傅奕本|范应元本|帛书|郭店|楚简|北大汉简|通行本|今本|旧本|古本|别本|一本|他本|诸本|俗本|馆本|遂州本|景龙|龙兴碑|敦煌本|P?\.?\d{4})/;
const rows=[];
for(const id of Object.keys(W.__BOOKS).sort()){
 const b=W.__BOOKS[id];
 for(const c of (b.chapters||[])){
  const arrs=[];for(const p of (c.paras||[]))if(p.v)arrs.push(p.v);for(const cp of (c.couples||[]))if(cp.v)arrs.push(cp.v);
  for(const arr of arrs)for(const n of arr){
   const hits=(n.match(new RegExp(ED.source,'g'))||[]);
   const uniq=[...new Set(hits)];
   // 两本以上并引且用「、」连
   if(uniq.length>=2 && /、/.test(n) && /作|读|为/.test(n)){
     rows.push({id,book:b.title,chap:c.title,n,uniq:uniq.length});
   }
  }
 }
}
console.log('候选 '+rows.length);
const byBook={};rows.forEach(r=>byBook[r.book]=(byBook[r.book]||0)+1);
console.log(JSON.stringify(byBook,null,0));
rows.slice(0,40).forEach(r=>console.log(`--- ${r.book}·${r.chap}\n${r.n}`));
