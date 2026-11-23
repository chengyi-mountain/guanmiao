import io, sys, shutil

def n32():
    return ("v: [\n"
            "            '［校·甲］「道常无名」，帛书甲乙本、郭店楚简本、北大汉简本并作「道恒无名」；王弼、河上公以下诸本作「常」，' +\n"
            "            '乃避汉文帝刘恒讳改「恒」为「常」。今从底本作「常」，出校存三本之旧。'\n"
            "          ]")

def n37():
    return ("v: [\n"
            "            '［校·甲］「道常无为而无不为」，帛书甲乙本作「道恒无名」，郭店楚简本作「道恒亡为也」，北大汉简本作「道恒无为」，' +\n"
            "            '三本并无「而无不为」三字；王弼、河上公本则有之。帛书「无名」当是涉第 32 章语而误；郭店本另有相当于第 48 章之' +\n"
            "            '「亡为而亡不为」，可证「无为而无不为」之义非后人所增，惟此章三字于出土三本皆无，疑别本合两句为一。今从底本，出校两存。'\n"
            "          ]")

def n57():
    return ("v: [\n"
            "            '［校·甲］「以正治国」「国家滋昏」，帛书甲乙本并作「以正治邦」「邦家滋昏」——「邦」避汉高祖刘邦讳改「国」，' +\n"
            "            '全书「国」字多此类。今从底本作「国」，出校存帛书之旧。'\n"
            "          ]")

JOBS = [('data/daodejing.js', 'ddj32', n32),
        ('data/daodejing.js', 'ddj37', n37),
        ('data/daodejing-2.js', 'ddj57', n57)]

for f, cid, nfn in JOBS:
    s = io.open(f, encoding='utf-8').read()
    i = s.index("id: '" + cid + "'")
    j = s.index('v: []', i)
    if s.find("id: '", i + 6, j) != -1:
        print('XX 越章 ' + cid); sys.exit(1)
    if s.find('［校·甲］', j - 200, j + 200) != -1:
        print('XX 疑似已改 ' + cid); sys.exit(1)
    s = s[:j] + nfn() + s[j + len('v: []'):]
    if not f.endswith('bak_1300'):
        shutil.copy2(f, f + '.bak_1300') if not __import__('os').path.exists(f + '.bak_1300') else None
    io.open(f, 'w', encoding='utf-8', newline='').write(s)
    print('OK ' + f + ' ' + cid)
print('写回完成')
