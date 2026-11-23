// 列出 33 条「按·甲」无旧本名的全文：node q_an_jia_list.js
// 判据与 audit_an_jia.js 同源（同一条内 CITE）；输出 id|篇名|全文
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }
const CITE = /本|校|注|疏|碑|抄|史|说文|释|笺|正义|集解/;
let n = 0;
for (const id of Object.keys(W.__BOOKS).sort()) {
  const b = W.__BOOKS[id];
  for (const c of (b.chapters || [])) {
    const arrs = [];
    for (const p of (c.paras || [])) if (p.v) arrs.push(p.v);
    for (const cp of (c.couples || [])) if (cp.v) arrs.push(cp.v);
    for (const arr of arrs) for (const x of arr) {
      const s = String(x);
      if (!/［按·甲］/.test(s) || CITE.test(s)) continue;
      n++;
      console.log('@@' + n + '|' + id + '|' + (c.title || '') + '|' + s.replace(/[\r\n]+/g, '⏎'));
    }
  }
}
console.log('共 ' + n + ' 条');
