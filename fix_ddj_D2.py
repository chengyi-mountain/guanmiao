import io, sys, shutil, os

N52 = ("v: [\n"
       "            '［校·甲］「塞其兑」「开其兑」，帛书甲乙本并作「塞其阅（穴）」「启其阅」——兑、阅形近而讹，通行本沿之；' +\n"
       "            '帛书作「启」，今本作「开」者，避汉景帝刘启讳改。今从底本，出校存帛书之旧。'\n"
       "          ]")

N80 = ("v: [\n"
       "            '［校·甲］「小国寡民」「使有什伯之器而不用」「邻国相望，鸡犬之声相闻」，帛书甲乙本作「小邦寡民」' +\n"
       "            '「使有十百人器而毋用」「邻邦相望，鸡狗之声相闻」——「邦」避汉高祖刘邦讳改「国」；「什伯」帛书作「十百人」，' +\n"
       "            '即十人百人之谓，旧解为「什物」者非；犬、狗同物而异字。今从底本，出校存帛书之旧。'\n"
       "          ]")

JOBS = [('ddj52', N52), ('ddj80', N80)]
FILES = ['data/daodejing.js', 'data/daodejing-2.js']

for cid, note in JOBS:
    hit = None
    for f in FILES:
        s = io.open(f, encoding='utf-8').read()
        key = "id: '" + cid + "'"
        if key in s:
            hit = (f, s, s.index(key))
            break
    if not hit:
        print('XX 未找到 ' + cid); sys.exit(1)
    f, s, i = hit
    j = s.index('v: []', i)
    if s.find("id: '", i + 6, j) != -1:
        print('XX 越章 ' + cid); sys.exit(1)
    if s.find('［校·甲］', j - 200, j + 200) != -1:
        print('XX 疑似已改 ' + cid); sys.exit(1)
    if not os.path.exists(f + '.bak_1315b'):
        shutil.copy2(f, f + '.bak_1315b')
    s = s[:j] + note + s[j + len('v: []'):]
    io.open(f, 'w', encoding='utf-8', newline='').write(s)
    print('OK ' + cid + ' @ ' + f)
print('写回完成')
