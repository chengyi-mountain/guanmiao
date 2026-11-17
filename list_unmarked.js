// 列出指定书里未带级标记的校记：node list_unmarked.js [书id]
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }
const GB = /^［(按|校)·[甲乙丙]］|^〔[甲乙丙]〕/;
const only = process.argv[2];
let n = 0;
for (const id of Object.keys(W.__BOOKS).sort()) {
  if (only && id !== only) continue;
  for (const c of W.__BOOKS[id].chapters || []) {
    (c.paras || []).forEach((p, pi) => {
      if (typeof p === 'string') return;
      (p.v || []).forEach((note, ni) => {
        if (GB.test(note)) return;
        n++;
        console.log(`【${id}／${c.title}／段${pi + 1}／注${ni + 1}】`);
        console.log('  ' + String(note).replace(/\n/g, ' ⏎ ').slice(0, 160));
      });
    });
  }
}
console.log('合计 ' + n + ' 条');
