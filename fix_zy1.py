# -*- coding: utf-8 -*-
# R95：周易七卦按语回甲（用户 2026-11-24 授权「按你的意思来」＝取核验表甲案）
# 只改分级标记，条内文字一字不动；谦卦「全吉」后人概括之限定保留原样。
import io, os, shutil, sys, time

P = 'data/zhouyi.js'
OLD = '［按·乙］'
NEW = '［按·甲］'
ANCHORS = [
    '九五「需于酒食」与《象传》',
    '谦卦六爻皆无凶咎',
    '「不家食吉」谓使贤者食禄于朝',
    '坎卦六爻皆不离险',
    '九三「羝羊触藩，羸其角」与上六',
    '《象》「致命遂志」是《易》中论「处困」最高',
    '九四「鼎折足，覆公餗」，是《易》',
]
src = io.open(P, encoding='utf-8').read()
for a in ANCHORS:
    old = '"' + OLD + a
    new = '"' + NEW + a
    c = src.count(old)
    if c != 1:
        print('ABORT: 锚点命中 %d 次：%s' % (c, a)); sys.exit(1)
    src = src.replace(old, new)
bak = P + '.bak_zy' + time.strftime('%H%M')
shutil.copyfile(P, bak)
io.open(P, 'w', encoding='utf-8', newline='\n').write(src)
print('OK 7 处已改，备份', bak)
print('余留［按·乙］条数：', src.count('［按·乙］'), '［按·甲］条数：', src.count('［按·甲］'))
