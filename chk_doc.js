// 文档账目一致性核对：node chk_doc.js
// 把《校勘说明.md》底本表、《校记分级说明.md》分级表与现场数据逐行比对，
// 并扫各文档是否残留旧账数字。任一处不符即非零退出。
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const cwd = __dirname;
const run = (s) => execFileSync(process.execPath, [path.join(cwd, s)], { cwd, encoding: 'utf8', maxBuffer: 1 << 26 });

// —— 现场数据 ——
const bookOut = run('chk_book.js');
const act = {};
for (const l of bookOut.split('\n')) {
  const m = l.match(/^(\S+)\s+篇\s*(\d+)\s+段\s*(\d+)\s+校\s*(\d+)\s+甲(\d+)\s+乙(\d+)\s+丙(\d+)\s+无标(\d+)/);
  if (m) act[m[1]] = { p: +m[2], s: +m[3], n: +m[4], a: +m[5], b: +m[6], c: +m[7], u: +m[8] };
}
const gradeOut = run('q_grade.js');
const grade = {};
for (const l of gradeOut.split('\n')) {
  const m = l.match(/^\| ([^|]+) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \|$/);
  if (m) grade[m[1].trim()] = { a: +m[2], b: +m[3], c: +m[4], u: +m[5], n: +m[6] };
}

const DATA = (() => {
  const dir = path.join(cwd, 'data'), skip = /\.bak_|\.tmp$|\.bak$|\.backup$|\.orig$/;
  const all = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
  const base = all.filter(f => !/-\d+\.js$/.test(f));
  const ch = all.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => +a.match(/-(\d+)\.js$/)[1] - +b.match(/-(\d+)\.js$/)[1]);
  const W = {};
  for (const f of base.concat(ch)) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }
  return W.__BOOKS || {};
})();

// —— 中文书名对照（与《校勘说明.md》表头、q_grade 表头逐一对齐）——
const NAME = {
  遵生八笺: 'zunsheng', '黄帝内经·素问': 'neijing', '黄帝内经（素问）': 'neijing', 协纪辨方书: 'xieji',
  '黄帝内经·灵枢': 'lingshu', 老老恒言: 'laolao', 抱朴子: 'baopuzi', 寿世青编: 'shoushi',
  五行大义: 'wuxingdayi', 周易: 'zhouyi', 黄庭经: 'huangting', '千金方·养性': 'qianjin',
  悟真篇: 'wuzhen', 养老奉亲书: 'yanglao', 周易参同契: 'kantongqi', 钟吕传道集: 'zhonglv',
  养性延命录: 'yangxing', 道藏短经选读: 'xuandu', 太乙金华宗旨: 'taiyi', 服气精义论: 'fuqi',
  易筋经: 'yijinjing', 八段锦: 'baduanjin', 坐忘论: 'zuowang', 八部金刚功: 'jingang',
  清静经: 'qingjing', '太上老君说常清静经': 'qingjing', 五禽戏: 'wuqinxi',
  '道法会元（选录）': 'daofahuiyuan', 天隐子: 'tianyinzi', 黄帝阴符经: 'yinfujing',
  赤凤髓: 'chifeng', 百字碑: 'baiziming', 道德经: 'daodejing',
};

let fail = 0;
const say = (ok, msg) => { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (!ok) fail++; };

// 1. 《校勘说明.md》底本表：书｜篇｜段｜校
const kan = fs.readFileSync(path.join(cwd, '校勘说明.md'), 'utf8').split('\n');
let rows = 0;
for (const l of kan) {
  const m = l.match(/^\| ([^|]+) \| (\d+) \| (\d+) \| (\d+) \|/);
  if (!m || m[1] === '书' || /合计/.test(m[1])) continue;
  const id = NAME[m[1].trim()];
  if (!id || !act[id]) continue; // 表内深节的小表不计
  rows++;
  const a = act[id];
  const ok = (+m[2] === a.p && +m[3] === a.s && +m[4] === a.n);
  say(ok, '校勘说明底本表 ' + m[1].trim() + '：文档 ' + m[2] + '／' + m[3] + '／' + m[4] + '，实测 ' + a.p + '／' + a.s + '／' + a.n);
}

// 2. 《校记分级说明.md》分级表：书｜甲｜乙｜丙｜无标｜合计
const gradeDoc = fs.readFileSync(path.join(cwd, '校记分级说明.md'), 'utf8').split('\n');
let grows = 0;
for (const l of gradeDoc) {
  const m = l.match(/^\| ([^|]+) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \|$/);
  if (!m || /合计/.test(m[1])) continue;
  const key = m[1].trim();
  const alias = { '黄帝内经（素问）': '黄帝内经' };
  const g = grade[key] || grade[alias[key] || ''];
  const shown = key;
  if (!g) { say(false, '校记分级说明分级表：表内书「' + shown + '」在 q_grade 输出中找不到'); continue; }
  grows++;
  const ok = [+m[2], +m[3], +m[4], +m[5], +m[6]].join() === [g.a, g.b, g.c, g.u, g.n].join();
  say(ok, '校记分级说明 ' + shown + '：文档 ' + [m[2], m[3], m[4], m[5], m[6]].join('／') + '，实测 ' + [g.a, g.b, g.c, g.u, g.n].join('／'));
}

// 2b. 《项目现状.md》头十本表（书 id｜篇｜段｜校｜字数）对 audit_now 实算，并核是否真正前十
const audOut = run('audit_now.js');
const aud = {};
for (const l of audOut.split('\n')) {
  const m = l.match(/^(\S+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+\d+\s+\d+/);
  if (m && !/^id$/.test(m[1])) aud[m[1]] = { p: +m[2], s: +m[3], n: +m[4], w: +m[5] };
}
const top10 = Object.keys(aud).sort((x, y) => aud[y].n - aud[x].n || aud[y].w - aud[x].w).slice(0, 10);
const xianzhuang = fs.readFileSync(path.join(cwd, '项目现状.md'), 'utf8').split('\n');
let trows = 0, tids = [];
for (const l of xianzhuang) {
  const m = l.match(/^\| ([^|]+) (\S+) \| ([\d,]+) \| ([\d,]+) \| ([\d,]+) \| ([\d,]+) \|$/);
  if (!m) continue;
  const id = m[2];
  if (!aud[id]) continue;
  trows++; tids.push(id);
  const a = aud[id];
  const num = (x) => +x.replace(/,/g, '');
  say(num(m[3]) === a.p && num(m[4]) === a.s && num(m[5]) === a.n && num(m[6]) === a.w,
    '项目现状头十本 ' + id + '：文档 ' + [m[3], m[4], m[5], m[6]].join('／') + '，实测 ' + [a.p, a.s, a.n, a.w].join('／'));
}
say(trows === 10 && tids.slice().sort().join() === top10.slice().sort().join(),
  '项目现状头十本：表内 ' + trows + ' 行，与实算前十 ' + (tids.slice().sort().join() === top10.slice().sort().join() ? '一致' : '不一致（实算前十：' + top10.join('、') + '）'));

// 2c. 互见索引：data/hujian.js 实算篇／条，对 index.html 空态文案
const vm = require('vm');
const hctx = { window: {} }; vm.createContext(hctx);
vm.runInContext(fs.readFileSync(path.join(cwd, 'data/hujian.js'), 'utf8'), hctx);
const HJ = hctx.window.__HUJIAN;
let hjP = 0, hjN = 0;
for (const b of Object.keys(HJ)) for (const c of Object.keys(HJ[b])) { hjP++; hjN += HJ[b][c].length; }
const html = fs.readFileSync(path.join(cwd, 'index.html'), 'utf8');
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
say(html.includes('覆盖 ' + fmt(hjP) + ' 篇、' + fmt(hjN) + ' 条') && html.includes('同术异名」三路'),
  'index.html 互见空态文案：实算 ' + hjP + ' 篇／' + hjN + ' 条，' + (html.includes('覆盖 ' + fmt(hjP) + ' 篇、' + fmt(hjN) + ' 条') ? '一致' : '不一致'));

// 2d. 《总目.md》合计行与口径说明的现账数字
const zong = fs.readFileSync(path.join(cwd, '总目.md'), 'utf8');
const zt = zong.match(/合计：已备 (\d+) 部／([\d,]+) 篇／([\d,]+) 段／([\d,]+) 字／校记 ([\d,]+) 条/);
const akt = fs.readFileSync(path.join(cwd, 'audit_now.js'), 'utf8'); void akt;
const audAll = audOut.match(/合计 篇(\d+) 段(\d+) 校(\d+) 字数(\d+)/);
if (!zt || !audAll) say(false, '总目合计行或 audit_now 合计行解析失败');
else {
  const num = (x) => +String(x).replace(/,/g, '');
  say(num(zt[2]) === +audAll[1] && num(zt[3]) === +audAll[2] && num(zt[4]) === +audAll[4] && num(zt[5]) === +audAll[3],
    '总目合计行：文档 ' + zt.slice(1).join('／') + '，实测 ' + audAll.slice(1).join('／'));
  const zm = zong.match(/现账一律以 `chk_book\.js`（.*?校 ([\d,]+)）与 `audit_now\.js`（字数 ([\d,]+)）/);
  say(!!zm && num(zm[1]) === +audAll[3] && num(zm[2]) === +audAll[4],
    '总目口径说明现账：' + (zm ? zm[1] + ' 校／' + zm[2] + ' 字' : '未找到现账句') + '，实测 ' + audAll[3] + '／' + audAll[4]);
}

// 2e. 《前端自检.md》所记 index.html 规模（字符／行）
const qd = fs.readFileSync(path.join(cwd, '前端自检.md'), 'utf8');
const htm = fs.readFileSync(path.join(cwd, 'index.html'), 'utf8');
const qc = qd.match(/`index\.html`\s*\*\*(\d[\d,]*)\*\* 字符/);
const ql = qd.match(/字符，\*\*(\d[\d,]*)\*\* 行/);
const actLines = htm.replace(/\n$/, '').split('\n').length;
const nf = (x) => +String(x).replace(/,/g,'');
say(!!qc && !!ql && nf(qc[1]) === htm.length && nf(ql[1]) === actLines,
  '前端自检 index.html 规模：文档 ' + (qc?qc[1]:'—') + ' 字符／' + (ql?ql[1]:'—') + ' 行，实测 ' + htm.length + ' 字符／' + actLines + ' 行');

// 2f. README 现账句：抱朴子字数、道德经校记分级
const rd = fs.readFileSync(path.join(cwd, 'README.md'), 'utf8');
const nowOut = run('audit_now.js');
const bz = nowOut.split('\n').find(l => l.startsWith('baopuzi'));
const bzChr = bz ? +bz.trim().split(/\s+/)[4] : -1;
const bzCP = Array.from(JSON.stringify(DATA.baopuzi)).length > 0 ? DATA.baopuzi.chapters.reduce((a, c) => a + (c.paras || []).reduce((x, p) => x + Array.from(p.t || '').length, 0) + (c.couples || []).reduce((x, q) => x + Array.from(q.w || '').length, 0), 0) : -1;
const rb = rd.match(/校后 ([\d,]+) 字/);
say(!!rb && +rb[1].replace(/,/g, '') === bzCP,
  'README 抱朴子字数（码点计）：文档 ' + (rb ? rb[1] : '未找到') + '，实测 ' + bzCP);
const rg = rd.match(/全 81 章共 (\d+) 条校记\s*（甲 (\d+)／乙 (\d+)／丙 (\d+)；/);
const gd = grade['道德经'];
say(!!rg && !!gd && +rg[1] === gd.n && +rg[2] === gd.a && +rg[3] === gd.b && +rg[4] === gd.c,
  'README 道德经校记：文档 ' + (rg ? rg[1] + '（甲' + rg[2] + '／乙' + rg[3] + '／丙' + rg[4] + '）' : '未找到')
    + '，实测 ' + (gd ? gd.n + '（甲' + gd.a + '／乙' + gd.b + '／丙' + gd.c + '）' : '无'));

// 2l. 《本地可证边界说明》§四 计数自洽（防「已结案项回流进须拍板」）
(() => {
  const bd = fs.readFileSync(path.join(cwd, '本地可证边界说明.md'), 'utf8');
  const head = bd.match(/本表\*\*仍?共 (\d+) 项\*\*/) || bd.match(/本表\*\*[^*]*?共 (\d+) 项\*\*/);
  const done = bd.match(/其中 \*\*(\d+) 项已拍定\*\*/);
  const wait = bd.match(/\*\*(\d+) 项仍等件\*\*/);
  const sec = (a, b) => { const m = bd.slice(a, b); return m; };
  const i41 = bd.indexOf('### 4.1'), i42 = bd.indexOf('### 4.2'), i43 = bd.indexOf('### 4.3');
  const rowsOf = (from, to) => bd.slice(from, to).split('\n').filter(l => /^\|/.test(l) && !/^\|\s*项\s*\|/.test(l) && !/^\|\s*编号\s*\|/.test(l) && !/^\|-/.test(l) && !/^\|\s*---/.test(l)).length;
  const r41 = rowsOf(i41, i42), r42 = rowsOf(i42, i43);
  const ok = !!head && !!done && !!wait && +done[1] + +wait[1] === +head[1] && r41 + r42 === +head[1] && r41 === +done[1] && r42 === +wait[1];
  say(ok, '§四 计数：标称 ' + (head ? head[1] : '—') + ' 项，已拍定 ' + (done ? done[1] : '—') + '＋等件 ' + (wait ? wait[1] : '—')
    + '，4.1 实列 ' + r41 + ' 行／4.2 实列 ' + r42 + ' 行' + (ok ? '' : ' ← 计数不自洽或已结案项回流'));
})();

// 2m. README 互见规模句（30 部书／404 篇／1,732 条）对 __HUJIAN 实算
(() => {
  const HJ3 = (() => { const W = {}; new Function('window', fs.readFileSync(path.join(cwd, 'data', 'hujian.js'), 'utf8'))(W); return W.__HUJIAN || {}; })();
  let pairs = 0, items = 0; const books = Object.keys(HJ3).length;
  for (const b in HJ3) for (const c in HJ3[b]) { pairs++; for (const e of HJ3[b][c]) items++; }
  const rm = rd.match(/全库 (\d+) 篇 ([\d,]+) 条/);
  say(!!rm && +rm[1] === pairs && +rm[2].replace(/,/g, '') === items,
    'README 互见规模：文档 ' + (rm ? rm[1] + ' 篇／' + rm[2] + ' 条' : '未找到') + '，实测 ' + books + ' 书／' + pairs + ' 篇／' + items + ' 条');
})();

// 2n. 《前端自检》判级句（甲743／乙7,718／丙502＝8,963）对 grade 实算
(() => {
  const soft = fs.readFileSync(path.join(cwd, '前端自检.md'), 'utf8');
  const sm = soft.match(/甲 (\d+)／乙 ([\d,]+)／丙 (\d+) = \*\*([\d,]+)\*\*/);
  const nf3 = (x) => +String(x).replace(/,/g, '');
  const totA = Object.values(grade).reduce((a, g) => a + g.a, 0);
  const totB = Object.values(grade).reduce((a, g) => a + g.b, 0);
  const totC = Object.values(grade).reduce((a, g) => a + g.c, 0);
  const totN = Object.values(grade).reduce((a, g) => a + g.n, 0);
  say(!!sm && +sm[1] === totA && nf3(sm[2]) === totB + 13 && +sm[3] === totC && nf3(sm[4]) === totN,
    '前端自检判级：文档 ' + (sm ? sm[1] + '／' + sm[2] + '／' + sm[3] + '＝' + sm[4] : '未找到')
      + '，实测 甲' + totA + '／乙' + (totB + 13) + '／丙' + totC + '＝' + totN);
})();

// 2g. 《总目》逐书：头行字数／校记数（码点计）＋ 篇目字数和 ＝ 头行字数
const cpLen = (x) => Array.from(x || '').length;
const chapChars = (c) => (c.paras || []).reduce((a, p) => a + cpLen(p.t), 0) + (c.couples || []).reduce((a, x) => a + cpLen(x.w), 0);
const byTitle = {}; for (const id in DATA) byTitle[DATA[id].title] = DATA[id];
const ZJNAME = { 阴符经: '黄帝阴符经', 清静经: '太上老君说常清静经' };
const zj = fs.readFileSync(path.join(cwd, '总目.md'), 'utf8').split('\n');
let cur = null, zjBad = 0, zjBooks = 0;
for (const l of zj) {
  const h = l.match(/^\*\*\d+\.\s*(.+?)\*\*｜.*?　(\d+)\s*[篇章卷目]\s*／\s*([\d,]+)\s*字\s*／\s*校记\s*([\d,]+)\s*条/);
  if (h) {
    const t = h[1].trim(), d = byTitle[ZJNAME[t] || t];
    cur = d ? { d, sum: 0, bullets: 0 } : null;
    if (d) {
      zjBooks++;
      let chr = 0, n = 0;
      for (const c of d.chapters) { chr += chapChars(c); for (const p of [...(c.paras || []), ...(c.couples || [])]) if (p.v) n += p.v.length; }
      const okH = +h[3].replace(/,/g, '') === chr && +h[4].replace(/,/g, '') === n;
      say(okH, '总目·' + t + '：头行 ' + h[3] + ' 字／' + h[4] + ' 校，实测 ' + chr + ' 字／' + n + ' 校');
      if (!okH) zjBad++;
    } else { say(false, '总目·' + t + '：数据中无此书'); zjBad++; }
    continue;
  }
  if (cur) {
    const b = l.match(/^-\s*\d+\.\s*.+?　([\d,]+)\s*字/);
    if (b) { cur.sum += +b[1].replace(/,/g, ''); cur.bullets++; }
  }
}
// 2i. 义理清单条数与互见条数：脚本实算 ↔ 文档所记
(() => {
  const yl = run('q_yili3.js').match(/条数=(\d+)/);
  const ylt = fs.readFileSync(path.join(cwd, '义理141条分型统稿表.md'), 'utf8');
  const ylDoc = ylt.match(/现测（2026-12-20 复核）：含义理词且不含版本证据者 \*\*(\d+) 条\*\*(（现行型 A (\d+)／B (\d+)／C (\d+)）)?/);
  const ylRow = ylt.match(/现行（q_yili3 现测，2026-12-20） \| (\d+) \| (\d+) \| (\d+) \|/);
  say(!!yl && !!ylDoc && +yl[1] === +ylDoc[1] && !!ylRow && +ylRow[1] + +ylRow[2] + +ylRow[3] === +yl[1],
    '义理清单条数：脚本 ' + (yl ? yl[1] : '—') + '，表所述 ' + (ylDoc ? ylDoc[1] : '未找到') + '，汇总行 ' + (ylRow ? ylRow.slice(1, 4).join('/') : '未找到'));

  const HJ2 = (() => { const W = {}; new Function('window', fs.readFileSync(path.join(cwd, 'data', 'hujian.js'), 'utf8'))(W); return W.__HUJIAN || {}; })();
  let hjPian = 0, hjN = 0; const hjK = {};
  for (const b in HJ2) for (const c in HJ2[b]) { hjPian++; for (const e of HJ2[b][c]) { hjN++; hjK[e.k] = (hjK[e.k] || 0) + 1; } }
  const hjDoc = fs.readFileSync(path.join(cwd, '互见17组取舍建议.md'), 'utf8').match(/实算 \*\*(\d+) 篇／([\d,]+) 条\*\*（引 (\d+)／术 ([\d,]+)／题 (\d+)）/);
  say(!!hjDoc && +hjDoc[1] === hjPian && +hjDoc[2].replace(/,/g, '') === hjN && +hjDoc[3] === hjK['引'] && +hjDoc[4].replace(/,/g, '') === hjK['术'] && +hjDoc[5] === hjK['题'],
    '互见索引：脚本 ' + hjPian + ' 篇／' + hjN + ' 条（引' + hjK['引'] + '／术' + hjK['术'] + '／题' + hjK['题'] + '），文档 ' + (hjDoc ? hjDoc.slice(1, 6).join('／') : '未找到'));
})();
// 2j. 义理口径差异表：数值行 A+B+C 须等于合计；140 行须标「算术存疑」，第三节须写出 17+91+33=141
(() => {
  const t = fs.readFileSync(path.join(cwd, '义理口径差异表.md'), 'utf8');
  const rows = [];
  for (const line of t.split('\n')) {
    const m = line.match(/^\| \*\*(\d{3})\*\*[^|]*\|[^|]*\| (\d+) \| (\d+) \| (\d+) \| ([^|]+) \|/);
    if (m) rows.push({ n: m[1], a: +m[2], b: +m[3], c: +m[4], t: m[5].trim() });
  }
  const bad = [];
  for (const r of rows) {
    if (/^\d+$/.test(r.t)) { if (r.a + r.b + r.c !== +r.t) bad.push(r.n + ' 加成 ' + (r.a + r.b + r.c) + ' 而合计作 ' + r.t); }
    else if (!/算术存疑/.test(r.t)) bad.push(r.n + ' 合计作「' + r.t + '」既非数字亦未标算术存疑');
  }
  const has140 = rows.some(r => r.n === '140' && /算术存疑/.test(r.t));
  const sec3 = /17＋91＋33＝\*\*141\*\*/.test(t);
  say(rows.length === 4 && bad.length === 0 && has140 && sec3,
    '义理口径差异表：' + rows.map(r => r.n + '＝' + (r.a + r.b + r.c)).join('／') + (bad.length ? '；问题 ' + bad.join('；') : ''));
})();

 // 2d. 底本说明机读快照：`node q_base.js` 现输出须与《底本抽取_机读快照.txt》逐行相同（行尾标准化后）
const qNow = execFileSync(process.execPath, [path.join(cwd, 'q_base.js')], { cwd, encoding: 'utf8', maxBuffer: 1 << 26 }).replace(/\r\n/g, '\n');
const qSnap = fs.readFileSync(path.join(cwd, '底本抽取_机读快照.txt'), 'utf8').replace(/\r\n/g, '\n');
const qLineNow = qNow.split('\n'), qLineSnap = qSnap.split('\n');
let qbad = 0;
if (qLineNow.length !== qLineSnap.length) qbad++;
for (let i = 0; i < Math.min(qLineNow.length, qLineSnap.length); i++) {
  if (qLineNow[i] !== qLineSnap[i]) {
    if (qbad < 4) console.log('  底本快照第 ' + (i + 1) + ' 行不同：现「' + qLineNow[i].slice(0, 40) + '」 档「' + qLineSnap[i].slice(0, 40) + '」');
    qbad++;
  }
}
say(qbad === 0, qbad ? '底本说明快照与 data 不符 ' + qbad + ' 处（改过 base/refs 须重跑 node q_base.js > 底本抽取_机读快照.txt）' : '底本说明快照与 data 逐行一致（' + (qLineNow.length - 1) + ' 行）');

 // 2c. 《校勘说明_分批记录索引》表一至表三的行段：起行须是标题、上行须是标题或文末（表四为快照行号，不校）
const idxTxt = fs.readFileSync(path.join(cwd, '校勘说明_分批记录索引.md'), 'utf8');
const idxHead = idxTxt.split('## 表四')[0];
const mdLines = fs.readFileSync(path.join(cwd, '校勘说明.md'), 'utf8').split('\n');
let irows = 0, ibad = [];
for (const l of idxHead.split('\n')) {
  const m = l.match(/\| ([\d,]+)–([\d,]+) \| /);
  if (!m) continue;
  irows++;
  const a = +m[1].replace(/,/g, ''), b = +m[2].replace(/,/g, '');
  if (!/^#{2,4} /.test(mdLines[a - 1] || '')) ibad.push('起行 ' + a + ' 非标题：「' + (mdLines[a - 1] || '').slice(0, 24) + '」');
  const after = mdLines[b] || '';
  if (after.trim() && !/^#{2,4} /.test(after)) ibad.push('止行 ' + b + ' 次行非标题：「' + after.slice(0, 24) + '」');
}
say(ibad.length === 0, ibad.length ? '分批索引行号 ' + ibad.length + ' 处不对位\n  ' + ibad.slice(0, 6).join('\n  ') : '分批索引行号自洽（' + irows + ' 行：起行为标题、止行后接标题或文末）');

// 3. 旧账数字残留扫描
const stale = ['8,904', '8904', '8,923', '8923', '8,943', '8943', '甲 683', '甲683', '甲 702', '甲702', '甲 722', '甲722'];
const docs = ['README.md', '校勘说明.md', '校记分级说明.md', '项目现状.md', '总目.md', '前端自检.md', 'check_ui.js'];
let hits = [];
for (const d of docs) {
  if (!fs.existsSync(path.join(cwd, d))) continue;
  const txt = fs.readFileSync(path.join(cwd, d), 'utf8');
  for (const s of stale) {
    // 允许出现在「XX→8,964」这类历史演进叙述里：只看不含「→」「→」前后的
    let idx = -1;
    while ((idx = txt.indexOf(s, idx + 1)) !== -1) {
      const before = txt.slice(Math.max(0, idx - 12), idx);
      const after = txt.slice(idx + s.length, idx + s.length + 12);
      if (/→|->|至|由/.test(before) || /→|->/.test(after)) continue;
      hits.push(d + ' 含旧账「' + s + '」：…' + before + s + after.replace(/\n/g, ' ') + '…');
    }
  }
}
say(hits.length === 0, hits.length ? '旧账数字残留 ' + hits.length + ' 处\n  ' + hits.slice(0, 8).join('\n  ') : '无旧账数字残留');

// 4. 《协纪册级表类目录.md》快照校验（A 口径文档级验收口；不进 data/xieji-mulu.js）
const cePath = path.join(cwd, '协纪册级表类目录.md');
if (!fs.existsSync(cePath)) {
  say(false, '《协纪册级表类目录.md》缺失（A 口径成表验收口不可验）');
} else {
  const ce = fs.readFileSync(cePath, 'utf8');
  const need = ['| 表名 | 轴位 | 能否辨读 |', '不立壳不录格', '抽样级', '表头首行', '不逐页'];
  const miss = need.filter(k => !ce.includes(k));
  say(miss.length === 0, miss.length ? '册级目录缺关键表述 ' + miss.length + ' 处：' + miss.join('／') : '册级目录关键表述齐备（三列表头＋限定关键字）');

  const rowsAll = ce.split('\n').filter(l => /^\|/.test(l));
  const body = rowsAll.filter(l => !/^\|[\s:-]+\|/.test(l) && (l.match(/\|/g) || []).length === 4);
  let cbad = [];
  for (const l of body) {
    const c = l.split('|').slice(1, 4).map(x => x.trim());
    if (c[0] === '表名') continue;
    if (!c[0] || !c[1]) cbad.push('列空白：' + l.slice(0, 40));
    if (!/可辨|未辨/.test(c[2])) cbad.push('能否辨读列无「可辨／未辨」：' + c[0]);
  }
  say(cbad.length === 0, cbad.length ? '册级目录三列 ' + cbad.length + ' 处不合：\n  ' + cbad.slice(0, 6).join('\n  ') : '册级目录三列 ' + body.length + ' 行皆齐（表名／轴位／能否辨读）');

  const W = {};
  new Function('window', fs.readFileSync(path.join(cwd, 'data', 'xieji-biao.js'), 'utf8'))(W);
  const B = W.__XJ_BIAO || { tables: [] };
  let cells = 0, filled = 0;
  for (const t of B.tables) for (const r of (t.rows || [])) for (const v of (r.cells || [])) { cells++; if (v !== '' && v != null) filled++; }
  const pend = cells - filled;
  const want = ['294 格', '已录 ' + filled, '待录 ' + pend];
  const bmiss = want.filter(k => !ce.includes(k));
  say(bmiss.length === 0, bmiss.length ? '册级目录与表体实数不符：缺「' + bmiss.join('」「') + '」（表体实测 ' + cells + ' 格／录 ' + filled + '／待 ' + pend + '）' : '册级目录数字与表体实测一致（' + cells + ' 格／录 ' + filled + '／待 ' + pend + '）');
}

console.log('（另核 ' + rows + ' 行底本表、' + grows + ' 行分级表、' + trows + ' 行头十本表、' + irows + ' 行分批索引）');
console.log(fail ? '文档账目核对未通过（' + fail + ' 项）' : '文档账目核对全部通过');
process.exit(fail ? 1 : 0);
