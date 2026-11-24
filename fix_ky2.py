# -*- coding: utf-8 -*-
# R94：空校第三遍所得两处措辞订正（同字充异文／语序含混），不改字、不改条数
import sys, time, shutil, io

targets = [
    ('data/zunsheng-2.js',
     '一本作「类此并增入而不置」，四库本「置」作「废」',
     '四库本「置」作「废」'),
    ('data/zunsheng-2.js',
     '**义两可，本站从万历雅尚斋本**',
     '**义两可，本站从底本（万历雅尚斋本）作「置」**；一本与底本同，无异文。'),
    ('data/baopuzi.js',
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
