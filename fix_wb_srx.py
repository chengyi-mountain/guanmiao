import sys, shutil, time, io
p = r'C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js'
t = io.open(p, encoding='utf-8').read()

PAIRS = [
 ('大钟、照海、复溜、交信、筑宾、阴谷，左右倍之',
  '太冲、复溜、阴谷（足少阴三穴）、照海、交信、筑宾（阴跷三穴），左右倍之'),
 ('外陵、大巨、水道、归来、气冲',
  '外陵、大巨、水道、归来、气街（《甲乙经》作「气冲」）'),
 ('25＋20＋12＝五十七，与篇题、结句恰合，数与名两皆可核。',
  '25＋20＋12＝五十七，与篇题、结句恰合。惟王冰注于踝上一组仅举五穴（太冲、复溜、阴谷、照海、交信、筑宾中王氏自云「兼此数之犹少一穴」），第六穴未指，后人或以「太溪」补之，非王氏之旧——故此处数可核而名差一。'),
 ('（如「中膂内俞」一作「中膂俞」，「气冲」即「气街」）',
  '（如「中膂内俞」王冰注原即作「中膂内俞」，一作「中膂俞」；「气街」王冰注作「气街」，《甲乙经》作「气冲」）'),
]

for k, (o, n) in enumerate(PAIRS, 1):
    c = t.count(o)
    print('pair%d hits=%d' % (k, c))
    if c != 1:
        sys.exit(1)

shutil.copy2(p, p + '.bak_' + time.strftime('%H%M'))
for o, n in PAIRS:
    t = t.replace(o, n)
io.open(p, 'w', encoding='utf-8').write(t)
print('written')
