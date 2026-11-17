const fs=require('fs');
const src=fs.readFileSync('data/neijing.js','utf8');
const ctx={window:{}}; new Function('window',src)(ctx.window);
const B=ctx.window.__BOOKS.neijing;
let n=0;
B.chapters.forEach(c=>c.paras.forEach((p,i)=>(p.v||[]).forEach(s=>{
  if(/丙］/.test(s.slice(0,8))){ n++; console.log(c.title.slice(0,6)+'|'+(i+1)+'|'+s.slice(0,70).replace(/\n/g,' ')); }
})));
console.log('丙合计',n);
