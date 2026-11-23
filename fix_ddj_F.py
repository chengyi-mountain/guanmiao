import io, sys, shutil, os

N31a = ("v: [\n"
        "            '［校·甲］「夫佳兵者」，帛书甲乙本作「夫兵者」，无「佳」字——旧说谓「佳」为「隹（唯）」之讹衍，帛书正作「夫兵者」，可证其说。' +\n"
        "            '今从底本，出校存帛书之旧。',\n"
        "            '［校·甲］「吉事尚左，凶事尚右」「以哀悲泣之」，帛书甲乙本作「吉事尚左，丧事尚右」「以悲哀莅之」——' +\n"
        "            '「丧」「凶」义近而帛书为长，「莅」谓临之，较「泣」字为得。今从底本，出校存帛书之旧。',\n"
        "          ]")

JOBS = [('ddj31', N31a)]
FILES = ['data/daodejing.js', 'data/daodejing-2.js']

for cid, note in JOBS:
    hit = None
    for f in FILES:
        s = io.open(f, encoding='utf-8').read()
        k = "id: '" + cid + "'"
        if k in s:
            hit = (f, s, s.index(k))
            break
    if not hit:
        print('XX 未找到 ' + cid); sys.exit(1)
    f, s, i = hit
    j = s.index('v: []', i)
    if s.find("id: '", i + 6, j) != -1:
        print('XX 越章 ' + cid); sys.exit(1)
    if s.find('［校·甲］', j - 200, j + 200) != -1:
        print('XX 疑似已改 ' + cid); sys.exit(1)
    if not os.path.exists(f + '.bak_1455'):
        shutil.copy2(f, f + '.bak_1455')
    s = s[:j] + note + s[j + len('v: []'):]
    io.open(f, 'w', encoding='utf-8', newline='').write(s)
    print('OK ' + cid + ' @ ' + f)
print('写回完成')
