# -*- coding: utf-8 -*-
import io, re, sys, time

TS = time.strftime('%H%M')
BK = '.bak_' + TS

def backup(fn):
    import shutil
    shutil.copy(fn, fn + BK)

V = {
 '13': "［校·甲］「宠为下」，帛书甲乙本作「宠之为上也，辱之为下也」——今本脱「之为上也，辱之为」六字，遂使「宠为下」孤悬无承，与下文「得之若惊，失之若惊」不相应。帛书以宠为「上」、辱为「下」，正与得失相对。今从底本，出校存帛书之旧。",
 '14': "［校·甲］「视之不见，名曰夷；听之不闻，名曰希；搏之不得，名曰微」，帛书甲乙本次序作「视之而弗见，名之曰微；听之而弗闻，名之曰希；捪之而弗得，名之曰夷」——夷、微二字互易，且「搏」帛书作「捪」（抚取也）。今从底本，出校存帛书之旧。",
 '46': "［校·甲］「祸莫大于不知足；咎莫大于欲得」，帛书甲乙本作「罪莫大于可欲，祸莫大于不知足，咎莫憯于欲得」——今本脱「罪莫大于可欲」一句，三句仅存其二；「憯」又误作「大」，与上句「大」复。今从底本，出校存帛书之旧。",
 '54': "［校·甲］「修之于国……以国观国」，帛书甲乙本并作「修之邦……以邦观邦」——「邦」避汉高祖刘邦讳改「国」。今从底本，出校存帛书之旧。",
 '60': "［校·甲］「治大国若烹小鲜」，帛书甲乙本作「治大邦，若烹小鲜」——「邦」避汉高祖刘邦讳改「国」。今从底本，出校存帛书之旧。",
 '61': "［校·甲］「大国者下流……故大国以下小国，则取小国；小国以下大国，则取大国……大国不过欲兼畜人」，帛书甲乙本并作「邦」——「邦」避汉高祖刘邦讳改「国」。今从底本，出校存帛书之旧。",
 '65': "［校·甲］「古之善为道者，非以明民」，帛书甲乙本作「故曰：为道者非以明民也」——今本改「故曰」为「古之」，又增「善……者」以足句；下文「以智治国，国之贼；不以智治国，国之福」，帛书作「以智知邦，邦之贼也；以不智知邦，邦之德也」，「邦」避汉高祖讳改「国」，「德」亦改「福」；「常知稽式」，帛书作「恒知稽式」，「恒」避汉文帝刘恒讳改「常」。今从底本，出校存帛书之旧。",
 '78': "［校·甲］「受国之垢……受国不祥」，帛书甲乙本作「受邦之诟……受邦之不祥」——「邦」避汉高祖刘邦讳改「国」，「诟」改「垢」。今从底本，出校存帛书之旧。",
}

for fn in ['data/daodejing.js', 'data/daodejing-2.js']:
    backup(fn)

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
        cnt = seg.count('v: []')
        if cnt != 1:
            print('ABORT %s 第%s章 v:[] 命中 %d' % (fn, num, cnt)); sys.exit(1)
        if '［校' in seg:
            print('ABORT %s 第%s章 已有校记' % (fn, num)); sys.exit(1)
        if note in s:
            print('ABORT 重复校记文本 %s' % num); sys.exit(1)
        seg2 = seg.replace('v: []', "v: [\n            '" + note + "'\n          ]", 1)
        s = s[:i] + seg2 + s[nxt if nxt > 0 else len(s):]
        changed.append((fn, num))
    io.open(fn, 'w', encoding='utf-8', newline='').write(s)

print('changed', changed)
