# -*- coding: utf-8 -*-
import io, re
s = io.open('data/neijing.js', encoding='utf-8').read()
for m in re.finditer('凝泣', s):
    print(m.start(), s[max(0, m.start()-160):m.start()+160].replace('\n', ' '))
    print('---')
