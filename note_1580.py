# -*- coding: utf-8 -*-
import io, re

# 1) 改进审计脚本：只列无旧本名的［按·甲］
src = io.open('audit_an_jia.js', encoding='utf-8').read()
new = '''// ［按·甲］依据核查：node audit_an_jia.js
// 凡例：甲＝条内出现可核旧本名。本脚本列出 231 条［按·甲］中不含任何旧本／旧注／字书之名者。
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\\.bak_|\\.tmp$|\\.bak$|\\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\\d+\\.js$/.test(f));
const chunks = files.filter(f => /-\\d+\\.js$/.test(f)).sort((a, b) => (+a.match(/-(\\d+)\\.js$/)[1]) - (+b.match(/-(\\d+)\\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }
const CITE = /本|校|注|疏|碑|抄|史|说文|释|笺|正义|集解/;
let tot = 0, noCite = 0;
const books = {};
for (const id of Object.keys(W.__BOOKS).sort()) {
  const b = W.__BOOKS[id];
  for (const c of (b.chapters || [])) {
    const arrs = [];
    for (const p of (c.paras || [])) if (p.v) arrs.push(p.v);
    for (const cp of (c.couples || [])) if (cp.v) arrs.push(cp.v);
    for (const arr of arrs) for (const n of arr) {
      if (!/［按·甲］/.test(n)) continue;
      tot++;
      if (CITE.test(n)) continue;
      noCite++;
      books[id] = (books[id] || 0) + 1;
      console.log('@@' + id + '|' + (c.title || '') + '|' + n.replace(/\\n/g, ' ').slice(0, 220));
    }
  }
}
console.log('［按·甲］总数 ' + tot + '，其中无旧本名 ' + noCite);
console.log('分布：' + Object.keys(books).map(k => k + ' ' + books[k]).join('　'));
'''
io.open('audit_an_jia.js', 'w', encoding='utf-8', newline='').write(new)
print('audit script ok')

f = '校记分级说明.md'
t = io.open(f, encoding='utf-8').read()
assert '## 五、' not in t
add = '''
## 五、甲级依据复核：［按·甲］中 39 条并无旧本名（2026-11-23 复核，待统稿降级）

凡例写的是「甲＝有旧本可据，判据为条内出现可核之名」。本轮用 `node audit_an_jia.js` 把全库甲级标记（634 条）逐条查了一遍：先查「校·甲」，其条内绝大多数确有旧本／旧注／字书之名（王冰注、新校正、《甲乙》《太素》、帛书、郭店、汉简、鲁藩本、臧本、王明校释、影宋本、仁和寺本之类），间有以「诸本」「通行本」泛称者，属项目既行口径，暂不追究。

真正确凿的问题在**按语类**：

| 项 | 数 | 说明 |
|---|---|---|
| 全库 ［按·甲］ | 231 | 按语而标甲者 |
| 其中条内出现旧本／旧注／字书之名 | 192 | 合凡例 |
| **其中纯义理按语、全无旧本名** | **39** | 与凡例正面冲突 |

39 条分布：遵生八笺 16、周易 7、素问 8、灵枢 5、老老恒言 2、黄庭经 1。

举三例（均属释词、串讲、篇旨评说，条内无一本可核）：

- 遵生八笺·家居种树宜忌：「这一章要分两层读——一层是术家的方位套数……不可当科学」，纯评说。
- 周易·需卦第五：「九五『需于酒食』与《象传》『饮食宴乐』相应，是『待时』之正」，无旧注可核（所举《象传》即本书经文，非旧本）。
- 灵枢·经脉第十：「诸本或作……」之外另有整段义理串讲，未举旧本。

**处置三案（待拍板，夜间不动数据）**

| 案 | 做法 | 连带 |
|---|---|---|
| 甲（推荐） | 39 条一律降［按·乙］ | 甲 634→595、乙 7,684→7,723，须同步《项目现状》《总目》《校勘说明》《校勘说明_分批记录索引》《施工计划》《前端自检》与 `check_ui.js` 账面行共七处 |
| 乙 | 维持甲，改凡例为「按语引旧说、旧书、旧字书亦可标甲」 | 须为这 39 条逐条写明所引何书，实等于重写凡例，且与「有无旧本」这一初衷相违 |
| 丙 | 只降观感上最像义理评说的几条 | 判据变成主观，与「不凭感觉」相背 |

推荐甲案，理由简单：凡例是项目自定的硬标准，这 39 条不引旧本而标甲，属**标错**，不是宽严之争；但涉及七处口径，宜与「无标 13 条补标」一并留到统稿时**一次改完、一次同步**，免得多轮翻改文档。

复现：`node audit_an_jia.js`（脚本已入库），输出 `@@书id|篇名|条目`。
'''
io.open(f, 'w', encoding='utf-8', newline='').write(t.rstrip() + '\n' + add)
print('分级说明 ok')

g = '待决与卡点.md'
t = io.open(g, encoding='utf-8').read()
add2 = '''
## 十七、［按·甲］39 条无旧本名，待统稿降级（2026-11-23 第四十轮）

- 事实：全库 ［按·甲］ 231 条，其中 192 条条内确有旧本／旧注／字书之名，**39 条纯义理按语、一字旧本名皆无**（遵生八笺 16、周易 7、素问 8、灵枢 5、老老恒言 2、黄庭经 1）。
- 性质：与《校记分级说明》凡例「甲＝条内出现可核之名」正面冲突，属**标错**，非口径宽严之争。
- 为何今夜不改：降 39 条会使甲 634→595、乙 7,684→7,723，牵动《项目现状》《总目》《校勘说明》《分批记录索引》《施工计划》《前端自检》与 `check_ui.js` 共七处口径。与「无标 13 条补标」同型，宜统稿一次改完一次同步，免多轮翻改。
- 附：`node audit_an_jia.js` 可复现（脚本已入库，输出 `@@书id|篇名|条目`）。
'''
io.open(g, 'w', encoding='utf-8', newline='').write(t.rstrip() + '\n' + add2)
print('待决 十七 ok')

h = '进度与待办_王冰注回核.md'
t = io.open(h, encoding='utf-8').read()
add3 = '''
### 2026-11-23 第四十轮（定时，自主）：甲级依据全库机检，查出 39 条标错

按用户口径「能解决先解决、不能解决先记录、不凭感觉」，本轮把全库 634 条甲级标记做了一次机器核查。

**一、核查方法与结果**
- 先用关键词法扫「校·甲」（王冰注／新校正／甲乙／太素／帛书／郭店／汉简／傅奕／范应元／河上公／王弼／影宋／覆刻／仁和寺／敦煌／臧本／鲁藩本／王明校释 等），发现甲级条内绝大多数确有可核名，间有以「诸本」「通行本」泛称者，属项目既行口径，**不追究**。
- 再单查按语类：全库 ［按·甲］ **231 条**，其中 **192 条**条内确引旧本／旧注／字书，**39 条纯义理按语、一字旧本名皆无** —— 与凡例「甲＝条内出现可核之名」正面冲突，属标错。
- 39 条分布：遵生八笺 16、周易 7、素问 8、灵枢 5、老老恒言 2、黄庭经 1。

**二、为什么不今夜就降**
降 39 条会使甲 634→595、乙 7,684→7,723，牵动七处口径（项目现状／总目／校勘说明／分批索引／施工计划／前端自检／`check_ui.js` 账面行）。与「无标 13 条补标」同型，宜统稿一次改完、一次同步。故只记录不落手，三案已写入《校记分级说明》第五节与《待决与卡点》第十七节。

**三、工具**
新增 `audit_an_jia.js`（全库装载，同一 window，base 先于分卷），输出 `@@书id|篇名|条目` 形式，可随时复现。

**校验**：本轮只动文档，未动数据，账面仍 校 **8,833**／甲 **634**，`chk_book.js` 结构无问题。**只本地 commit，未 push。**
'''
io.open(h, 'w', encoding='utf-8', newline='').write(t.rstrip() + '\n' + add3)
print('进度 ok')
