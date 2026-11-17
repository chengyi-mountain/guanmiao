// 互见索引生成：node gen_hujian.js
// 只用库内数据，不改任何正文。两类配对：
//   1) 引文互证——不同书的两篇共享 ≥SH_MIN 个不重复的八言片段（且该片段只在少数篇里出现，避免套语）
//   2) 同题异书——篇题归一后相同或互相包含（≥2 字）
// 产物：data/hujian.js → window.__HUJIAN = { "<书>": { "<篇>": [ {b,c,t,k,n} ] } }
const fs = require('fs'), path = require('path');
const DATA = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.orig$/;
const files = fs.readdirSync(DATA).filter(f => f.endsWith('.js') && !skip.test(f) && f !== 'hujian.js');
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => +a.match(/-(\d+)\.js$/)[1] - +b.match(/-(\d+)\.js$/)[1]);
const W = {};
for (const f of base.concat(chunks)) { try { new Function('window', fs.readFileSync(path.join(DATA, f), 'utf8'))(W); } catch (e) { console.error('装载失败', f, e.message); } }
const BOOKS = W.__BOOKS || {};

const SLICE = 8;     // 八言片段
const SH_MIN = 3;    // 至少共享 3 个片段
const DF_MAX = 6;    // 片段出现在超过 6 篇即视为套语，不计

function cjk(s) { return String(s).replace(/[^\u4e00-\u9fa5]/g, ''); }

const chaps = [];    // {b,c,t,txt}
for (const bid of Object.keys(BOOKS)) {
  const bk = BOOKS[bid];
  for (const ch of bk.chapters || []) {
    let txt = '';
    for (const p of ch.paras || []) txt += (typeof p === 'string' ? p : (p.t || ''));
    for (const c of ch.couples || []) txt += (c.w || '');
    const clean = cjk(txt);
    if (clean.length >= SLICE) chaps.push({ b: bid, bt: bk.title || '', c: ch.id, t: ch.title || '', txt: clean, raw: txt });
  }
}

// 倒排
const inv = new Map();
for (const cp of chaps) {
  const seen = new Set();
  for (let i = 0; i + SLICE <= cp.txt.length; i++) {
    const g = cp.txt.slice(i, i + SLICE);
    if (seen.has(g)) continue;
    seen.add(g);
    let arr = inv.get(g);
    if (!arr) inv.set(g, arr = []);
    arr.push(cp);
  }
}

// 配对计分（同一对篇只算跨书）
const pair = new Map();
for (const [g, arr] of inv) {
  if (arr.length < 2 || arr.length > DF_MAX) continue;
  const books = new Set(arr.map(a => a.b));
  if (books.size < 2) continue;
  for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) {
    const A = arr[i], B = arr[j];
    if (A.b === B.b) continue;
    const key = A.b + '|' + A.c + '|' + B.b + '|' + B.c;
    let rec = pair.get(key);
    if (!rec) pair.set(key, rec = { A, B, n: 0, sample: g });
    rec.n++;
  }
}

// 同题
const titleKey = s => cjk(s).replace(/第[一二三四五六七八九十百]+/g, '').replace(/[上下篇卷全]/g, '');
const titlePairs = [];
for (let i = 0; i < chaps.length; i++) for (let j = i + 1; j < chaps.length; j++) {
  const A = chaps[i], B = chaps[j];
  if (A.b === B.b) continue;
  const ka = titleKey(A.t), kb = titleKey(B.t);
  if (ka.length < 2 || kb.length < 2) continue;
  if (ka === kb || (ka.length >= 3 && kb.length >= 3 && (ka.indexOf(kb) >= 0 || kb.indexOf(ka) >= 0))) {
    titlePairs.push([A, B]);
  }
}

// 同术异名：一组异称出现在不同书的两篇，即互为互见（术语表据候选表勾定，只收样本足、跨三书以上的组）
const TERMS = [
  ['行气', ['行气', '服气', '炼气', '运气']],
  ['导引', ['导引', '道引', '按摩', '按跷']],
  ['胎息', ['胎息', '闭气', '龟息']],
  ['三尸', ['三尸', '三彭', '庚申']],
  ['叩齿', ['叩齿', '啄齿', '击齿']],
  ['咽津', ['咽津', '吞津', '咽唾', '漱津', '咽液']],
  ['握固', ['握固', '握拳']],
  ['存思', ['存思', '存想', '存神', '观想']],
  ['守一', ['守一', '抱一', '守中']],
  ['辟谷', ['辟谷', '却谷', '断谷', '休粮']],
  ['服食', ['服食', '服饵', '饵药']],
  ['沐浴', ['沐浴', '浴身', '澡浴']],
  ['食气', ['食气', '采气', '餐霞']],
  ['周天', ['周天', '河车', '运转']],
  ['内视', ['内视', '内观', '返观']],
  ['调息', ['调息', '数息', '随息']],
  ['房中', ['房中', '御女', '还精']]
];
const TERM_MAX_PER_CHAP = 3;   // 每篇每组最多列 3 条

const out = {};
function put(cp, ent) {
  const bk = out[cp.b] || (out[cp.b] = {});
  const arr = bk[cp.c] || (bk[cp.c] = []);
  if (arr.some(x => x.b === ent.b && x.c === ent.c && x.k === ent.k)) return;
  arr.push(ent);
}

const ranked = [...pair.values()].filter(r => r.n >= SH_MIN).sort((a, b) => b.n - a.n);
const perChapter = new Map();
for (const r of ranked) {
  for (const [X, Y] of [[r.A, r.B], [r.B, r.A]]) {
    const k = X.b + '|' + X.c;
    const list = perChapter.get(k) || [];
    if (list.length >= 6) continue;
    list.push({ b: Y.b, c: Y.c, t: Y.t, k: '引', n: r.sample, s: r.n });
    perChapter.set(k, list);
    put(X, { b: Y.b, c: Y.c, t: Y.t, k: '引', n: r.sample });
  }
}
for (const [A, B] of titlePairs) {
  put(A, { b: B.b, c: B.c, t: B.t, k: '题', n: '' });
  put(B, { b: A.b, c: A.c, t: A.t, k: '题', n: '' });
}

// 第三路：同术异名
for (const [name, alts] of TERMS) {
  const members = [];   // {cp, term}
  for (const cp of chaps) {
    for (const a of alts) {
      if (cp.raw.indexOf(a) >= 0) { members.push({ cp, term: a }); break; }
    }
  }
  for (const A of members) {
    const cnt = {};
    const seen = new Set();
    for (const B of members) {
      if (A.cp.b === B.cp.b) continue;
      const key = A.cp.b + '|' + A.cp.c + '|' + B.cp.b + '|' + B.cp.c;
      if (seen.has(key)) continue;
      if ((cnt[A.cp.b + '|' + A.cp.c] || 0) >= TERM_MAX_PER_CHAP) continue;
      seen.add(key);
      cnt[A.cp.b + '|' + A.cp.c] = (cnt[A.cp.b + '|' + A.cp.c] || 0) + 1;
      const label = A.term === B.term ? name : name + '（『' + A.term + '』／『' + B.term + '』）';
      put(A.cp, { b: B.cp.b, c: B.cp.c, t: B.cp.t, k: '术', n: label });
    }
  }
}

// 每篇收口：引文在前、同题次之、同术在后，总数不超过 CAP_PER_CHAP
const CAP_PER_CHAP = 12;
for (const b of Object.keys(out)) for (const c of Object.keys(out[b])) {
  const order = { '引': 0, '题': 1, '术': 2 };
  out[b][c].sort((x, y) => (order[x.k] ?? 3) - (order[y.k] ?? 3));
  if (out[b][c].length > CAP_PER_CHAP) out[b][c].length = CAP_PER_CHAP;
}

fs.writeFileSync(path.join(DATA, 'hujian.js'),
  'window.__HUJIAN=' + JSON.stringify(out) + ';\n', 'utf8');

let chapsWith = 0, total = 0;
for (const b of Object.keys(out)) for (const c of Object.keys(out[b])) { chapsWith++; total += out[b][c].length; }
console.log('篇数 ' + chaps.length + '；有互见的篇 ' + chapsWith + '，条目 ' + total +
  '；引文配对 ' + ranked.length + ' 组（≥' + SH_MIN + ' 片段）；同题 ' + titlePairs.length + ' 组');
