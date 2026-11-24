# -*- coding: utf-8 -*-
"""R75：同段两条校记自相矛盾，补衔接语（与 R74 金丹/交际同型；正文均已按后说补实）
1 论仙段5「若谓人□正性」：无善本可据补 → 丛刊本作禀据补（正文已作「禀」）
2 对俗段2「金天据九□」：当为九扈、无善本可据补 → 与第四条（丛刊本作雁、未敢径补）对看
3 交际段17「亦无以□□」：以□存之 → 据补「往者」（正文已作「亦无以往者」）
"""
import io, sys, shutil, datetime

PAIRS = [
 ('data/baopuzi.js',
  '底本「若谓人□正性」阙一字，鲁藩本同阙，无善本可据补。',
  '底本「若谓人□正性」阙一字，鲁藩本同阙，初无善本可据补；后检丛刊本作「禀」，已补作「禀」，见本条次条。'),
 ('data/baopuzi.js',
  '「金天据九□以正时」，底本阙一字，据文义当为「九扈」，无善本可据补。',
  '「金天据九□以正时」，底本阙一字，据文义当为「九扈」，初无善本可据补；丛刊本作「雁」，未敢径补，详见本条第四条。'),
 ('data/baopuzi-4.js',
  '「亦无以」下原有脱文，阙字不可考，以□存之。',
  '「亦无以」下原有脱文，阙字不可考，暂以□存之；后据丛刊本补「往者」，已落正文，见本条次条。'),
]
stamp = datetime.datetime.now().strftime('%H%M')
for path, old, new in PAIRS:
    t = io.open(path, encoding='utf-8').read()
    n = t.count(old)
    if n == 0 and t.count(new) == 1:
        print('- %s 已落字，跳过' % path); continue
    if n != 1:
        print('✗ %s 命中 %d：%s' % (path, n, old[:30])); sys.exit(1)
    shutil.copy2(path, path + '.bak_xz4' + stamp)
    io.open(path, 'w', encoding='utf-8', newline='').write(t.replace(old, new))
    print('✓ %s  «%s…»' % (path, old[:26]))
