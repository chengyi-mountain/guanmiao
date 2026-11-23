# -*- coding: utf-8 -*-
import io

f = '前端自检.md'
t = io.open(f, encoding='utf-8').read()
add = '''
## 四、2026-11-23 复核（数据改动后重测，390px）

今夜道德经增 41 条校记、若干长条（第 63、65 章等），校记区变长，须重测窄屏。做法照旧：`_probe390c.html` 以 390×844 iframe 定宽（headless 直接开 390 会被钳到 464），内页读取 `innerWidth／scrollWidth／reader` 与全元素最大 `scrollWidth`，写入页内读数条。

**实测读数（探针原样输出）**：

```
W=390 SW=390 readerW=390 maxElem=356 校记=50 mode=校
```

- `innerWidth = scrollWidth = 390`：无横向溢出；
- `reader.scrollWidth = 390`：正文列不越界；
- `maxElem = 356`（某子元素最大滚动宽，小于 390）：无元素撑破版心。

**读图核对**（`_ui390_v2.png`，阴阳应象大论·五十六段，校模式）：

- 头栏仍单行截断，题与「夜／目录」签不挤；
- 三枚分级签（甲／乙／丙）＋「检·见·段」两排在 390 下不叠；
- 校记载「［按·乙］此篇为《内经》论阴阳之总纲……」与「［按·乙］阴阳者，天地之道也……」两长条，折行整齐、字不裁、右侧不压边（右缘上留 1 字宽白）；
- 篇题「阴阳应象大论」与「五十六段　一千九百八十四字　素问二　第五篇」两行居中，未溢出。

**方法小改（本轮新增，可复用）**：探针读数条原在页面**底部**（`bottom:0`），而 headless 截图只捕视口顶部，读数常被截在画外。今另存 `_probe390e.html`（读数条改 `top:0`）与宿主 `_probe390c2.html`，截图即见读数，不必再猜。两文件属临时探针，不入库。

**结论**：390 下无横向溢出、长校记不裁字，与 2026-11-20 那次一致；数据扩容未损伤版式。真机与 iOS Safari 字距两项仍未测，非静态可断。
'''
io.open(f, 'w', encoding='utf-8', newline='').write(t.rstrip() + '\n' + add)
print('前端自检 ok')

g = '施工与故障留档.md'
t = io.open(g, encoding='utf-8').read()
add2 = '''
12. **headless 截图不落在当前目录（2026-11-23 第四十二轮实测）**。用 `cd` 到仓库后调 `chrome.exe --headless=new --screenshot=_x.png`，终端回「bytes written to file _x.png」，但仓库里**没有这个文件**——Chrome 把相对路径解到它自己的可执行目录（`…\\OCS Desktop\\bin\\chrome\\chrome\\_x.png`）。`Get-Item` 当场报 path not found，误以为截图失败。

   处置：写完即 `Move-Item` 从 Chrome 目录搬回仓库；或干脆传绝对路径 `--screenshot=C:\\…\\_x.png`（推荐）。另记：`chrome.exe` 实际在 `…\\bin\\chrome\\chrome\\chrome.exe`（多一层 `chrome`），旧记两说中以此为准；`…\\bin\\chrome\\chrome_proxy.exe` 不是主程序。
'''
io.open(g, 'w', encoding='utf-8', newline='').write(t.rstrip() + '\n' + add2)
print('留档 ok')

h = '进度与待办_王冰注回核.md'
t = io.open(h, encoding='utf-8').read()
add3 = '''
### 2026-11-23 第四十二轮（定时，自主）：390px 窄屏复测（数据扩容后）

今夜道德经加了 41 条校记，校记区变长，按计划重测窄屏。用 `_probe390c.html`（390×844 iframe 定宽，绕开 headless 钳到 464 的老问题）读 `innerWidth／scrollWidth／reader／全元素最大滚动宽`。

**实测读数**：`W=390 SW=390 readerW=390 maxElem=356 校记=50 mode=校`
→ 无横向溢出，无元素撑破版心；截图核读：头栏单行截断、三枚分级签不叠、两条长校记折行整齐不裁字、篇题两行居中。

**顺手解决一个方法坑**：探针读数条原在页底，headless 截图只捕视口顶，读数常被截在画外 → 今存 `_probe390e.html`（读数条改置顶）＋宿主 `_probe390c2.html`，截图直接见数。另实测 headless 截图落在 Chrome 自己的可执行目录而非当前目录，须 `Move-Item` 搬回或传绝对路径（已入《施工与故障留档》第 12 条）。

**未测**：真机、iOS Safari 字距——静态无据，不再充数。

**校验**：只动文档，数据未改，账面仍 校 **8,833**／甲 **634**，`chk_book.js` 结构无问题。**只本地 commit，未 push。**
'''
io.open(h, 'w', encoding='utf-8', newline='').write(t.rstrip() + '\n' + add3)
print('进度 ok')
