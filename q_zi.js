// 用字实测：node q_zi.js
// 对 data/neijing.js、data/lingshu.js 计「脏藏于於酸痠肠腸」在 正文(t)＋白话(g) 与 校记(v) 的出现次数。
// 口径同《用字体例》：不计篇题与章 meta；韵体 couples 一并计（素问/灵枢无此法）。
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
function load(id) {
  const W = {};
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !/\.bak/.test(f));
  const base = files.filter(f => !/-\d+\.js$/.test(f));
  const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
  for (const f of base.concat(chunks)) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) { } }
  return W.__BOOKS[id];
}
const CH = ['脏', '藏', '于', '於', '酸', '痠', '肠', '腸'];
for (const id of ['neijing', 'lingshu']) {
  const b = load(id);
  const c = {}; for (const ch of CH) c[ch] = { text: 0, note: 0 };
  for (const ch of b.chapters) {
    for (const p of ch.paras || []) {
      for (const x of CH) { if (p.t) c[x].text += p.t.split(x).length - 1; if (p.g) c[x].text += p.g.split(x).length - 1; }
      for (const n of p.v || []) for (const x of CH) if (n) c[x].note += String(n).split(x).length - 1;
    }
    for (const cp of ch.couples || []) {
      for (const x of CH) if (cp.w) c[x].text += cp.w.split(x).length - 1;
      for (const n of cp.v || []) for (const x of CH) if (n) c[x].note += String(n).split(x).length - 1;
    }
  }
  console.log('=== ' + id + ' 篇' + b.chapters.length + ' 段' + b.chapters.reduce((s, c) => s + (c.paras || []).length + (c.couples || []).length, 0) + ' 校' + b.chapters.reduce((s, c) => s + (c.paras || []).reduce((a, p) => a + (p.v || []).length, 0) + (c.couples || []).reduce((a, p) => a + (p.v || []).length, 0), 0));
  console.log('| 字 | 正文 | 校记 |');
  for (const x of CH) console.log('| ' + x + ' | ' + c[x].text + ' | ' + c[x].note + ' |');
}
