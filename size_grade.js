// 分级工作量测算：node size_grade.js
// 统计全库未标级校记的构成：含丙级词者、含引文者、带显式作者标者、其余
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => +a.match(/-(\d+)\.js$/) [1] - +b.match(/-(\d+)\.js$/)[1]);
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }

const BING = /存疑|无一本|无可据|无据|不臆改|不敢|未定|著疑|孰是|不能定|不强配|不强齐|存以俟考|姑存|疑当作|不为强解/;
const QT = /「[^」]*」/;
const MARKED = /^［(?:按|校)·[甲乙丙]］|^〔[甲乙丙]〕/;
const TAG = /^［(?:按|校)］/;

const rows = [];
let total = 0, bing = 0, quote = 0, tagOnly = 0, plain = 0;
for (const id of Object.keys(W.__BOOKS)) {
  let n = 0, nb = 0, nq = 0, nt = 0, np = 0;
  for (const c of W.__BOOKS[id].chapters || []) for (const p of c.paras || []) {
    if (!p.v) continue;
    for (const s of p.v) {
      if (MARKED.test(s)) continue;
      n++; total++;
      const quoteless = s.replace(QT, '');
      const hasBing = BING.test(quoteless);
      const hasQ = QT.test(s);
      if (hasBing) { nb++; bing++; }
      if (hasQ) { nq++; quote++; }
      if (TAG.test(s)) { nt++; tagOnly++; }
      if (!hasBing && !hasQ && !TAG.test(s)) { np++; plain++; }
    }
  }
  if (n) rows.push([id, n, nb, nq, nt]);
}
rows.sort((a, b) => b[1] - a[1]);
console.log('id'.padEnd(14) + '未标级'.padStart(6) + '含丙词'.padStart(7) + '含引文'.padStart(7) + '仅标签'.padStart(7));
for (const r of rows) console.log(r[0].padEnd(14) + String(r[1]).padStart(6) + String(r[2]).padStart(7) + String(r[3]).padStart(7) + String(r[4]).padStart(7));
console.log('---');
console.log('未标级合计 ' + total + '：含丙级词 ' + bing + '，含引文 ' + quote + '，仅带［按］/［校］标签 ' + tagOnly);
console.log('其余（既无丙词也无引文的普通校记）' + plain);
