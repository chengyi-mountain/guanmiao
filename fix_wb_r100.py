# -*- coding: utf-8 -*-
# R100：核「校记宣称王冰无释」三条——段31「形能」、汤液段15「五藏阳以竭」实有释，段21「端络」精化
import json, os, shutil, sys, datetime

D = 'data/'
T = json.load(open('_t2.json', encoding='utf-8'))

P = {}

P['a'] = (
 '［按·甲］「身常清」，「清」谓寒凉（清冷）；「数栗而寒」谓频频战栗而寒；「厥」谓四肢逆冷。'
 '「此阴阳更胜之变，病之形能也」，「形能」谓病之形态与能耐。'
 '王冰于此二句注止于病机（顾从德本 p76「阴胜则身寒」下只注「阴胜故能夏寒，甚故不能冬」），'
 '然于「能冬不能夏」下实出音训「能，奴代切。下能夏形能并同上」'
 '——王冰读「能」为「耐」，「能夏」「形能」之「能」并同此训，是「形能」之「能」王冰本有释，'
 '旧记「王冰无释」过重，已改；旧录所引「能，谓所能为」虽非注文原语，其义与王冰音训相合，'
 '不以「查无」全删。「身常清」之「清」王冰确无训，旧录「清谓寒凉」为本书训释，非注文。'
)

P['b'] = (
 '［校·甲］底本「五脏阳以竭也」，「以」通「已」。'
 '道藏本王冰注本此句下实有注：「不从毫毛，言生於内也。阴气内盛，阳气竭绝，不得入於腹中，'
 '故言五藏阳以竭也」——王冰就句义立训，而未单训「以」字；'
 '「以」通「已」为后世注家之说，旧录所引单训「以，已也」查无，已删。存字出校。'
)

P['c'] = (
 '［校·甲］底本「端络经脉」，「端络」谓审察经脉之循行端绪。'
 '按顾从德本 p69，王冰于此二字无释——其注自「会通六合」起，只释六合、气穴、属骨、表里诸名，'
 '不及「端络」；页内新校正「按《生气通天论》云：秋伤于湿，上逆而咳，发为痿厥」系上句'
 '「秋伤于湿」之校，与「端络」无涉。旧录「王冰注：端，谓端绪；络，谓络脉」为伪引，已删，出校存疑。'
 '一本「端络」作「端终」，非。'
)

bak = '.bak_' + datetime.datetime.now().strftime('%H%M')
src = {f: open(D + f, encoding='utf-8').read() for f in os.listdir(D) if f.endswith('.js')}

for k, new in P.items():
    old = T[k]
    hit = [f for f in src if src[f].count(old) >= 1]
    if len(hit) != 1:
        print(k, 'ABORT files:', hit); sys.exit(1)
    f = hit[0]
    if src[f].count(old) != 1:
        print(k, 'ABORT count', src[f].count(old)); sys.exit(1)
    shutil.copy2(D + f, D + f + bak)
    src[f] = src[f].replace(old, new, 1)
    open(D + f, 'w', encoding='utf-8').write(src[f])
    print(k, 'OK', f, len(old), '->', len(new))

print('done')
