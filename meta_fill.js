// meta 段数／字数回填与统一口径：node meta_fill.js [--apply]
// 口径：字＝正文汉字数，**不计标点与空白**（全书统一）；段＝paras 段数＋couples 联数
// 保留 meta 中除「N段」「M字」以外的说明文字
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const APPLY = process.argv.includes('--apply');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => +a.match(/-(\d+)\.js$/)[1] - +b.match(/-(\d+)\.js$/)[1]);
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }

const PUNCT = /[，。、；：？！「」『』（）()《》〈〉…—·“”‘’\s\dA-Za-z]/g;
const CN = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
function num2cn(n) {
  if (n === 0) return '〇';
  const s = String(n);
  if (s.length === 1) return CN[+s];
  const unit = ['', '十', '百', '千'];
  let out = '', zero = false;
  for (let i = 0; i < s.length; i++) {
    const d = +s[i], u = unit[s.length - 1 - i];
    if (d === 0) { zero = true; continue; }
    if (zero && out) out += '〇';
    zero = false;
    out += (i === 0 && d === 1 && u === '十') ? '十' : CN[d] + u;
  }
  return out;
}

const plan = [];
let changed = 0, same = 0, noMeta = 0;
const changes = [], mism = [], manual = [];
for (const id of Object.keys(W.__BOOKS)) {
  const b = W.__BOOKS[id];
  if (b.kind === 'verse') continue;   // 韵体书（百字碑）meta 为「五言二十句，一百字」，不按段字数
  for (const c of b.chapters || []) {
    const seg = (c.paras || []).length + (c.couples || []).length;
    if (!seg) continue;
    let chars = 0;
    for (const p of c.paras || []) chars += (p.t || '').replace(PUNCT, '').length;
    for (const cp of c.couples || []) chars += (cp.w || '').replace(PUNCT, '').length;
    const old = c.meta || '';
    if (!old) noMeta++;
    let rest = old
      .replace(/^[〇零一二三四五六七八九十百千\d]+段(　|$)/, '')
      .replace(/^[〇零一二三四五六七八九十百千\d]+字(　|$)/, '')
      .replace(/^　/, '');
    const neu = num2cn(seg) + '段　' + num2cn(chars) + '字' + (rest ? '　' + rest : '');
    // 说明文字里另有一套段/字数（如「上章八段，下章四段」）：段字数仍置最前，原有记数留在说明里并列存疑
    if (/[〇零一二三四五六七八九十百千\d]+[段字]/.test(rest)) { manual.push(id + '/' + c.id); }
    if (neu === old) { same++; continue; }
    changed++;
    const om = old.match(/([〇零一二三四五六七八九十百千\d]+)字/);
    if (om && om[1] !== num2cn(chars)) mism.push(id + '/' + c.id + ' 记' + om[1] + '字→实' + num2cn(chars) + '字');
    if (changes.length < 8) changes.push(id + '/' + c.id + '\n  旧: ' + old.slice(0, 60) + '\n  新: ' + neu.slice(0, 60));
    plan.push({ book: id, chap: c.id, old: old, neu: neu });
  }
}
console.log('人工留办 ' + manual.length + ' 条：' + manual.slice(0,6).join(' | '));console.log('章节 meta 变更 ' + changed + ' 条，原已规范 ' + same + ' 条，原无 meta ' + noMeta + ' 条');
if (changes.length) console.log('\n样例：\n' + changes.join('\n'));
console.log('\n原记字数与新算不符 ' + mism.length + ' 条，前 12 条：\n' + mism.slice(0, 12).join('\n'));
fs.writeFileSync(path.join(__dirname, 'meta_plan.json'), JSON.stringify(plan, null, 1), 'utf8');
console.log('\n计划已写 meta_plan.json（' + plan.length + ' 条），确认后跑 python meta_apply.py');

