# -*- coding: utf-8 -*-
import io, re
for f in ('data/daodejing.js', 'data/daodejing-2.js'):
    s = io.open(f, encoding='utf-8').read()
    ids = [(m.start(), m.group(1)) for m in re.finditer(r"id: 'ddj(\d\d)'", s)]
    for idx, (pos, n) in enumerate(ids):
        end = ids[idx + 1][0] if idx + 1 < len(ids) else len(s)
        blk = s[pos:end]
        a = blk.count('［校·甲］')
        b = blk.count('［校·乙］')
        c = blk.count('［校·丙］')
        if a + b + c:
            print(n, 'a%d b%d c%d' % (a, b, c))
