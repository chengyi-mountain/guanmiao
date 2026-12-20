// 总目核对：node chk_zongmu.js
// 1) 31 条书头行：篇数／字数（码点计）／校记条数 三项与 data 实算比对；
// 2) 篇行：凡「- N. 篇名　〔段〕　字数」者，逐行按序比对篇名与篇文字数（942 行）；
//    篇名归一后须相等，或总目用节名而数据名为其延伸（协纪「十干」对「十干　十二支　十二律　二十八舍」两例，记此豁免）；
// 汉字数字篇行（协纪辨方书等）由 num() 解析后同样比对；解析器只支持整数、无小数、无「约」字。
const fs = require('fs');
const path = require('path');
const cp = s => [...String(s)].length;
const DIG = { 零: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
function num(raw) {
  const s = raw.replace(/,/g, '');
  if (/^\d+$/.test(s)) return Number(s);
  let total = 0, sec = 0, cur = 0;
  for (const ch of s) {
    if (ch in DIG) cur = DIG[ch];
    else if (ch === '十' || ch === '百' || ch === '千') {
      const u = ch === '十' ? 10 : ch === '百' ? 100 : 1000;
      sec += (cur || 1) * u; cur = 0;
    } else if (ch === '万') { total += (sec + cur) * 10000; sec = 0; cur = 0; }
    else if (ch === '亿') { total = (total + sec + cur) * 1e8; sec = 0; cur = 0; }
    else return NaN;
  }
  return total + sec + cur;
}
const dir = path.join(__dirname, 'data');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !f.includes('hujian') && !f.endsWith('.bak'))
  .sort((a, b) => (a.includes('-') ? 1 : 0) - (b.includes('-') ? 1 : 0) || a.localeCompare(b));
global.window = {};
for (const f of files) { try { eval(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { console.log('LOADFAIL ' + f + ' ' + e.message); } }
const B = window.__BOOKS;
const md = fs.readFileSync(path.join(__dirname, '总目.md'), 'utf8').split('\n');
const alias = { 黄帝阴符经: 'yinfujing', 阴符经: 'yinfujing', 清静经: 'qingjing', 太上老君说常清静经: 'qingjing', '黄帝内经（素问）': 'neijing', '黄帝内经·素问': 'neijing' };
const byTitle = {}; for (const id in B) byTitle[B[id].title] = id;
const bodyOf = c => (c.couples ? c.couples.map(x => x.w).join('') : (c.paras ? c.paras.map(p => p.t || '').join('') : (c.t || '')));
const vOf = c => (c.couples ? c.couples.flatMap(x => x.v || []) : (c.paras ? c.paras.flatMap(p => p.v || []) : (c.v || [])));

// 篇名归一：抹去「第N章」「章」与书名点、空位，使「道可道章（第1章）」与「第1章 道可道」同类可比
const nrm = s => String(s).replace(/第[0-9〇一二三四五六七八九十百千]+章/g, '').replace(/第[0-9〇一二三四五六七八九十百千]+$/, '').replace(/[（(]\s*[)）]/g, '').replace(/[\s　·]/g, '').replace(/章$/, '').trim();
const titleOk = (docN, realT) => nrm(docN) === nrm(realT) || nrm(realT).startsWith(nrm(docN));
let book = null, idx = 0, rows = 0, head = 0, fail = 0;
for (const l of md) {
  const h = l.match(/\*\*(\d+)\. ([^*]+)\*\*｜.*?([\d,]+) (篇|目|章)／([\d,]+) 字／校记 ([\d,]+) 条/);
  if (h) {
    const nm = h[2].trim(); book = byTitle[nm] || alias[nm] || null; idx = 0;
    if (!book) { console.log('FAIL 书未识 ' + nm); fail++; continue; }
    const b = B[book]; const chs = b.chapters;
    const n = chs.reduce((s, c) => s + cp(bodyOf(c)), 0);
    const v = chs.reduce((s, c) => s + vOf(c).filter(x => typeof x === 'string').length, 0);
    const wantN = Number(h[3].replace(/,/g, '')), wantC = Number(h[5].replace(/,/g, '')), wantV = Number(h[6].replace(/,/g, ''));
    const unit = h[4];
    let ok = true;
    // 协纪辨方书：总目按「目」计 314，其中表体诸目未入卷，data 实存 344 章（差额见《未做与待访清单》§一）
    const skipN = (book === 'xieji');
    if (!skipN && chs.length !== wantN) { console.log('FAIL 篇数 ' + nm + ' 总目' + wantN + ' 实' + chs.length); ok = false; }
    if (n !== wantC) { console.log('FAIL 字数 ' + nm + ' 总目' + wantC + ' 实' + n); ok = false; }
    if (v !== wantV) { console.log('FAIL 校记 ' + nm + ' 总目' + wantV + ' 实' + v); ok = false; }
    if (ok) head++; else fail++;
    continue;
  }
  if (l.startsWith('#') || (l.startsWith('**') && !h)) { book = null; continue; }
  if (!book || !l.startsWith('- ') || !/^- \d+\. /.test(l)) continue;
  // 篇行取字数：行内「　N 字」或「　汉字数 字」，其后再有「N 条校记」亦可
  const wm = l.match(/　([\d,一二三四五六七八九十百千万亿零]+)\s*字(?:　|$)/);
  const vm = l.match(/([\d,]+) 条校记/);
  const dm = l.match(/　([\d,一二三四五六七八九十百千零]+)段(?:　|$)/);
  if (!wm && !vm && !dm) continue;
  rows++;
  const c = B[book].chapters[idx];
  if (!c) { console.log('FAIL 篇行超出 ' + book + ' 第' + (idx + 1)); fail++; continue; }
  const nm = l.match(/^- \d+\. (.*?)(?:　|$)/)[1].trim();
  if (!titleOk(nm, c.title)) { console.log('FAIL 篇名 ' + book + ' 第' + (idx + 1) + '篇 总目「' + nm + '」实「' + c.title + '」'); fail++; }
  if (wm) {
    const doc = num(wm[1]), real = cp(bodyOf(c));
    if (Number.isNaN(doc)) { console.log('FAIL 篇行字数无法解析 ' + book + ' 「' + wm[1] + '」'); fail++; }
    else if (doc !== real) { console.log('FAIL 篇行字数 ' + book + ' 第' + (idx + 1) + '篇 ' + c.title + ' 总目' + doc + ' 实' + real); fail++; }
  }
  if (vm) {
    const wantV = Number(vm[1].replace(/,/g, '')), realV = vOf(c).filter(x => typeof x === 'string').length;
    if (wantV !== realV) { console.log('FAIL 篇行校记 ' + book + ' 第' + (idx + 1) + '篇 ' + c.title + ' 总目' + wantV + ' 实' + realV); fail++; }
  }
  if (dm && Array.isArray(c.paras)) {
    const wantD = num(dm[1]);
    if (!Number.isNaN(wantD) && wantD !== c.paras.length) { console.log('FAIL 篇行段数 ' + book + ' 第' + (idx + 1) + '篇 ' + c.title + ' 总目' + wantD + ' 实' + c.paras.length); fail++; }
  }
  idx++;
}
// 3) index.html 的 BOOKS 表与 data 书元一致（id 一一对应；书名允许短名；kind 中 form 为界面分组标签，其余须同）
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const bseg = html.slice(html.indexOf('var BOOKS = ['), html.indexOf('];', html.indexOf('var BOOKS = [')));
const ents = [...bseg.matchAll(/id:"([^"]+)",\s*title:"([^"]+)",[\s\S]*?kind:"([^"]+)"/g)];
let metaBad = 0;
if (ents.length !== 31 || !(31 === Object.keys(B).length)) { console.log('FAIL BOOKS 条目数 ' + ents.length + '／data 书数 ' + Object.keys(B).length); metaBad++; }
for (const [, id, title, kind] of ents) {
  const b = B[id];
  if (!b) { console.log('FAIL BOOKS 有 data 无此书：' + id); metaBad++; continue; }
  const dt = b.title || '';
  if (!(dt === title || dt.includes(title))) { console.log('FAIL 书名 ' + id + ' 界面「' + title + '」数据「' + dt + '」'); metaBad++; }
  if (kind !== 'form' && kind !== b.kind) { console.log('FAIL kind ' + id + ' 界面「' + kind + '」数据「' + b.kind + '」'); metaBad++; }
}
for (const id in B) if (!ents.some(e => e[1] === id)) { console.log('FAIL data 有书界面无：' + id); metaBad++; }
console.log('书元核对：31 条 BOOKS ↔ data，失败 ' + metaBad + ' 项');
console.log('书头行 ' + head + '/31 通过，篇行 ' + rows + ' 行比对，失败 ' + fail + ' 项');
console.log((fail || metaBad) ? '总目核对未通过' : '总目核对全部通过');
process.exit((fail || metaBad) ? 1 : 0);
