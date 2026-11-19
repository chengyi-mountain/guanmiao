# -*- coding: utf-8 -*-
import io
s = io.open('data/neijing.js', encoding='utf-8').read()
i = s.find('［按·甲］「平气」谓无太过无不及之气')
print(repr(s[i:i+330]))
