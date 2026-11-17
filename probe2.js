const fs=require('fs');
const src=fs.readFileSync('data/neijing.js','utf8');
const ctx={window:{}}; new Function('window',src)(ctx.window);
const B=ctx.window.__BOOKS.neijing;
for(const k of ['气府论','调经论']){
  const c=B.chapters.find(x=>x.title.startsWith(k));
  const s=JSON.stringify(c.paras);
  console.log(k,'三百八十一',s.includes('三百八十一'),'前字误作',s.includes('『前』字误作『筋』字'),'旧按所引',s.includes('旧按所引'));
}
