// 分级分布统计：node q_grade.js
// 输出：(1) 全书分布表（书｜甲｜乙｜丙｜无标｜合计）
//       (2) 丙级 ≥2 的篇目表（书｜篇｜甲｜乙｜丙）
//       (3) 合计行与甲乙比、丙占比
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) { console.log('装载失败 ' + f); } }

const GB = /〔([甲乙丙])〕|［[按校·]*[·，]?([甲乙丙])］/;

const bookRows = [], chapRows = [];
for (const id of Object.keys(W.__BOOKS).sort()) {
  const b = W.__BOOKS[id];
  const g = { 甲: 0, 乙: 0, 丙: 0, 无: 0 };
  for (const c of (b.chapters || [])) {
    const cg = { 甲: 0, 乙: 0, 丙: 0, 无: 0 };
    const all = [];
    for (const p of (c.paras || [])) for (const n of (p.v || [])) all.push(n);
    for (const cp of (c.couples || [])) for (const n of (cp.v || [])) all.push(n);
    for (const n of all) {
      const m = GB.exec(n);
      if (m) { cg[m[1] || m[2]]++; g[m[1] || m[2]]++; } else { cg['无']++; g['无']++; }
    }
    if (cg['甲'] + cg['乙'] + cg['丙'] + cg['无'] > 0) chapRows.push({ id, book: b.title, chap: c.title, g: cg });
  }
  bookRows.push({ id, book: b.title, g });
}

const T = { 甲: 0, 乙: 0, 丙: 0, 无: 0 };
console.log('书｜甲｜乙｜丙｜无标｜合计');
for (const r of bookRows.sort((a, b) => b.g['甲'] + b.g['乙'] + b.g['丙'] - (a.g['甲'] + a.g['乙'] + a.g['丙']))) {
  const s = r.g['甲'] + r.g['乙'] + r.g['丙'];
  if (!s && !r.g['无']) continue;
  for (const k in T) T[k] += r.g[k];
  console.log(`| ${r.book} | ${r.g['甲']} | ${r.g['乙']} | ${r.g['丙']} | ${r.g['无']} | ${s + r.g['无']} |`);
}
const tot = T['甲'] + T['乙'] + T['丙'] + T['无'];
console.log(`合计 甲${T['甲']} 乙${T['乙']} 丙${T['丙']} 无标${T['无']} 总${tot}`);
console.log('甲乙比 1:' + (T['乙'] / T['甲']).toFixed(2) + '；丙占比 ' + (100 * T['丙'] / tot).toFixed(2) + '%');

console.log('\n丙级≥2之篇：');
for (const r of chapRows.filter(x => x.g['丙'] >= 2).sort((a, b) => b.g['丙'] - a.g['丙'] || (a.book + a.chap).localeCompare(b.book + b.chap))) {
  console.log(`| ${r.book} | ${r.chap} | ${r.g['甲']} | ${r.g['乙']} | ${r.g['丙']} |`);
}
console.log('丙级篇数（≥1）：' + chapRows.filter(x => x.g['丙'] >= 1).length);
