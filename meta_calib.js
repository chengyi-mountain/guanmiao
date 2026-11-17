// 校准：meta 里的「N字」到底含不含标点 —— node meta_calib.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => +a.match(/-(\d+)\.js$/)[1] - +b.match(/-(\d+)\.js$/)[1]);
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }

const DIG = { '〇': 0, '零': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 };
function cn2num(s) {
  if (!s) return NaN;
  if (/^\d+$/.test(s)) return +s;
  let total = 0, sec = 0, num = 0;
  for (const ch of s) {
    if (DIG[ch] !== undefined) num = DIG[ch];
    else if (ch === '十') { sec += (num || 1) * 10; num = 0; }
    else if (ch === '百') { sec += (num || 1) * 100; num = 0; }
    else if (ch === '千') { sec += (num || 1) * 1000; num = 0; }
    else if (ch === '万') { total += (sec + num) * 10000; sec = 0; num = 0; }
  }
  return total + sec + num;
}
const PUNCT = /[，。、；：？！「」『』（）《》〈〉…—·“”‘’\s]/g;
let withP = 0, noP = 0, neither = 0, sample = [];
for (const id of Object.keys(W.__BOOKS)) {
  for (const c of W.__BOOKS[id].chapters || []) {
    const m = (c.meta || '').match(/([〇零一二三四五六七八九十百千\d]+)字/);
    if (!m) continue;
    let raw = 0, np = 0;
    for (const p of c.paras || []) { raw += (p.t || '').length; np += (p.t || '').replace(PUNCT, '').length; }
    for (const cp of c.couples || []) { raw += (cp.w || '').length; np += (cp.w || '').replace(PUNCT, '').length; }
    const declared = cn2num(m[1]);
    if (declared === raw) { withP++; if (sample.length < 3) sample.push(id + '/' + c.id + ' 含标点=' + raw); }
    else if (declared === np) { noP++; if (sample.length < 3) sample.push(id + '/' + c.id + ' 不含标点=' + np); }
    else neither++;
  }
  }
console.log('meta 字数与实测相符：含标点 ' + withP + ' 章／不含标点 ' + noP + ' 章／两者都不符 ' + neither + ' 章');
console.log('样例：' + sample.join('；'));
