// 义理 A 类：正文是否真的改了（旧形是否残留）：node q_yili_ev4.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }
function ch(book, sub) {
  const b = W.__BOOKS[book]; if (!b) return null;
  for (const c of (b.chapters || [])) if (String(c.title || '').indexOf(sub) >= 0) {
    let t = '', v = '';
    for (const p of (c.paras || [])) { t += (p.t || '') + '\n'; for (const n of (p.v || [])) v += n + '\n'; }
    for (const q of (c.couples || [])) { t += (q.t || '') + '\n'; for (const n of (q.v || [])) v += n + '\n'; }
    return { title: c.title, t, v };
  }
  return null;
}
const OLD = [
  ['1', 'baopuzi', '塞难', '●'], ['1b', 'baopuzi', '塞难', '□'],
  ['2', 'baopuzi', '勖学', '敕韭'], ['3', 'baopuzi', '崇教', '郑乔'],
  ['4', 'baopuzi', '君道', '氦'], ['5', 'baopuzi', '臣节', '欺'],
  ['6', 'baopuzi', '务正', '大夏'], ['7', 'baopuzi', '用刑', '季以案劾'],
  ['8', 'neijing', '三部九候', '冬阳夏阴'], ['9', 'neijing', '刺法论', '既明其升。'],
  ['10', 'lingshu', '邪气藏府病形', '征'], ['11', 'lingshu', '经脉', '昇昇'],
  ['12', 'lingshu', '经筋', '不能挽'], ['13', 'lingshu', '周痹', '以过之'],
  ['14', 'lingshu', '胀论', '善秽'], ['15', 'lingshu', '论痛', '肥骨'],
  ['16', 'laolao', '饮食', '令食伤肺'], ['17', 'xieji', '满', '艮为夫'],
  ['18', 'xieji', '月德合', '在巳'],
];
for (const [no, book, sub, k] of OLD) {
  const c = ch(book, sub);
  if (!c) { console.log('?? #' + no + ' 篇缺 ' + book + '/' + sub); continue; }
  const inT = c.t.split(k).length - 1, inV = c.v.split(k).length - 1;
  console.log((inT > 0 ? '残 ' : '已改') + ' #' + no + ' ' + c.title + ' 「' + k + '」正文' + inT + '／校记' + inV);
}
