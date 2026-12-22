// 协纪表体自洽校验：node chk_xj_biao.js
// 只读 data/xieji-biao.js，核表名取影印原字、行轴位数、列数与格数一致、格值字类、待录申报、版心与页序分列。
const fs = require('fs');
const path = require('path');

const W = {};
new Function('window', fs.readFileSync(path.join(__dirname, 'data', 'xieji-biao.js'), 'utf8'))(W);
const B = W.__XJ_BIAO;
if (!B || !Array.isArray(B.tables)) { console.log('FAIL 表体文件未取到 __XJ_BIAO'); process.exit(1); }

const GAN = '甲乙丙丁戊己庚辛壬癸';
const ZHI = '子丑寅卯辰巳午未申酉戌亥';
const GUA = '乾坤震巽坎離艮兌';
const isGan = s => s.length === 1 && GAN.includes(s);
const isZhi = s => s.length === 1 && ZHI.includes(s);
const isGua = s => s.length === 1 && GUA.includes(s);
const isPair = s => s.length === 2 && isGan(s[0]) && isGua(s[1]);
// 第 5 类：卦对（两字皆八卦名）。只用于 xj9-t2「陰府太歲」列，不核配对、不设常量、不推广。
const isGuaPair = s => s.length === 2 && isGua(s[0]) && isGua(s[1]);
const GUA_PAIR_SCOPE = { 'xj9-t2': ['陰府太歲'] };
// 整理本／简体写法：表名须用影印原字，不得出现
const SIMP = ['随', '岁', '从', '阴', '贵', '禄', '败', '纳', '变', '顺', '书', '纪', '钦', '协', '论'];

// 起例自校：五列常量（依立成起例，独立于影印取值，专防「合法支名但不合起例」）
const RULE = {
  '歲德': { 甲:'甲', 乙:'庚', 丙:'丙', 丁:'壬', 戊:'戊', 己:'甲', 庚:'庚', 辛:'丙', 壬:'壬', 癸:'戊' },
  '歲德合': { 甲:'己', 乙:'乙', 丙:'辛', 丁:'丁', 戊:'癸', 己:'己', 庚:'乙', 辛:'辛', 壬:'丁', 癸:'癸' },
  '歲祿': { 甲:'寅', 乙:'卯', 丙:'巳', 丁:'午', 戊:'巳', 己:'午', 庚:'申', 辛:'酉', 壬:'亥', 癸:'子' },
  '陽貴': { 甲:'未', 乙:'申', 丙:'酉', 丁:'亥', 戊:'丑', 己:'子', 庚:'丑', 辛:'寅', 壬:'卯', 癸:'巳' },
  '陰貴': { 甲:'丑', 乙:'子', 丙:'亥', 丁:'酉', 戊:'未', 己:'申', 庚:'未', 辛:'午', 壬:'巳', 癸:'卯' }
};
let ruleCols = 0, ruleCells = 0;

let fail = 0;
const bad = (m) => { console.log('FAIL ' + m); fail++; };

const ids = new Set();
let tbls = 0, cells = 0, filled = 0, pend = 0;

for (const t of B.tables) {
  tbls++;
  if (!t.id) bad('表缺 id');
  if (ids.has(t.id)) bad('表 id 重复：' + t.id);
  ids.add(t.id);

  if (!t.title) bad(t.id + ' 缺表名');
  for (const s of SIMP) if (String(t.title).includes(s)) bad(t.id + ' 表名含简体整理本写法「' + s + '」');

  const want = t.row_axis === '歲干' ? 10 : t.row_axis === '歲支' ? 12 : null;
  if (!want) bad(t.id + ' 行轴非常见轴位：' + t.row_axis);
  const axisSet = t.row_axis === '歲干' ? GAN : ZHI;
  if (!Array.isArray(t.row_labels) || t.row_labels.length !== want) bad(t.id + ' 行轴位数不等于 ' + want);
  else {
    for (const l of t.row_labels) if (!axisSet.includes(l)) bad(t.id + ' 行轴字不在十干／十二支：' + l);
    if (t.row_labels.join('') !== axisSet) bad(t.id + ' 行轴未按本序排（' + t.row_labels.join('') + '）');
  }

  if (!Array.isArray(t.cols) || !t.cols.length) bad(t.id + ' 缺列头');
  else if (new Set(t.cols).size !== t.cols.length) bad(t.id + ' 列头重复');

  if (!t.banxin) bad(t.id + ' 缺版心题名');
  else if (!String(t.banxin).startsWith('欽定協紀辨方書')) bad(t.id + ' 版心题名不合底本：' + t.banxin);
  if ((t.banxin_ye === null || t.banxin_ye === undefined) && !t.banxin_note) bad(t.id + ' 叶码未录而无说明');
  if (typeof t.pdf_page !== 'number') bad(t.id + ' 缺 PDF 页序');


  // 起例自校：只核十干行、只核已录格，金神不在常量表内
  if (t.row_axis === '歲干' && Array.isArray(t.rows)) {
    t.cols.forEach((col, ci) => {
      const map = RULE[col];
      if (!map) return;
      ruleCols++;
      for (const r of t.rows) {
        const v = r.cells ? r.cells[ci] : null;
        if (v === null || v === '') continue;
        if (map[r.axis] !== v) bad(t.id + ' 行 ' + r.axis + ' 列 ' + col + ' 格值 ' + v + ' 不合起例（应为 ' + map[r.axis] + '）');
        ruleCells++;
      }
    });
  }

  if (!Array.isArray(t.rows)) continue; // 结构已录、格未录的表

  if (t.rows.length !== t.row_labels.length) bad(t.id + ' 行数 ' + t.rows.length + ' 不等于轴位 ' + t.row_labels.length);
  t.rows.forEach((r, ri) => {
    if (r.axis !== t.row_labels[ri]) bad(t.id + ' 第 ' + (ri + 1) + ' 行轴字与轴位序不合：' + r.axis);
    if (!Array.isArray(r.cells) || r.cells.length !== t.cols.length) { bad(t.id + ' 行 ' + r.axis + ' 格数不等于列数'); return; }
    r.pending = r.pending || [];
    r.cells.forEach((v, i) => {
      cells++;
      const col = t.cols[i];
      if (v === null || v === '') {
        pend++;
        if (!r.pending.includes(col)) bad(t.id + ' 行 ' + r.axis + ' 列 ' + col + ' 空格未申报待录');
      } else {
        filled++;
        const scoped = (GUA_PAIR_SCOPE[t.id] || []).indexOf(col) >= 0;
        if (!(isGan(v) || isZhi(v) || isGua(v) || isPair(v) || (scoped && isGuaPair(v)))) bad(t.id + ' 行 ' + r.axis + ' 列 ' + col + ' 格值字类不合：' + v);
        if (!scoped && isGuaPair(v) && !isPair(v)) bad(t.id + ' 行 ' + r.axis + ' 列 ' + col + ' 卦对越界（该字类只许陰府太歲列）：' + v);
        if (r.pending.includes(col)) bad(t.id + ' 行 ' + r.axis + ' 列 ' + col + ' 已录却仍列待录');
      }
    });
  });
}

if (fail) { console.log('表体自洽未通过（' + fail + ' 项）'); process.exit(1); }
console.log('起例自校 ' + ruleCols + ' 列 ' + ruleCells + ' 格');
console.log('表体自洽 ' + tbls + ' 表 ' + cells + ' 格（已录 ' + filled + '／待录 ' + pend + '）');
console.log('表体自洽全部通过');
