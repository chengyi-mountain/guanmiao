# -*- coding: utf-8 -*-
"""R73：R69 两条措辞冲突收口（只动校记措辞与今译，不动正文）
1) 抱朴子·祛惑 段22：甲条「当作鹪明」与乙条「据丛刊本补鹇」并存 → 甲条补表态「今从丛刊本，存两说」；今译「鹪□」补实为「鹪鹇」。
2) 抱朴子·擢才 段0：校记只写「当作衮龙」未表态 → 补「未改，存底本」。
"""
import io, sys, shutil, datetime

PAIRS = [
 ('data/baopuzi-3.js',
  '此当作「鹪明」。',
  '此当作「鹪明」；然丛刊本作「鹇」，今从丛刊本作「鹪鹇」，两说并存。'),
 ('data/baopuzi-3.js',
  '幽昌、鹪□、腾黄、吉光之类',
  '幽昌、鹪鹇、腾黄、吉光之类'),
 ('data/baopuzi-4.js',
  '底本「兖龙」，当作「衮龙」（衮服龙纹）。',
  '底本「兖龙」，当作「衮龙」（衮服龙纹）；未改，存底本。'),
]
stamp = datetime.datetime.now().strftime('%H%M')
for path, old, new in PAIRS:
    t = io.open(path, encoding='utf-8').read()
    n = t.count(old)
    if n != 1:
        print('✗ %s 命中 %d：%s' % (path, n, old)); sys.exit(1)
    shutil.copy2(path, path + '.bak_xz2' + stamp)
    io.open(path, 'w', encoding='utf-8', newline='').write(t.replace(old, new))
    print('✓ %s  «%s…» → «%s…»' % (path, old[:18], new[:18]))
