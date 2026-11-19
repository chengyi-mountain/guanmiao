# -*- coding: utf-8 -*-
"""逐节抽取《校勘说明》第三至十七节的分批记录骨架，供写读者视角索引。"""
import io, re

p = '校勘说明.md'
lines = io.open(p, encoding='utf-8').read().split('\n')

heads = [(i, l) for i, l in enumerate(lines) if re.match(r'^#{2,3} ', l)]

def body(seg):
    t = []
    for l in seg:
        s = l.strip()
        if not s or s.startswith('#') or s.startswith('|'):
            continue
        t.append(s)
    return t

key_re = re.compile(r'(\d+\s*字|\d+\s*段|\d+\s*校|篇|口径|定例|凡例|结论|定案|不收|存疑|待)')
out = io.open('_cs_index.txt', 'w', encoding='utf-8')
for k, (i, h) in enumerate(heads):
    end = heads[k + 1][0] if k + 1 < len(heads) else len(lines)
    seg = lines[i + 1:end]
    b = body(seg)
    out.write('@@ %d-%d %s\n' % (i + 1, end, h))
    out.write('  LEN=%d  segs=%d\n' % (end - i - 1, len(b)))
    for s in b[:3]:
        out.write('  > %s\n' % s[:110])
    hits = [s for s in b[3:] if key_re.search(s)]
    for s in hits[:5]:
        out.write('  * %s\n' % s[:110])
    out.write('\n')
out.close()
print('ok')
