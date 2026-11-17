// 全库结构校验：node chk_book.js
// 读 data/*.js（非严格 JSON，用 new Function 取 window.__BOOKS）。分卷书（xxx-2.js …）依赖基书先加载，故按序装载。
const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.backup$|\.orig$/;
let files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js') && !skip.test(f));

const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f))
  .sort((a, b) => {
    const na = a.match(/-(\d+)\.js$/)[1], nb = b.match(/-(\d+)\.js$/)[1];
    return (+na) - (+nb);
  });
files = base.concat(chunks);

const W = {};          // 全库共用同一个 window，分卷文件才追加得进去
const books = {};
const errFiles = [];
for (const f of files) {
  const src = fs.readFileSync(path.join(dataDir, f), 'utf8');
  try {
    new Function('window', src)(W);
  } catch (e) {
    errFiles.push(`${f}: ${e.message}`);
    continue;
  }
}
for (const id of Object.keys(W.__BOOKS || {})) books[id] = W.__BOOKS[id];

// 分级标记：〔甲〕前缀 或 ［按·甲］［校·甲］之属
const GB = /〔([甲乙丙])〕|［[按校·]*[·，]?([甲乙丙])］/;

let totCh = 0, totPar = 0, totNote = 0, bad = 0;
const grades = { 甲: 0, 乙: 0, 丙: 0, 无: 0 };
const rows = [];

for (const id of Object.keys(books).sort()) {
  const b = books[id];
  let ch = 0, par = 0, note = 0, g = { 甲: 0, 乙: 0, 丙: 0, 无: 0 }, errs = [];
  if (!Array.isArray(b.chapters)) errs.push('chapters 非数组');
  for (const c of (b.chapters || [])) {
    ch++;
    if (!c || !c.id || !c.title) errs.push(`章缺 id/title`);
    if (!Array.isArray(c.paras) && !Array.isArray(c.couples)) { errs.push(`章 ${c.id} 既无 paras 也无 couples`); continue; }
    for (const p of (c.paras || [])) {
      par++;
      if (typeof p.t !== 'string' || !p.t.trim()) errs.push(`空段: ${c.id}`);
      if (p.t && (p.t.includes('**') || p.t.includes('`'))) errs.push(`残留标记: ${c.id}`);
      if (p.v !== undefined) {
        if (!Array.isArray(p.v)) { errs.push(`v 非数组: ${c.id}`); continue; }
        for (const n of p.v) {
          note++;
          const m = GB.exec(n);
          if (m) g[m[1] || m[2]]++; else g['无']++;
        }
      }
    }
    // 韵体书（百字碑一类）正文在 couples：一联计一段，校记照数
    for (const cp of (c.couples || [])) {
      par++;
      if (typeof cp.w !== 'string' || !cp.w.trim()) errs.push(`空联: ${c.id}`);
      if (cp.w && cp.w.includes('**')) errs.push(`残留标记: ${c.id}`);
      for (const n of (cp.v || [])) {
        note++;
        const m = GB.exec(n);
        if (m) g[m[1] || m[2]]++; else g['无']++;
      }
    }
  }
  totCh += ch; totPar += par; totNote += note;
  for (const k of Object.keys(g)) grades[k] += g[k];
  if (errs.length) bad++;
  rows.push({ id, ch, par, note, g, errs });
}

for (const r of rows.sort((a, b) => b.note - a.note)) {
  console.log(`${r.id.padEnd(14)} 篇${String(r.ch).padStart(3)}  段${String(r.par).padStart(5)}  校${String(r.note).padStart(5)}  甲${r.g['甲']} 乙${r.g['乙']} 丙${r.g['丙']} 无标${r.g['无']}`);
  for (const e of r.errs.slice(0, 3)) console.log(`   ! ${e}`);
}
console.log('---');
console.log(`书 ${Object.keys(books).length} ／ 篇 ${totCh} ／ 段 ${totPar} ／ 校 ${totNote}`);
console.log(`分级合计 甲${grades['甲']} 乙${grades['乙']} 丙${grades['丙']} 无标${grades['无']}`);
if (errFiles.length) console.log('装载失败：' + errFiles.join(' | '));
console.log(bad ? `有 ${bad} 本存在结构问题` : '结构无问题');
