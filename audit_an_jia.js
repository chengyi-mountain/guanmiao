// ［按·甲］依据核查：node audit_an_jia.js
// 凡例：甲＝条内出现可核旧本名。本脚本列出 231 条［按·甲］中不含任何旧本／旧注／字书之名者。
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
let tot = 0, noCite = 0;
const books = {};
for (const id of Object.keys(W.__BOOKS).sort()) {
  const b = W.__BOOKS[id];
  for (const c of (b.chapters || [])) {
    const arrs = [];
    for (const p of (c.paras || [])) if (p.v) arrs.push(p.v);
    for (const cp of (c.couples || [])) if (cp.v) arrs.push(cp.v);
    for (const arr of arrs) for (const n of arr) {
      if (!/［按·甲］/.test(n)) continue;
      tot++;
      if (CITE.test(n)) continue;
      noCite++;
      books[id] = (books[id] || 0) + 1;
      console.log('@@' + id + '|' + (c.title || '') + '|' + n.replace(/\n/g, ' ').slice(0, 220));
    }
  }
}
console.log('［按·甲］总数 ' + tot + '，其中无旧本名 ' + noCite);
console.log('分布：' + Object.keys(books).map(k => k + ' ' + books[k]).join('　'));
