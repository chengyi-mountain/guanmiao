# -*- coding: utf-8 -*-
import io
s=io.open('data/xuandu.js',encoding='utf-8').read()
i=s.find('谓与乡里按年齿排列')
print(repr(s[i-10:i+80]))
