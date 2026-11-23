# -*- coding: utf-8 -*-
import io, os, glob
anchors = {
 '经脉': '所胜者克之，故曰',
 '阴阳系日月': '与十二月配足经之左右相对成两套',
 '顺气四时': '牡牝之分，以肝心为阳',
}
for name, a in anchors.items():
    hits=0; where=[]
    for f in glob.glob('data/*.js'):
        if '.bak' in f: continue
        c=io.open(f,encoding='utf-8').read().count(a)
        if c: hits+=c; where.append('%s×%d'%(os.path.basename(f),c))
    print('%s | 命中 %d | %s'%(name,hits,', '.join(where)))
