import io, sys, shutil, os

NOTE10 = ("v: [\n"
          "            '［校·甲］「涤除玄览」，帛书甲乙本作「涤除玄鉴」——览、鉴形近，通行本沿误；「专气致柔」，帛书作「抟气致柔」，' +\n"
          "            '抟谓聚也，与「致柔」相承。今从底本作「玄览」「专气」，出校存帛书之旧。',\n"
          "            '［校·甲］「爱民治国，能无知乎」「天门开阖」，帛书甲乙本作「爱民治邦，能毋以智乎」「天门启阖」——' +\n"
          "            '「邦」避汉高祖刘邦讳改「国」，「启」避汉景帝刘启讳改「开」；「无知」帛书作「毋以智」，谓不用智巧，' +\n"
          "            '与下句「明白四达，能无知乎」之「无知」同道。今从底本，出校存帛书之旧。',\n"
          "          ]")

NOTE39 = ("v: [\n"
          "            '［校·甲］「侯王得一以为天下贞」，帛书甲乙本作「天下正」；「贞」「正」古通，惟帛书他章「正」字屡见，' +\n"
          "            '此作「正」为长。今从底本作「贞」，出校存帛书之旧。'\n"
          "          ]")

JOBS = [('data/daodejing.js', 'ddj10', NOTE10),
        ('data/daodejing.js', 'ddj39', NOTE39)]

for f, cid, note in JOBS:
    s = io.open(f, encoding='utf-8').read()
    i = s.index("id: '" + cid + "'")
    j = s.index('v: []', i)
    if s.find("id: '", i + 6, j) != -1:
        print('XX 越章 ' + cid); sys.exit(1)
    if s.find('［校·甲］', j - 200, j + 200) != -1:
        print('XX 疑似已改 ' + cid); sys.exit(1)
    s = s[:j] + note + s[j + len('v: []'):]
    io.open(f, 'w', encoding='utf-8', newline='').write(s)
    print('OK ' + cid)
print('写回完成')
