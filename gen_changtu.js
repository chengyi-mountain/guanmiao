// 长图生成器（PDF 版）：node gen_changtu.js <bookId> [chapId]
// 流程：篇章 → 独立 HTML（390px 宽、@page 定尺寸）→ Edge --print-to-pdf → 由 raster_changtu.py 用 PyMuPDF 出 PNG
// 命名沿用旧规：nj-01all.png / nj-03all1.png / nj-03all2.png
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = __dirname, DATA = path.join(ROOT, 'data'), TMP = path.join(ROOT, '_ct');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const WIDTH = 390, PAGE_H = 40000;

const skip = /\.bak_|\.tmp$|\.orig$/;
const files = fs.readdirSync(DATA).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => +a.match(/-(\d+)\.js$/)[1] - +b.match(/-(\d+)\.js$/)[1]);
const W = {};
for (const f of base.concat(chunks)) { try { new Function('window', fs.readFileSync(path.join(DATA, f), 'utf8'))(W); } catch (e) { console.error('装载失败', f, e.message); } }

const CSS = `
@page{size:${WIDTH}px ${PAGE_H}px;margin:0}
html,body{margin:0;padding:0}
*{box-sizing:border-box}
body{width:${WIDTH}px;background:#fbf8f2;color:#221c14;
 font-family:"Songti SC","Source Han Serif SC","Noto Serif CJK SC","Songti TC",serif;
 font-size:17px;line-height:1.95;padding:26px 18px 24px}
.meta{font-size:12px;color:#8a7f6d;border-bottom:1px solid #e3dbc9;padding-bottom:10px;margin-bottom:18px}
.book{font-size:13px;color:#7a6a52;margin-bottom:4px}
h1{font-size:20px;font-weight:600;margin:0 0 6px}
.t{margin:0 0 10px;text-indent:2em;text-align:justify}
.g{margin:0 0 18px;color:#5f5a4f;font-size:15px;line-height:1.85;text-indent:2em;text-align:justify}
.v{margin:0 0 10px;padding:8px 10px;background:#f3eee2;border-left:3px solid #c9b79a;
 font-size:13.5px;line-height:1.8;color:#4a4235}
.grade{display:inline-block;margin-right:6px;padding:0 4px;background:#fff;border:1px solid #d8c9ad;
 color:#8a6f43;font-size:11px;line-height:16px;vertical-align:1px}
`;

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function gradeOf(n) {
  const m = String(n).match(/^［(?:按|校)·([甲乙丙])］/) || String(n).match(/^〔([甲乙丙])〕/);
  return m ? m[1] : '乙';
}
function render(book, chap) {
  const segs = [];
  for (const p of chap.paras || []) {
    if (p.t) segs.push({ kind: 't', text: p.t });
    if (p.g) segs.push({ kind: 'g', text: p.g });
    for (const n of p.v || []) segs.push({ kind: 'v', text: n, grade: gradeOf(n) });
  }
  for (const c of chap.couples || []) {
    if (c.w) segs.push({ kind: 't', text: c.w });
    if (c.g) segs.push({ kind: 'g', text: c.g });
    for (const n of c.v || []) segs.push({ kind: 'v', text: n, grade: gradeOf(n) });
  }
  const body = segs.map(s => {
    if (s.kind === 't') return `<p class="t">${esc(s.text)}</p>`;
    if (s.kind === 'g') return `<p class="g">${esc(s.text)}</p>`;
    return `<p class="v"><span class="grade">${s.grade}</span>${esc(s.text)}</p>`;
  }).join('\n');
  return `<!doctype html><html lang="zh"><head><meta charset="utf-8"><title>${esc(book.title)}·${esc(chap.title)}</title>
<style>${CSS}</style></head><body>
<div class="book">${esc(book.title)}</div>
<h1>${esc(chap.title)}</h1>
<div class="meta">${esc(chap.meta || '')}</div>
${body}
</body></html>`;
}

const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const ids = args.length ? [args[0]] : Object.keys(W.__BOOKS);
const onlyChap = args[1];
const PREFIX = { neijing: 'nj', lingshu: 'lj' };

if (!fs.existsSync(TMP)) fs.mkdirSync(TMP);
const jobs = [];
for (const id of ids) {
  const b = W.__BOOKS[id];
  if (!b) { console.error('无此书', id); continue; }
  for (const c of b.chapters || []) {
    if (onlyChap && c.id !== onlyChap) continue;
    jobs.push({ book: b, id, chap: c });
  }
}
console.log('待生成 ' + jobs.length + ' 篇');
const manifest = [];
let n = 0;
for (const j of jobs) {
  const html = path.join(TMP, j.id + '-' + j.chap.id + '.html');
  fs.writeFileSync(html, render(j.book, j.chap), 'utf8');
  fs.mkdirSync(path.join(ROOT, '长图_new', j.id), { recursive: true });
  const idx = (j.book.chapters || []).indexOf(j.chap) + 1;
  const pdf = path.join(TMP, 'raw-' + j.id + '-' + String(idx).padStart(2, '0') + '.pdf');
  if (fs.existsSync(pdf)) fs.unlinkSync(pdf);
  cp.spawnSync(EDGE, ['--headless=new', '--user-data-dir=' + path.join(TMP, 'prof'), '--no-first-run',
    '--disable-gpu', '--print-to-pdf=' + pdf, '--print-to-pdf-no-header',
    'file:///' + html.replace(/\\/g, '/')], { stdio: 'ignore', timeout: 90000 });
  if (fs.existsSync(pdf) && fs.statSync(pdf).size > 2000) {
    n++;
    manifest.push({ id: j.id, prefix: PREFIX[j.id] || j.id, idx, pdf: path.basename(pdf), chap: j.chap.id });
  } else {
    console.error('出 PDF 失败', j.id, j.chap.id);
  }
  fs.unlinkSync(html);
}
fs.writeFileSync(path.join(TMP, 'manifest.json'), JSON.stringify(manifest, null, 1), 'utf8');
console.log('已出 PDF ' + n + ' 个到 _ct/，接着跑 python raster_changtu.py');
