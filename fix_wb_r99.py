# -*- coding: utf-8 -*-
# R99：三条素问校记改写（痹论段33 结案、离合真邪段0 更正异文归属、生气通天段12 补注文）
import json, os, shutil, sys, datetime

D = 'data/'
T = json.load(open('_t.json', encoding='utf-8'))

P = {}

P['bl'] = (
 '［校·甲］底本（顾本 p410）正文作「逢寒則蟲」，句下王冰注「蟲謂皮中如蟲行，縱謂縱緩不相就」；'
 '新校正云「按甲乙經蟲作急」。是「蟲」確为王冰所訓之字，非訛字。'
 '《太素》痹論正文作「逢寒則急，逢濕則縱」，蕭延平平按明言「《素問》『則急』作『則蟲』」'
 '——《太素》《甲乙經》並作「急」，與底本並行，屬傳本異文，非底本之誤。'
 '本書從底本作「虫」，出校記「急」一說。'
)

P['lh'] = (
 '［校·甲］底本「补泻于荣输」，「荣」当作「荥」（荥输，谓五输穴之荥穴与输穴，'
 '作「荣」则与「荣卫」之荣相混）。两系异文：顾从德本系统经文电子本作「补泻于荥输」，'
 '道藏本王冰注本作「补写於荣输」（王氏所据本亦作「荣」）。'
 '底本该行 p272 上半整片裁切不可辨，两系并存，今据文义从「荥」，径改出校，待影印复勘。'
)

P['sqt12'] = (
 '［按·甲］「纵，其若不容」，「纵」谓筋弛纵，「不容」谓不能容受、不能为我所用。'
 '顾从德本 p46 此句下王冰注作「怒而過用，氣或迫筋，筋絡內傷」，'
 '道藏本王冰注本此下续有「機關縱緩，形容痿廢，若不維持」三句'
 '——王冰以「機關縱緩」释「纵」，而未单出训诂式之「纵，缓也」，「不容」亦无「不得用」之训；'
 '旧录所引查无，已删，出校存疑。「不容」作「不得用」解，为本书之说。'
)

bak = '.bak_' + datetime.datetime.now().strftime('%H%M')
files = [f for f in os.listdir(D) if f.endswith('.js')]
src = {f: open(D + f, encoding='utf-8').read() for f in files}

for k, new in P.items():
    old = T[k]
    if old == new:
        print(k, 'SKIP same'); continue
    hit = [f for f in files if src[f].count(old) >= 1]
    if len(hit) != 1:
        print(k, 'ABORT hit files:', hit); sys.exit(1)
    f = hit[0]
    n = src[f].count(old)
    if n != 1:
        print(k, 'ABORT count', n); sys.exit(1)
    shutil.copy2(D + f, D + f + bak)
    src[f] = src[f].replace(old, new, 1)
    open(D + f, 'w', encoding='utf-8').write(src[f])
    print(k, 'OK', f, '->', len(new))

print('done')
