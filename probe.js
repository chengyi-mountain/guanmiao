const fs=require('fs');
const src=fs.readFileSync('data/neijing.js','utf8');
const ctx={window:{}};
const f=new Function('window',src); f(ctx.window);
const B=ctx.window.__BOOKS.neijing;
console.log('章数',B.chapters.length);
for(const k of ['长刺节论','气府论','骨空论','调经论']){
  const c=B.chapters.find(x=>x.title.startsWith(k));
  const s=JSON.stringify(c.paras);
  console.log(k,'段',c.paras.length,
    '卷十四之末篇',s.includes('卷十四之末篇'),
    '卷十六之首',s.includes('卷十六之首'),
    '大数差错',s.includes('大数差错'),
    '筋之动脉',s.includes('筋之动脉'),
    '卷十八之三',s.includes('卷十八之三'),
    '为卷十七之首',s.includes('为卷十七之首'));
}
