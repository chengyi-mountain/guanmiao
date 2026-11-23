// 前端自检：node check_ui.js
// 1) index.html 里 $('#…') / getElementById 引用的 id 是否都在 HTML 中定义
// 2) 用与前端相同的 gradeOf 规则跑全库，核对 甲/乙/丙 分布
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

const defined = new Set();
for (const m of html.matchAll(/id="([^"]+)"/g)) defined.add(m[1]);
const used = new Set();
for (const m of html.matchAll(/\$\("#([^"]+)"\)/g)) used.add(m[1]);
for (const m of html.matchAll(/\$\('#' \+ ([^)]+)\)/g)) used.add('(动态:' + m[1] + ')');
for (const m of html.matchAll(/getElementById\("([^"]+)"\)/g)) used.add(m[1]);
const missing = [...used].filter(u => !u.startsWith('(动态') && !defined.has(u));
console.log('HTML 定义 id ' + defined.size + ' 个；脚本引用 ' + used.size + ' 个');
console.log(missing.length ? '缺失 id：' + missing.join('、') : '所引用 id 全部存在');

// 前端规则：［按·X］/［校·X］ 开头 → X；〔X〕 开头 → X；其余按乙
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }

const GRADE_RE = /^［(按|校)·([甲乙丙])］/, GRADE_ALT = /^〔([甲乙丙])〕/;
function gradeOf(t) {
  const s = String(t == null ? '' : t);
  const m = GRADE_RE.exec(s); if (m) return m[2];
  const n = GRADE_ALT.exec(s); return n ? n[1] : '乙';
}
const cnt = { 甲: 0, 乙: 0, 丙: 0 }, byBook = {};
for (const id of Object.keys(W.__BOOKS)) {
  let n = 0;
  for (const c of W.__BOOKS[id].chapters || []) for (const p of c.paras || []) {
    if (typeof p === 'string') continue;
    for (const note of p.v || []) { cnt[gradeOf(note)]++; n++; }
  }
  for (const c of W.__BOOKS[id].chapters || []) for (const cp of c.couples || []) {
    for (const note of cp.v || []) { cnt[gradeOf(note)]++; n++; }
  }
  if (n) byBook[id] = n;
}
console.log('前端判级分布：甲 ' + cnt['甲'] + '／乙 ' + cnt['乙'] + '／丙 ' + cnt['丙'] + '，合计 ' + (cnt['甲'] + cnt['乙'] + cnt['丙']));
console.log('（账面 8799 条：甲600 乙7684 丙502 无标13；13 条无标按乙计入，故前端乙＝7697）');
