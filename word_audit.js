// 生成字数核对表：node word_audit.js > 字数核对.md 的表格部分
const fs = require('fs'), path = require('path');
const d = path.join(__dirname, 'data');
const W = {};
const fsx = fs.readdirSync(d).filter(f => f.endsWith('.js') && !/\.bak/.test(f));
const base = fsx.filter(f => !/-\d+\.js$/.test(f));
const ch = fsx.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => +a.match(/-(\d+)\.js$/)[1] - +b.match(/-(\d+)\.js$/)[1]);
for (const f of base.concat(ch)) { try { new Function('window', fs.readFileSync(path.join(d, f), 'utf8'))(W); } catch (e) {} }

const CN = { '〇': 0, '零': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 };
function cn(s) {
  if (/^\d+$/.test(s)) return +s;
  let tot = 0, sec = 0, num = 0;
  for (const c of s) {
    if (CN[c] !== undefined) num = CN[c];
    else if (c === '十') { sec += (num || 1) * 10; num = 0; }
    else if (c === '百') { sec += (num || 1) * 100; num = 0; }
    else if (c === '千') { sec += (num || 1) * 1000; num = 0; }
    else if (c === '万') { tot += (sec + num) * 10000; sec = 0; num = 0; }
  }
  return tot + sec + num;
}
const P = /[，。、；：？！「」『』（）()《》〈〉…—·“”‘’\s　\dA-Za-z]/g;
const rows = [];
let okN = 0;
for (const id of Object.keys(W.__BOOKS)) {
  const b = W.__BOOKS[id];
  if (b.kind === 'verse') continue;
  for (const c of b.chapters || []) {
    const m = (c.meta || '').match(/([〇零一二三四五六七八九十百千\d]+)字/);
    if (!m) continue;
    let t = (c.paras || []).map(p => p.t || '').join('') + (c.couples || []).map(x => x.w || '').join('');
    const np = t.replace(P, '').length;
    const dec = cn(m[1]);
    if (dec === np) { okN++; continue; }
    rows.push(`${id}·${c.id}｜${m[1]}｜${np}｜${np - dec > 0 ? '+' : ''}${np - dec}`);
  }
}
console.log('相符 ' + okN + ' 章，不符 ' + rows.length + ' 章');
console.log(rows.slice(0, 6).join('\n'));
fs.writeFileSync(path.join(__dirname, 'word_audit.txt'), '相符 ' + okN + ' 章，不符 ' + rows.length + ' 章\n' + rows.join('\n'), 'utf8');
