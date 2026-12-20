// 分级标记落点审计：node audit_grades.js
// 目的：确认每一处 ［按·X］／［校·X］ 都在校记(v)数组元素的**开头**，
//       且正文(t)、白话(g)、导读(lead)里一个都没有（那些位置写入即污染）。
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) { console.log('装载失败 ' + f + '：' + e.message); } }

const M = /［(按|校)·([甲乙丙])］|〔([甲乙丙])〕/g;
const START = /^(［(按|校)·[甲乙丙]］|〔[甲乙丙]〕)/;
const total = { t: 0, g: 0, lead: 0, vStart: 0, vMid: 0, other: 0 };
const bad = [];
for (const id of Object.keys(W.__BOOKS).sort()) {
  const b = W.__BOOKS[id];
  const cnt = { t: 0, g: 0, lead: 0, vStart: 0, vMid: 0 };
  for (const c of b.chapters || []) {
    if (c.lead) { const m = String(c.lead).match(M); if (m) cnt.lead += m.length; }
    for (const p of c.paras || []) {
      if (typeof p === 'string') continue;
      if (p.t) { const m = String(p.t).match(M); if (m) cnt.t += m.length; }
      if (p.g) { const m = String(p.g).match(M); if (m) cnt.g += m.length; }
      for (const n of (p.v || [])) {
        const m = String(n).match(M);
        if (!m) continue;
        if (START.test(n)) { cnt.vStart += 1; if (m.length > 1) { let extra = 0; let mm; M.lastIndex = 0; while ((mm = M.exec(n))) { if (mm.index === 0) continue; const prev = n.slice(Math.max(0, mm.index - 2), mm.index); if (/由$/.test(prev)) continue; extra++; } cnt.vMid += extra; } }
        else cnt.vMid += m.length;
      }
    }
    // 韵体书（百字碑）：正文在校记同挂 couples.v，一并扫
    for (const cp of c.couples || []) {
      if (cp.w) { const m = String(cp.w).match(M); if (m) cnt.t += m.length; }
      for (const n of (cp.v || [])) {
        const m = String(n).match(M);
        if (!m) continue;
        if (START.test(n)) { cnt.vStart += 1; if (m.length > 1) { let extra = 0; let mm; M.lastIndex = 0; while ((mm = M.exec(n))) { if (mm.index === 0) continue; const prev = n.slice(Math.max(0, mm.index - 2), mm.index); if (/由$/.test(prev)) continue; extra++; } cnt.vMid += extra; } }
        else cnt.vMid += m.length;
      }
    }
  }
  for (const k of Object.keys(cnt)) total[k] += cnt[k];
  if (cnt.t || cnt.g || cnt.lead || cnt.vMid) bad.push([id, cnt]);
}
// 无标续行核：不带等级标记的校记条目，若其所在 v 数组此前已有带标记条目，即为前条之续行（如 ①…⑪ 分条罗列），不算漏标
let unmarkedAll = 0; const unmarkedHead = [];
for (const id of Object.keys(W.__BOOKS).sort()) {
  for (const c of W.__BOOKS[id].chapters || []) {
    for (const p of (c.paras || []).concat(c.couples || [])) {
      const v = p.v || []; let seenTag = false;
      for (const n of v) {
        if (START.test(n)) { seenTag = true; continue; }
        if (!M.test(n)) { unmarkedAll++; if (!seenTag) unmarkedHead.push(id + '/' + c.id + '：' + String(n).slice(0, 40)); }
        M.lastIndex = 0;
      }
    }
  }
}
console.log('无标条目 ' + unmarkedAll + ' 条，其中无前条可承（真漏标）' + unmarkedHead.length + ' 条');
for (const x of unmarkedHead) console.log('  漏标 ' + x);

console.log('字段落点：正文 t ' + total.t + '／白话 g ' + total.g + '／导读 ' + total.lead + '／校记开头 ' + total.vStart + '／校记中段 ' + total.vMid);
if (bad.length) {
  console.log('--- 需要修的书 ---');
  for (const [id, c] of bad) console.log(id.padEnd(14) + ' t' + c.t + ' g' + c.g + ' lead' + c.lead + ' vMid' + c.vMid + ' vStart' + c.vStart);
} else console.log('全部标记都在校记开头，无污染');
if (unmarkedHead.length) process.exitCode = 1;
