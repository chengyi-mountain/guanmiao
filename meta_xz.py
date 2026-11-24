# -*- coding: utf-8 -*-
"""R71d：改字后同步三章 meta 字数（仅计数，不动正文）
塞难 2781→2783（+项讬杨乌）、崇教 1480→1481（+意）、困 252→253（+卼）
"""
import io, sys, shutil, datetime

PAIRS = [
 ('data/baopuzi.js',    '二千七百八十一字', '二千七百八十三字'),
 ('data/baopuzi-4.js',  '一千四百八十字',   '一千四百八十一字'),
 ('data/zhouyi.js',     '二百五十二字',     '二百五十三字'),
]
stamp = datetime.datetime.now().strftime('%H%M')
for path, old, new in PAIRS:
    t = io.open(path, encoding='utf-8').read()
    n = t.count(old)
    if n != 1:
        print('✗ %s 命中 %d：%s' % (path, n, old)); sys.exit(1)
    shutil.copy2(path, path + '.bak_meta' + stamp)
    io.open(path, 'w', encoding='utf-8', newline='').write(t.replace(old, new))
    print('✓ %s %s → %s' % (path, old, new))
