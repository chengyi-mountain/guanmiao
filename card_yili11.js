// card_yili11.js —— 义理 11 条「正文已改却标 B」逐字证据卡
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, 'data');
const files = fs.readdirSync(DIR).filter(f => f.endsWith('.js'));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const parts = files.filter(f => /-\d+\.js$/.test(f))
  .sort((a, b) => parseInt(a.match(/-(\d+)\.js/)[1]) - parseInt(b.match(/-(\d+)\.js/)[1]));
const W = {};
for (const f of [...base, ...parts]) {
  try { new Function('window', fs.readFileSync(path.join(DIR, f), 'utf8'))(W); } catch (e) {}
}
const BOOKS = W.__BOOKS || {};
const ids = Object.keys(BOOKS);

function getBook(id) {
  if (BOOKS[id]) return BOOKS[id];
  const hit = ids.find(k => k.toLowerCase() === id.toLowerCase());
  return hit ? BOOKS[hit] : null;
}

const SPECS = [
  ['baopuzi', '崇教', '沉沦', ['沈伦', '伦']],
  ['baopuzi', '交际', '衮龙', ['兖龙']],
  ['baopuzi', '任命', '春暄', ['火日皿']],
  ['baopuzi', '任命', '解屩', ['尸彳乔']],
  ['baopuzi', '名实', '王輈', ['王周辇', '王輈']],
  ['baopuzi', '酒诫', '衔杯', ['衔怀']],
  ['baopuzi', '安贫', '藜藿', ['草梨']],
  ['baopuzi', '安贫', '山嵬', ['山罪巍']],
  ['baopuzi', '喻蔽', '不觉', ['水觉']],
  ['lingshu', '营气', '䪼', ['出页']],
  ['zuowang', '得道', '惭', ['暂']],
];

console.log('书 id 一览：' + ids.join(', '));
console.log('');

for (const [bid, chSub, nowForm, olds] of SPECS) {
  const book = getBook(bid);
  console.log('==== ' + bid + ' · ' + chSub + ' · 新形「' + nowForm + '」 ====');
  if (!book) { console.log('  [未找到书 ' + bid + ']'); continue; }
  // 全书内旧形计数
  let all = '';
  for (const ch of book.chapters || []) {
    for (const it of (ch.paras || [])) all += it.t || '';
    for (const it of (ch.couples || [])) all += it.w || '';
  }
  for (const o of olds) {
    const n = all.split(o).length - 1;
    console.log('  全书旧形「' + o + '」出现 ' + n + ' 次');
  }
  let found = 0;
  for (const ch of book.chapters || []) {
    if (!ch.title || !ch.title.includes(chSub)) continue;
    const items = [...(ch.paras || []).map((x, i) => ['段' + (i + 1), x]),
                   ...(ch.couples || []).map((x, i) => ['对' + (i + 1), x])];
    for (const [tag, it] of items) {
      const body = it.t || it.w || '';
      const at = body.indexOf(nowForm);
      if (at < 0) continue;
      found++;
      const ctx = body.slice(Math.max(0, at - 22), at + nowForm.length + 22);
      console.log('  ' + tag + ' 正文…' + ctx + '…');
      for (const v of (it.v || [])) console.log('     校记：' + v.slice(0, 240));
    }
  }
  if (!found) console.log('  [本篇正文未见新形]');
  console.log('');
}
