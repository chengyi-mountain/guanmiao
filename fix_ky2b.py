# -*- coding: utf-8 -*-
# R94b：收尾两处——遵生补正句号重复；祛惑语序订正（落在 baopuzi-3.js）
import sys, time, shutil, io

targets = [
    ('data/zunsheng-2.js',
     '；一本与底本同，无异文。。',
     '；一本与底本同，无异文。'),
    ('data/baopuzi-3.js',
     '慎校本、宝颜堂本作「皆方」为「正方」',
     '慎校本、宝颜堂本「皆方」作「正方」'),
]

stamp = time.strftime('%H%M')
ok = 0
backed = set()
for path, old, new in targets:
    with io.open(path, encoding='utf-8') as f:
        s = f.read()
    cnt = s.count(old)
    if cnt == 0 and s.count(new) == 1:
        print('SKIP(已改)', path); continue
    if cnt != 1:
        print('ABORT 命中数', cnt, path, old[:24]); sys.exit(1)
    if path not in backed:
        shutil.copyfile(path, path + '.bak_ky' + stamp); backed.add(path)
    s = s.replace(old, new)
    with io.open(path, 'w', encoding='utf-8', newline='') as f:
        f.write(s)
    ok += 1
    print('OK', path, old[:18])
print('done', ok)
