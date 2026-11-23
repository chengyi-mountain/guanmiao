import io, sys, shutil, os

N18 = ("v: [\n"
       "            '［校·甲］「国家昏乱，有忠臣」，帛书甲乙本作「邦家昏乱，焉有贞臣」——「邦」避汉高祖刘邦讳改「国」；' +\n"
       "            '帛书作「贞臣」，「忠臣」当出后人所改；四句帛书并作「焉有」，今本省「焉」。今从底本，出校存帛书之旧。'\n"
       "          ]")

N64 = ("v: [\n"
       "            '［校·甲］「九层之台，起于累土；千里之行，始于足下」，帛书甲乙本作「九成之台，作于累土；百仞之高，始于足下」——' +\n"
       "            '「成」「层」、「作」「起」并为异文；帛书「百仞之高」承上文「九成之台」言其高，与「始于足下」相俪，'\n"
       "            '今本改作「千里之行」则另起一义。今从底本，出校存帛书之旧。'\n"
       "          ]")

N81 = ("v: [\n"
       "            '［校·甲］「善者不辩，辩者不善」在「知者不博，博者不知」之前，帛书甲乙本次序作「知者不博，博者不知。' +\n"
       "            '善者不多，多者不善」——帛书「善者不多」谓善者不积，正与下文「圣人无积」相承；今本作「善者不辩」并移置于前。'\n"
       "            '今从底本，出校存帛书之旧。'\n"
       "          ]")

JOBS = [('ddj18', N18), ('ddj64', N64), ('ddj81', N81)]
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
    if not os.path.exists(f + '.bak_1440'):
        shutil.copy2(f, f + '.bak_1440')
    s = s[:j] + note + s[j + len('v: []'):]
    io.open(f, 'w', encoding='utf-8', newline='').write(s)
    print('OK ' + cid + ' @ ' + f)
print('写回完成')
