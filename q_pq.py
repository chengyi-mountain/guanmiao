# -*- coding: utf-8 -*-
import io, re
s = io.open('data/neijing.js', encoding='utf-8').read()
for pat in ['不愆常候', '平气']:
    print('==== ' + pat)
    for m in re.finditer(pat, s):
        print(m.start(), s[max(0, m.start()-110):m.start()+80].replace('\n', ' '))
