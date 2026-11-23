import io

f = '待决与卡点.md'
old = '同属措辞待修。'
new = ('同属措辞待修。**2026-11-23 均已回正**：水热穴论校记改述「□骨为问号缺文，《甲乙经》与通行本并作髃骨」；'
       '逸民赋条改作「此赋篇名旧说不一，今存底本之目」，不再自相混说；备份 neijing.js.bak_1345、zunsheng-3.js.bak_1400。')
s = io.open(f, encoding='utf-8').read()
assert s.count(old) == 1
io.open(f, 'w', encoding='utf-8', newline='').write(s.replace(old, new, 1))

f2 = '进度与待办_王冰注回核.md'
t = io.open(f2, encoding='utf-8').read()
assert '第三十三轮补二' not in t
add = '''
### 2026-11-23 第三十三轮补二（定时，自主）：遵生八笺·古论（三）篇名混说回正

1. 问题：《待决与卡点》末节所记「逸民赋条篇名与句文混说」——原校记写「谢灵运《逸民赋》今本多作《逸民赋》或《山居赋》之句」，前后互指，读者不知所从。
2. 改法：字面替换命中 1 次（`data/zunsheng-3.js`，备份 `.bak_1400`），改作「此赋篇名旧说不一，今存底本之目——他本或引作《山居赋》之句，无影印旧本可对，不硬断」，保留后文八字倒装与「系外」二解。
3. 复核：`node --check data/zunsheng-3.js` 通过；`chk_book.js` 书31／篇1326／段9499／校8805／甲606 乙7684 丙502 无标13／结构无问题；正文、判级未动。
4. 《待决与卡点》同条已加「2026-11-23 均已回正」字样，与水热穴论一条并记。未 push。
'''
io.open(f2, 'w', encoding='utf-8', newline='').write(t.rstrip() + '\n' + add)
print('ok')
