// 占位符基线核对：node chk_ph.js
// 正文与白话／校记中的缺字符（□）、圆圈（○）、实心圆（●）、半角问号（?）
// 都是底本残缺或存目的既有序例，此前从未校验：正文增删一字、校记改写一处，
// 这些计数会无声漂移。此处只报「与基线不符」，不判对错；基线本身允许有意更新，
// 但须同时改 占位符基线.txt 并在 R 记录里写明为何变。
// 基线文件格式：{"□":{"t":…,"g":…,"v":…}, …}，t=正文，g=白话，v=校记。
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig\$/;
const all = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = all.filter(f => !/-\d+\.js$/.test(f));
const chunks = all.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
const W = {};
for (const f of base.concat(chunks)) new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W);
const B = W.__BOOKS;

const SYMS = ['□', '○', '●', '?'];
const count = (re, s) => (String(s || '').match(re) || []).length;
const now = {};
for (const s of SYMS) {
  const re = new RegExp(s.replace(/[.*+?^\${}()|[\]\\]/g, '\\$&'), 'g');
  let t = 0, g = 0, v = 0;
  for (const id in B) for (const ch of B[id].chapters) for (const p of (ch.paras || []).concat(ch.couples || [])) {
    t += count(re, p.t || p.w || '');
    g += count(re, p.g || '');
    for (const x of (p.v || [])) v += count(re, x);
  }
  now[s] = { t, g, v };
}
const basePath = path.join(__dirname, '占位符基线.txt');
const txt = JSON.stringify(now, null, 1);
if (!fs.existsSync(basePath)) {
  fs.writeFileSync(basePath, txt + '\n');
  console.log('占位符基线不存在，已按当前数据写入：' + basePath);
  console.log('占位符核对：基线新建（' + SYMS.map(s => s + ' ' + (now[s].t + now[s].g + now[s].v)).join('  ') + '）');
  process.exit(0);
}
const want = JSON.parse(fs.readFileSync(basePath, 'utf8'));
let bad = 0;
for (const s of SYMS) {
  for (const k of ['t', 'g', 'v']) {
    const a = (want[s] || {})[k], b = now[s][k];
    if (a !== b) { bad++; console.log('不符：' + s + ' ' + k + ' 基线 ' + a + ' → 现 ' + b); }
  }
}
const sum = o => SYMS.map(s => s + ' ' + (o[s].t + o[s].g + o[s].v)).join('  ');
console.log('占位符计数：' + sum(now) + '（正文/白话/校记分列见基线文件）');
console.log(bad ? '占位符核对不符 ' + bad + ' 项' : '占位符核对与基线一致');
process.exit(bad ? 1 : 0);
