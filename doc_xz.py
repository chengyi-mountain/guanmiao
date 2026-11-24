# -*- coding: utf-8 -*-
"""R71e：改字后同步三份文档的现账数字（原样字符 1,148,366／meta 汉字 942,913／差额 205,447）"""
import io, sys, shutil, datetime
FILES = ['项目现状.md', '校勘说明.md', '总目.md']
REP = [('1,148,361', '1,148,366'), ('942,909', '942,913'), ('205,452', '205,447')]
stamp = datetime.datetime.now().strftime('%H%M')
for f in FILES:
    t = io.open(f, encoding='utf-8').read()
    before = [t.count(a) for a, b in REP]
    shutil.copy2(f, f + '.bak_xzdoc' + stamp)
    for a, b in REP:
        t = t.replace(a, b)
    io.open(f, 'w', encoding='utf-8', newline='').write(t)
    print('✓ %s  替换次数 %s' % (f, before))
