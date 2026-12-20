// 互见索引完整性核对：node chk_hujian.js
// 三项：① 源书／源章存在；② 目标书／目标章存在且篇名与互见表所记一致；
//      ③ 「引」类互见的引文（去标点后）在目标篇正文中确有其文。
// 为什么要③：data/hujian.js 由 gen_hujian.js 从正文生成，若正文改过而未重跑生成器，
// 索引就会指向已改动的字句而不自知；R145 只验了「重跑与仓库逐字节相同」，
// 那是在生成器与正文皆未变的前提下。此处专核产物与正文的对应关系。
const fs = require('fs'), path = require('path');
const W = {};
new Function('window', fs.readFileSync(path.join(__dirname, 'data', 'hujian.js'), 'utf8'))(W);
// 按「X.js → X-2.js → X-3.js…」顺序装载（字典序会把 -2 排前，必错）
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
const all = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = all.filter(f => !/-\d+\.js$/.test(f));
const chunks = all.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
const BW = {};
for (const f of base.concat(chunks)) new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(BW);
const B = BW.__BOOKS;
const H = W.__HUJIAN || {};
const PUNCT = /[，。、；：？！「」『』（）()《》〈〉…—·“”‘’\s　\dA-Za-z]/g;
const textOf = c => (c.paras || []).map(p => p.t || '').join('') + (c.couples || []).map(p => p.w || '').join('');

let bad = [], n = 0, nYin = 0, nShu = 0, nTi = 0, nYinMiss = 0;
for (const src of Object.keys(H)) {
  const sb = B[src];
  if (!sb) { bad.push('源书不存在：' + src); continue; }
  const ids = new Set(sb.chapters.map(c => c.id));
  for (const cid of Object.keys(H[src])) {
    if (!ids.has(cid)) { bad.push('源章不存在：' + src + '/' + cid); continue; }
    for (const r of H[src][cid]) {
      n++;
      if (r.k === '引') nYin++; else if (r.k === '术') nShu++; else if (r.k === '题') nTi++; else bad.push('未知类 k=' + r.k + '：' + src + '/' + cid);
      const tb = B[r.b];
      if (!tb) { bad.push('目标书不存在：' + r.b); continue; }
      const ch = tb.chapters.find(c => c.id === r.c);
      if (!ch) { bad.push('目标章不存在：' + r.b + '/' + r.c); continue; }
      if (ch.title !== r.t) bad.push('篇名不合：' + r.b + '/' + r.c + ' 互见作「' + r.t + '」实为「' + ch.title + '」');
      if (r.k === '引' && r.n) {
        const T = textOf(ch).replace(PUNCT, ''), N = String(r.n).replace(PUNCT, '');
        if (!T.includes(N)) { nYinMiss++; bad.push('引文未见于目标正文：' + r.b + '/' + r.c + '「' + r.n + '」'); }
      }
    }
  }
}
console.log('互见：书 ' + Object.keys(H).length + '／条目 ' + n + '（引 ' + nYin + '／术 ' + nShu + '／题 ' + nTi + '）；引文未命中 ' + nYinMiss + '；问题合计 ' + bad.length);
for (const x of bad.slice(0, 20)) console.log('  ' + x);
if (bad.length) { console.log('互见核对未通过'); process.exit(1); }
console.log('互见核对全部通过');
