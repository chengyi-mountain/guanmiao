// 同术异名候选：node gen_yiming.js
// 在 31 部正文里数一批术法异称的出现与分布，产出 互见_同术异名候选表.md，供人工勾选后再接进互见索引
const fs = require('fs'), path = require('path');
const DATA = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.orig$/;
const files = fs.readdirSync(DATA).filter(f => f.endsWith('.js') && !skip.test(f) && f !== 'hujian.js');
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => +a.match(/-(\d+)\.js$/)[1] - +b.match(/-(\d+)\.js$/)[1]);
const W = {};
for (const f of base.concat(chunks)) { try { new Function('window', fs.readFileSync(path.join(DATA, f), 'utf8'))(W); } catch (e) {} }
const BOOKS = W.__BOOKS || {};

// 术语组：[组名, [异称…]]
const GROUPS = [
  ['叩齿', ['叩齿', '啄齿', '击齿']],
  ['咽津', ['咽津', '吞津', '咽唾', '漱津', '咽液']],
  ['握固', ['握固', '握拳']],
  ['存思', ['存思', '存想', '存神', '观想']],
  ['胎息', ['胎息', '闭气', '龟息']],
  ['行气', ['行气', '服气', '炼气', '运气']],
  ['导引', ['导引', '道引', '按摩', '按跷']],
  ['辟谷', ['辟谷', '却谷', '断谷', '休粮']],
  ['守一', ['守一', '抱一', '守中']],
  ['内视', ['内视', '内观', '返观']],
  ['调息', ['调息', '数息', '随息']],
  ['房中', ['房中', '御女', '还精']],
  ['服食', ['服食', '服饵', '饵药']],
  ['沐浴', ['沐浴', '浴身', '澡浴']],
  ['食气', ['食气', '采气', '餐霞']],
  ['周天', ['周天', '河车', '运转']],
  ['三尸', ['三尸', '三彭', '庚申']],
  ['五牙', ['五牙', '五牙气', '五方气']],
  ['六字气', ['六字', '嘘呬', '呵呼']],
  ['守庚申', ['守庚申', '庚申日']]
];

const rows = [];
for (const [name, alts] of GROUPS) {
  const books = new Map();
  let total = 0;
  for (const bid of Object.keys(BOOKS)) {
    const bk = BOOKS[bid];
    for (const ch of bk.chapters || []) {
      let txt = '';
      for (const p of ch.paras || []) txt += (typeof p === 'string' ? p : (p.t || ''));
      for (const c of ch.couples || []) txt += (c.w || '');
      for (const a of alts) {
        const n = txt.split(a).length - 1;
        if (n > 0) { total += n; books.set(bid, (books.get(bid) || 0) + n); }
      }
    }
  }
  rows.push({ name, alts, total, books: [...books.entries()].sort((a, b) => b[1] - a[1]) });
}

const md = [];
md.push('# 互见·同术异名候选表（机器初筛，待人勾）');
md.push('');
md.push('> 由 `node gen_yiming.js` 在 31 部正文里逐词计数生成，数字为**出现次数**（不含白话、校记）。');
md.push('> 用途：勾出「确属同一术法而各书异称」的组，我再据此补第三路互见（当前只做了引文互证、同题异书两路）。');
md.push('');
md.push('| 组 | 异称 | 总计 | 分布（书：次数，前五） | 建议 |');
md.push('|---|---|---|---|---|');
for (const r of rows) {
  const top = r.books.slice(0, 5).map(([b, n]) => (BOOKS[b].title || b) + '：' + n).join('、');
  let sug = '可收';
  if (r.total < 6) sug = '样本过少，暂不收';
  else if (r.books.length < 3) sug = '仅一两书，暂不收';
  md.push('| ' + r.name + ' | ' + r.alts.join('／') + ' | ' + r.total + ' | ' + (top || '—') + ' | ' + sug + ' |');
}
md.push('');
md.push('## 勾选办法');
md.push('');
md.push('在上表「建议」列旁打勾（或直接告诉我哪几组要、哪几组不要），我把要的组写进 `gen_hujian.js` 的术语表，');
md.push('按「同组异称所出现的篇两两互见」生成第三路条目，再重跑 `node gen_hujian.js`。');
md.push('');
fs.writeFileSync(path.join(__dirname, '互见_同术异名候选表.md'), md.join('\n'), 'utf8');
console.log('写出 互见_同术异名候选表.md，共 ' + rows.length + ' 组');
for (const r of rows) console.log(r.name + ' ' + r.total + ' / ' + r.books.length + ' 书');
