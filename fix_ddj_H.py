# -*- coding: utf-8 -*-
import io, sys, time, shutil

TS = time.strftime('%H%M')
BK = '.bak_' + TS

V = {
 '36': "［校·甲］「国之利器不可以示人」，帛书甲乙本作「邦之利器不可以示人」——「邦」避汉高祖刘邦讳改「国」。今从底本，出校存帛书之旧。",
 '48': "［校·甲］「取天下常以无事」，帛书甲乙本作「【故】将欲取天下也，恒【以】无事」——「恒」避汉文帝刘恒讳改「常」，今本又省「故」「将欲」「也」诸字。今从底本，出校存帛书之旧。",
 '74': "［校·甲］「若使民常畏死」「常有司杀者杀」，帛书甲乙本作「使民恒畏死」「则恒有司杀者」——「恒」避汉文帝刘恒讳改「常」；又首句帛书作「若民恒且不畏死，奈何以杀惧之也」，今本脱「若」「恒且」而改「杀」为「死」。今从底本，出校存帛书之旧。",
}

for fn in ['data/daodejing.js', 'data/daodejing-2.js']:
    shutil.copy(fn, fn + BK)

changed = []
for fn in ['data/daodejing.js', 'data/daodejing-2.js']:
    s = io.open(fn, encoding='utf-8').read()
    for num, note in V.items():
        key = "id: 'ddj%s'" % num
        if key not in s:
            continue
        i = s.index(key)
        nxt = s.find("id: 'ddj", i + len(key))
        seg = s[i:nxt if nxt > 0 else len(s)]
        if seg.count('v: []') != 1:
            print('ABORT %s 第%s章 v:[] != 1' % (fn, num)); sys.exit(1)
        if '［校' in seg:
            print('ABORT %s 第%s章 已有校记' % (fn, num)); sys.exit(1)
        if note in s:
            print('ABORT 重复 %s' % num); sys.exit(1)
        seg2 = seg.replace('v: []', "v: [\n            '" + note + "'\n          ]", 1)
        s = s[:i] + seg2 + s[nxt if nxt > 0 else len(s):]
        changed.append((fn, num))
    io.open(fn, 'w', encoding='utf-8', newline='').write(s)
print('changed', changed)
