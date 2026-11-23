# -*- coding: utf-8 -*-
# 只读：为七条补注预案核验「唯一锚点」，不改数据
import io, os, glob

anchors = {
 '六节藏象': '谓六个甲子得三百六十日',
 '平人气象': '此皆真脏脉见之死期',
 '刺热·肾热': '此句总上五段之',
}
res = {}
for name, a in anchors.items():
    hits = 0
    where = []
    for f in glob.glob('data/*.js'):
        if '.bak' in f: continue
        t = io.open(f, encoding='utf-8').read()
        c = t.count(a)
        if c:
            hits += c
            where.append('%s×%d' % (os.path.basename(f), c))
    res[name] = (hits, ', '.join(where))
for k, v in res.items():
    print('%s | 命中 %d | %s' % (k, v[0], v[1]))
