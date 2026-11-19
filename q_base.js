// 抽取 31 部书的底本与参校本说明，供凡例「底本一览」使用
const fs = require('fs');
const path = 'data';
const files = fs.readdirSync(path).filter(f => f.endsWith('.js') && !/^hujian/.test(f));
global.window = {};
const main = files.filter(f => !/-\d+\.js$/.test(f));
const parts = files.filter(f => /-\d+\.js$/.test(f));
for (const f of main.concat(parts)) {
  const src = fs.readFileSync(path + '/' + f, 'utf8');
  try { eval(src); } catch (e) { console.error('!! ' + f + ' ' + e.message); }
}
const B = global.window.__BOOKS || {};
const order = Object.keys(B);
console.log('共 ' + order.length + ' 部');
for (const k of order) {
  const b = B[k];
  const ch = b.chapters || [];
  let paras = 0, notes = 0;
  for (const c of ch) {
    paras += (c.paras || []).length;
    for (const p of (c.paras || [])) {
      if (p.v) notes += String(p.v).split(/\[(?:校|按)/).length - 1;
    }
    if (c.couples) for (const q of c.couples) if (q.v) notes += String(q.v).split(/\[(?:校|按)/).length - 1;
  }
  console.log('\n======= ' + k + ' | ' + b.title + ' | 篇 ' + ch.length + ' 段 ' + paras + ' 标记校 ' + notes);
  console.log('BASE: ' + String(b.base || '').replace(/\s+/g, ''));
  if (b.refs) b.refs.forEach((r, i) => console.log('REF' + (i + 1) + ': ' + r));
}
