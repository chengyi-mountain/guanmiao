# -*- coding: utf-8 -*-
"""R74：今译含□ 的 7 段中，5 段属「正文有字而译文留占位」的真缺陷，按正文补实；2 段为译注体（保留）。
A 金丹段32 正文「翁洲、□洲」→「翁洲、亶洲」（校记乙已据丛刊本补「亶」）
B 金丹段32 今译同处 → 亶洲
C 塞难段4 今译「蛣□」→「蛣𧌑」
D 黄白段27 今译「釜□」→「釜镉」
E 遐览段25 今译「生□血」→「生𫘞血」
F 交际段4 今译「决于□□」→「决于势力」
"""
import io, sys, shutil, datetime

PAIRS = [
 ('data/baopuzi.js',   '蛣□滋于污泥',             '蛣𧌑滋于污泥'),
 ('data/baopuzi-3.js', '见用缺盆、覆盆、釜□、大戟', '见用缺盆、覆盆、釜镉、大戟'),
 ('data/baopuzi-3.js', '生□血、虎血，紫绶',        '生𫘞血、虎血，紫绶'),
 ('data/baopuzi-4.js', '决于□□，势力足以移山拔海', '决于势力，势力足以移山拔海'),
]
stamp = datetime.datetime.now().strftime('%H%M')
for path, old, new in PAIRS:
    t = io.open(path, encoding='utf-8').read()
    n = t.count(old)
    if n == 0 and t.count(new) == 1:
        print('- %s 已落字，跳过：%s' % (path, new)); continue
    if n != 1:
        print('✗ %s 命中 %d：%s' % (path, n, old)); sys.exit(1)
    shutil.copy2(path, path + '.bak_xz3' + stamp)
    io.open(path, 'w', encoding='utf-8', newline='').write(t.replace(old, new))
    print('✓ %s  «%s» → «%s»' % (path, old, new))
