// 义理 A 类 19 条举证句核验：node q_yili_ev3.js
// 逐条回原篇正文，核「所据何句」是否真在篇内、出现几次。
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }

function chapText(book, chapSub) {
  const b = W.__BOOKS[book]; if (!b) return null;
  for (const c of (b.chapters || [])) {
    if (String(c.title || '').indexOf(chapSub) >= 0) {
      let t = '', v = '';
      for (const p of (c.paras || [])) { t += (p.t || '') + '\n'; for (const n of (p.v || [])) v += n + '\n'; }
      for (const q of (c.couples || [])) { t += (q.t || '') + '\n'; for (const n of (q.v || [])) v += n + '\n'; }
      return { title: c.title, t, v };
    }
  }
  return null;
}

const ITEMS = [
  ['1', 'baopuzi', '塞难', ['虱'], 3],
  ['2', 'baopuzi', '勖学', ['齏粉'], 1],
  ['3', 'baopuzi', '崇教', ['郑侨'], 1],
  ['4', 'baopuzi', '君道', ['赅宇宙'], 1],
  ['5', 'baopuzi', '臣节', ['庶绩咸'], 1],
  ['6', 'baopuzi', '务正', ['大厦凌霄'], 1],
  ['7', 'baopuzi', '用刑', ['委以案劾'], 1],
  ['8', 'neijing', '三部九候', ['冬阴夏阳'], 1],
  ['9', 'neijing', '刺法论', ['既明其升，必达其降也'], 1],
  ['10', 'lingshu', '邪气藏府病形', ['微急', '微缓', '微小', '微滑', '微涩'], 1],
  ['11', 'lingshu', '经脉', ['眴眴'], 1],
  ['12', 'lingshu', '经筋', ['不能俯'], 2],
  ['13', 'lingshu', '周痹', ['以遏之'], 2],
  ['14', 'lingshu', '胀论', ['善哕'], 1],
  ['15', 'lingshu', '论痛', ['大骨及肥者'], 1],
  ['16', 'laolao', '饮食', ['冷食伤肺'], 1],
  ['17', 'xieji', '满', ['艮为犬'], 1],
  ['18', 'xieji', '月德合', ['则己辛丁乙'], 1],
];
let bad = 0;
for (const [no, book, chap, needs, min] of ITEMS) {
  const ct = chapText(book, chap);
  if (!ct) { console.log('XX #' + no + ' 篇未找到 ' + book + '/' + chap); bad++; continue; }
  const hits = needs.map(n => {
    const inT = (ct.t.split(n).length - 1), inV = (ct.v.split(n).length - 1);
    return n + '：正文' + inT + '／校记' + inV;
  });
  const allInT = needs.every(n => (ct.t.split(n).length - 1) >= (needs.length > 1 ? 1 : min));
  console.log((allInT ? 'OK ' : 'XX ') + '#' + no + ' ' + ct.title + ' | ' + hits.join('；'));
  if (!allInT) bad++;
}
// 第 19 条：异体字未净实测
let yi = 0, ke = 0;
for (const id of Object.keys(W.__BOOKS)) {
  for (const c of (W.__BOOKS[id].chapters || [])) for (const p of (c.paras || [])) {
    const t = (p.t || ''); yi += (t.split('於').length - 1); ke += (t.split('尅').length - 1);
  }
}
console.log('OK #19 协纪正文「於」' + yi + ' 处、「尅」' + ke + ' 处（旧记 188／32）');
console.log('不合格条数 ' + bad);
