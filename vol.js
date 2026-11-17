const fs=require('fs');
const src=fs.readFileSync('data/neijing.js','utf8');
const ctx={window:{}}; new Function('window',src)(ctx.window);
const B=ctx.window.__BOOKS.neijing;
B.chapters.forEach((c,ci)=>c.paras.forEach((p,i)=>(p.v||[]).forEach(s=>{
  const re=/为卷[一二三四五六七八九十廿]{0,4}[十]?[一二三四五六七八九十]?[之第]?[一二三四五六七八九十]?(?:首|末|之一|之二|之三|之四|之五|之六|之首篇|末篇)?/g;
  const m=s.match(re);
  if(m) console.log((ci+1)+'|'+c.title.slice(0,8)+'|段'+(i+1)+'|'+m.join('、')+'|'+s.slice(0,48).replace(/\n/g,' '));
})));
