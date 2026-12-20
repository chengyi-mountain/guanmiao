// 前端静态复核：node chk_front.js
// 把《前端自检.md》里靠浏览器实跑确认过的行为，抽出可在源码层面断言的条目，防止日后改版悄悄失效。
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const tests = [];
const T = (name, fn) => tests.push([name, fn]);

T('标题', () => html.includes('观妙 · 道家典籍选读'));
T('三态：校', () => html.includes("'variant'") || html.includes('"variant"'));
T('分级 chip 关闭类', () => html.includes('hide-'));
T('分级筛选存储键', () => html.includes('"hideg"') && html.includes('hide-jia') && html.includes('hide-yi') && html.includes('hide-bing'));
T('本机存储键前缀', () => html.includes("KEY =") || html.includes("KEY="));
T('检面板 id', () => html.includes('panelFind'));
T('见面板列表 id', () => html.includes('hjList'));
T('面板开合类', () => html.includes('panel-open') && html.includes('classList.add("on")') && html.includes('body.panel-open .panel.on'));
T('Esc 收起', () => html.includes('Escape'));
T('命中高亮', () => html.includes('flash'));
T('段面板「全篇共」', () => html.includes('全篇共'));
T('互见数据先载入', () => {
  const iHj = html.indexOf('src="data/hujian.js"');
  const iBooks = html.indexOf('var BOOKS');
  return iHj > 0 && iBooks > 0 && iHj < iBooks;
});
T('互见空态文案 404／1732', () => /404\s*篇/.test(html) && /1,?732\s*条/.test(html));
T('BOOKS 表 31 本全部 ready', () => {
  const seg = html.slice(html.indexOf('var BOOKS = ['));
  const body = seg.slice(0, seg.indexOf('];'));
  const ready = (body.match(/state:"ready"/g) || []).length;
  const ids = (body.match(/id:"/g) || []).length;
  return ready === 31 && ids === 31;
});
T('BOOKS 所列数据文件全部在盘', () => {
  const fs = require('fs'), path = require('path');
  const seg = html.slice(html.indexOf('var BOOKS = ['));
  const body = seg.slice(0, seg.indexOf('];'));
  const lists = [...body.matchAll(/files?:\s*(\[[^\]]*\]|"[^"]+")/g)].map(m => m[1]);
  const paths = [];
  for (const l of lists) {
    if (l.startsWith('[')) for (const m of l.matchAll(/"([^"]+)"/g)) paths.push(m[1]);
    else paths.push(l.replace(/"/g, ''));
  }
  if (paths.length < 31) return false;
  return paths.every(p => fs.existsSync(path.join(__dirname, p)));
});
T('无外链 CDN（零依赖）', () => !/src="https?:/.test(html) && !/href="https?:[^"]*\.css/.test(html));

let fail = 0;
for (const [name, fn] of tests) {
  let ok = false;
  try { ok = !!fn(); } catch (e) { ok = false; }
  console.log((ok ? 'PASS ' : 'FAIL ') + name);
  if (!ok) fail++;
}
console.log(fail ? '前端静态复核未过（' + fail + ' 项）' : '前端静态复核全部通过（' + tests.length + ' 项）');
process.exit(fail ? 1 : 0);
