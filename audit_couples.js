// 韵体书（couples）统计：node audit_couples.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }
let totC = 0, totN = 0, totChars = 0;
console.log('id'.padEnd(14) + '韵联'.padStart(6) + '校'.padStart(6) + '正文字数'.padStart(8));
for (const id of Object.keys(W.__BOOKS).sort()) {
  const b = W.__BOOKS[id];
  let c = 0, n = 0, ch2 = 0;
  for (const ch of b.chapters || []) {
    for (const cp of ch.couples || []) {
      c++; ch2 += String(cp.w || '').length;
      n += (cp.v || []).length;
    }
  }
  if (c) { totC += c; totN += n; totChars += ch2; console.log(id.padEnd(14) + String(c).padStart(6) + String(n).padStart(6) + String(ch2).padStart(8)); }
}
console.log('---');
console.log('韵联合计 ' + totC + '，其中校记 ' + totN + ' 条，正文字数 ' + totChars);
