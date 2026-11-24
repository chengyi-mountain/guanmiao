// 反向核 v2：只取「明言存底本」而不含改字语的校记，其引「底本『X』」之字不见于本段正文者：node q_diben3.js
const fs = require('fs');
const path = require('path');
const dataDir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.backup$|\.orig$/;
let files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dataDir, f), 'utf8'))(W); } catch (e) {} }
const books = W.__BOOKS || {};
const KEEP = /存底本|从底本|依底本|仍作底本|底本原貌|存原貌|姑存|从底本存/;
const DROP = /径改|据改|据补|据正|订正为|已改|从通行本改|据他本|据文义订正/;
const RE = /底本(?:原作|本作|旧作|作)?「([^」]{1,16})」/g;
let hits = 0, seen = 0;
const rows = [];
for (const id of Object.keys(books).sort()) {
  for (const c of (books[id].chapters || [])) {
    (c.paras || c.couples || []).forEach((p, i) => {
      const txt = p.t || p.w || '';
      (p.v || []).forEach((n, j) => {
        if (!KEEP.test(n) || DROP.test(n)) return;
        seen++;
        let m; RE.lastIndex = 0;
        while ((m = RE.exec(n)) !== null) {
          const q = m[1].replace(/（节引）/g, '').trim();
          if (!q) continue;
          const miss = [...q].filter(ch => ch !== '□' && ch !== '●' && !txt.includes(ch));
          if (miss.length) { hits++; rows.push({ id, ch: c.title, i, j, q, miss: miss.join(''), note: n }); }
        }
      });
    });
  }
}
console.log(`明言存底本（无改字语）校记 ${seen} 条；其中引字不见于正文 ${hits} 处`);
for (const r of rows) {
  console.log(`${r.id}｜${r.ch}｜段${r.i} v${r.j}｜底本「${r.q}」正文缺：${r.miss}`);
  console.log('    ' + r.note.slice(0, 150));
}
