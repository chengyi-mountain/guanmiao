// 校记「底本作某」与正文对读：node q_diben.js
// 只读。抽出校记中「底本（原作/本作/作/旧作）『X』」之所引字，核其是否见于本段正文；
// 不见者列可疑行，供人工辨（校记称底本而正文已异，或校记所引本非本段字）。
const fs = require('fs');
const path = require('path');
const dataDir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.backup$|\.orig$/;
let files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) {
  try { new Function('window', fs.readFileSync(path.join(dataDir, f), 'utf8'))(W); } catch (e) {}
}
const books = W.__BOOKS || {};
const RE = /底本(?:原作|本作|旧作|作)?「([^」]{1,16})」/g;
let hits = 0, tot = 0;
const rows = [];
for (const id of Object.keys(books).sort()) {
  const b = books[id];
  for (const c of (b.chapters || [])) {
    const list = (c.paras || c.couples || []);
    list.forEach((p, i) => {
      const txt = p.t || p.w || '';
      (p.v || []).forEach((n, j) => {
        let m; RE.lastIndex = 0;
        while ((m = RE.exec(n)) !== null) {
          tot++;
          const q = m[1].replace(/（节引）|\(节引\)/g, '').trim();
          if (!q) continue;
          const miss = [...q].filter(ch => !txt.includes(ch));
          if (miss.length) {
            hits++;
            rows.push({ id, ch: c.title, i, j, q, miss: miss.join(''), note: n.slice(0, 90) });
          }
        }
      });
    });
  }
}
console.log(`「底本『X』」引字 ${tot} 处，其中引字不全见于本段正文 ${hits} 处`);
for (const r of rows) {
  console.log(`${r.id}｜${r.ch}｜段${r.i} v${r.j}｜引「${r.q}」｜正文缺：${r.miss}`);
  console.log('    ' + r.note + '…');
}
