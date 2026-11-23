# -*- coding: utf-8 -*-
import io
p = '义理改字清单.md'
t = io.open(p, encoding='utf-8').read()
old = '详见《义理改字A类举证表》第三节。'
assert t.count(old) == 1, t.count(old)
t = t.replace(old, '详见《义理改字A类举证表》第五节。')
add = '''
### 六、第 6 条旁证：通行本亦作「大夏」（2026-11-23）

- 古文岛／国学大师两种通行电子本《抱朴子外篇·务正》并作「大夏凌霄，赖群橑之积」，与本站正文同。
- 故「『大夏』当作『大厦』」只是一说，非通行本异文；**正文不改**成立，现有［校·乙］宜改写为「一说当作『大厦』，形近之疑，未改」。
- 此为校记措辞问题，属统稿项，**今夜不动数据**。
'''
if '### 六、' not in t:
    t = t.rstrip('\n') + '\n' + add
io.open(p, 'w', encoding='utf-8', newline='').write(t)
print('ok lines', len(t.splitlines()))
