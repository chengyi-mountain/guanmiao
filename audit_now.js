// 现状盘点：node audit_now.js
// 出每本的篇／段／校／字数／待办／空章，并查 meta 段数与实际是否相符
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => +a.match(/-(\d+)\.js$/)[1] - +b.match(/-(\d+)\.js$/)[1]);
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }
// 中文数字转整数（「三十五」→35），用于核对 meta 里的段数
const DIG = { '〇': 0, '零': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 };
function cn2num(s) {
  if (!s) return NaN;
  if (/^\d+$/.test(s)) return +s;
  let total = 0, sec = 0, num = 0;
  for (const ch of s) {
    if (DIG[ch] !== undefined) { num = DIG[ch]; }
    else if (ch === '十') { sec += (num || 1) * 10; num = 0; }
    else if (ch === '百') { sec += (num || 1) * 100; num = 0; }
    else if (ch === '千') { sec += (num || 1) * 1000; num = 0; }
    else if (ch === '万') { total += (sec + num) * 10000; sec = 0; num = 0; }
  }
  return total + sec + num;
}

const rows = [];
let todos = 0, emptyCh = 0, totChars = 0, metaBad = [], noMark = 0, totNote = 0;
for (const id of Object.keys(W.__BOOKS)) {
  const b = W.__BOOKS[id];
  let cN = 0, pN = 0, nN = 0, chs = 0, td = 0, em = 0, meta = 0;
  for (const c of b.chapters || []) {
    cN++;
    if (c.todo) td++;
    // 韵体书（如百字碑）正文在 couples，不在 paras；一联计一段
    const segN = (c.paras || []).length + (c.couples || []).length;
    if (!segN) { em++; continue; }
    if (b.kind !== 'verse') {
      const m = (c.meta || '').match(/^([〇零一二三四五六七八九十百千\d]+)段/);
      if (m) { if (cn2num(m[1]) !== segN) meta++; }
      else meta++;
    }
    for (const p of c.paras || []) {
      pN++; chs += (p.t || '').length;
      if (p.todo) td++;
      if (p.v) for (const n of p.v) { nN++; totNote++; if (!/〔[甲乙丙]〕|［[按校·，]*[·]?[甲乙丙]］/.test(n)) noMark++; }
    }
    for (const cp of c.couples || []) {
      pN++; chs += (cp.w || '').length;
      if (cp.todo) td++;
      if (cp.v) for (const n of cp.v) { nN++; totNote++; if (!/〔[甲乙丙]〕|［[按校·，]*[·]?[甲乙丙]］/.test(n)) noMark++; }
    }
  }
  todos += td; emptyCh += em; totChars += chs;
  if (meta) metaBad.push(id + '(' + meta + ')');
  rows.push([id, cN, pN, nN, chs, td, em]);
}
rows.sort((a, b) => b[3] - a[3]);
console.log('id'.padEnd(14) + '篇'.padStart(4) + '段'.padStart(6) + '校'.padStart(5) + '字数'.padStart(8) + '待办'.padStart(5) + '空章'.padStart(5));
for (const r of rows) console.log(r[0].padEnd(14) + String(r[1]).padStart(4) + String(r[2]).padStart(6) + String(r[3]).padStart(5) + String(r[4]).padStart(8) + String(r[5]).padStart(5) + String(r[6]).padStart(5));
console.log('---');
console.log('合计 篇' + rows.reduce((s, r) => s + r[1], 0) + ' 段' + rows.reduce((s, r) => s + r[2], 0) + ' 校' + rows.reduce((s, r) => s + r[3], 0) + ' 字数' + totChars + ' 待办' + todos + ' 空章' + emptyCh);
console.log('未标级校记：' + noMark + ' / ' + totNote);
console.log('meta 段数与实际不符：' + (metaBad.length ? metaBad.join(',') : '无'));
