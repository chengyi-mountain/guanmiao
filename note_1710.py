# -*- coding: utf-8 -*-
import io
p = '校记分级说明.md'
t = io.open(p, encoding='utf-8').read()
old = '复现：`node audit_an_jia.js`（脚本已入库），输出 `@@书id|篇名|条目`。'
assert t.count(old) == 1
new = old + '\n\n**2026-11-23 第四十五轮：33 条已逐条归类**——A（真文字校勘判断）**0** 条、B（注疏性解释）**20** 条、C（篇旨读法评说）**13** 条。全文与判由见《33条按甲归类表.md》。结论：33 条无一属文字校勘，皆在凡例「乙＝自撰按语」范围内；推荐甲案（全降乙，甲 601／乙 7,717），待拍板。'
io.open(p, 'w', encoding='utf-8', newline='').write(t.replace(old, new))
print('ok')
