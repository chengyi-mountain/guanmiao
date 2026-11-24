# -*- coding: utf-8 -*-
# R93：空校三处改写（同字校，他本无异文可陈）——只改校记文字，不改字、不改条数、不动分级
import re, sys, time, shutil, io

targets = [
    ('data/neijing.js',
     '［校·甲］底本「洒然寒」，通行本作「洒然寒」而旧注一作「洒淅然寒」；又「怢栗」，通行本作「怢栗」（怢，忽忘也，一说通「胇」，谓振寒），二字并存，从底本，出校存两说。',
     '［校·甲］底本「洒然寒」，旧注一作「洒淅然寒」；又「怢栗」，怢，忽忘也，一说通「胇」，谓振寒。二字并从底本，通行本无异文，出校存旧注两说。'),
    ('data/neijing.js',
     '〔甲〕「求阴不审」之「审」，旧注谓审察、审定，从底本；一本作「求阴不审」与「求阳不得」对文，义同。',
     '〔甲〕「求阴不审」之「审」，旧注谓审察、审定，从底本；「求阳不得，求阴不审」两句对文：一求阳而不得，一求阴而不审，义正相足。旧记「一本作『求阴不审』」与此全同，无实异可校，不列。'),
    ('data/neijing.js',
     '［校·甲］底本「因视其皮部有血络者，尽取之」，站内白话作「可」，一本作「因」（因，就也，承上文而视之）；本书从底本作「因」，出校；底本「鬄其左角之发」',
     '［校·甲］底本「因视其皮部有血络者，尽取之」，站内白话作「可」；「因」，就也，谓承上文而视，本书从底本作「因」，他本无异文可校；底本「鬄其左角之发」'),
]

stamp = time.strftime('%H%M')
ok = 0
for path, old, new in targets:
    with io.open(path, encoding='utf-8') as f:
        s = f.read()
    cnt = s.count(old)
    if cnt == 0 and s.count(new) == 1:
        print('SKIP(已改)', path, new[:20]); continue
    if cnt != 1:
        print('ABORT 命中数', cnt, path, old[:30]); sys.exit(1)
    shutil.copyfile(path, path + '.bak_ky' + stamp)
    s = s.replace(old, new)
    with io.open(path, 'w', encoding='utf-8', newline='') as f:
        f.write(s)
    ok += 1
    print('OK', path, new[:20])
print('done', ok)
