import sys, shutil, time, io
p = r'C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js'
t = io.open(p, encoding='utf-8').read()

A1 = '非四库原卷次，卷二十二之名循此例。'
N1 = ('非四库原卷次，卷二十二之名循此例。惟顾从德刻本此篇实在**卷十九之首**：p591 卷首叶大题'
      '「重廣補註黃帝內經素問卷第十九」，目次列「天元紀大論、五運行大論、六微旨大論」三目，'
      '「天元紀大論篇第六十六」篇题与「黃帝問曰：天有五行御五位」正文同叶。顾本作十九、'
      '通行四库本作十八，两本卷次不合，本书不用两本原卷次，只记其异待访。')
A2 = '非四库原卷次，卷二十三之名循此例。'
N2 = ('非四库原卷次，卷二十三之名循此例。顾从德刻本此篇亦在卷十九（p591 卷首目次第二目'
      '「五運行大論」），与天元纪、六微旨同卷；p594、p595 二叶之页序与书页次序倒置'
      '（p594 已是五运行「阴阳之道路也」正文，p595 反为天元纪末「太虚寥廓」），篇题叶须细勘。')
A3 = '非四库原卷次，卷二十四之名循此例。'
N3 = ('非四库原卷次，卷二十四之名循此例。顾从德刻本此篇亦在卷十九（p591 卷首目次第三目'
      '「六微旨大論」），与天元纪、五运行同卷。')

for k, (o, n) in enumerate([(A1, N1), (A2, N2), (A3, N3)], 1):
    c = t.count(o)
    print('p%d hits=%d' % (k, c))
    if c != 1:
        sys.exit(1)

shutil.copy2(p, p + '.bak_' + time.strftime('%H%M'))
for o, n in [(A1, N1), (A2, N2), (A3, N3)]:
    t = t.replace(o, n)
io.open(p, 'w', encoding='utf-8').write(t)
print('written')
