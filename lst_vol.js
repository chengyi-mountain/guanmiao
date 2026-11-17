// 列出素问各篇章 meta 里的卷号：node lst_vol.js
const fs = require('fs'), path = require('path');
const W = {};
new Function('window', fs.readFileSync(path.join(__dirname, 'data', 'neijing.js'), 'utf8'))(W);
const b = W.__BOOKS.neijing;
for (const c of b.chapters) {
  const m = (c.meta || '').match(/素问([一二三四五六七八九十百]+)/);
  console.log(c.id.slice(-2) + '  卷' + (m ? m[1] : '-') + '  ' + c.title);
}
