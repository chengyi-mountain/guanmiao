const fs=require('fs');
const src=fs.readFileSync('data/neijing.js','utf8');
const ctx={window:{}}; new Function('window',src)(ctx.window);
const B=ctx.window.__BOOKS.neijing;
let n=0;
B.chapters.forEach(c=>c.paras.forEach((p,i)=>(p.v||[]).forEach(s=>{
  if(/［(按|校)·丙］/.test(s)){ n++; console.log(c.title.slice(0,6),'段'+(i+1),s.replace(/\n/g,' ').slice(0,90)); }
})));
console.log('丙合计',n);
