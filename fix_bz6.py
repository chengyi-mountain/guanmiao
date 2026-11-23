# -*- coding: utf-8 -*-
# 六条补注落笔（甲案：按语末尾增「旧注：……」一节，原按语不动）
# 用法： python -X utf8 fix_bz6.py          仅演练
#        python -X utf8 fix_bz6.py --apply  写盘（改前 .bak_bz_<时分>）
import io, sys, time, shutil

APPLY = '--apply' in sys.argv

JOBS = [
 # (文件, 锚点（按语末句）, 追加文字)
 ('data/neijing.js',
  '此为「六节」之实数。',
  '旧注：王冰注云『十日，谓甲乙丙丁戊己庚辛壬癸之日也。十者天地之至数也，易系辞曰天九地十，则其义也。六十日而周甲子之数，甲子六周而复始，则终一岁之日，是三百六十日之岁法，非天度之数也。此盖十二月各三十日者，若除小月，其日又差也。』（见顾从德本 p111）'),
 ('data/neijing.js',
  '以干支五行配五脏死日之说，为汉代阴阳五行医学之典型。',
  '旧注（原注逐脏分释）：王冰于「肝见庚辛死」下云『金伐肝木也』，心条『壬癸为水，减心火也』，脾条『甲乙为木，克脾土也』，肺条『丙丁为火，铄肺金也』，肾条『戊己为土，刑肾水也』；于「是为真脏见，皆死」下云『此亦通明三部九候论中真脏脉见者胜死也』。（见顾从德本 p179）'),
 ('data/neijing.js',
  '此句总上五段之「大汗」。',
  '旧注：王冰于「先腰痠痛」下云『腰者肾之府，故先腰痠痛也』；又释胻痠苦渴云『肾之脉自循内踝之后，上腨内，出腘内廉，又直行者从肾上贯肝鬲，入肺中，循喉咙，侠舌本』，故胻痠而苦渴数饮、身热。（见顾从德本 p305；通行本别作「肾主骨」「肾为水藏，津液不能上资」一路，义同而语异）'),
 ('data/lingshu.js',
  '所胜者克之，故曰「火胜金」云云。',
  '旧注：马莳云『火日克金，死可必矣』（心『水日克火』、脾『木日克土』、肾『土日克水』、肝『金日克木』；原刻肾条作「土日克木」，当作「水」）；张介宾云『肺金畏火，故危于丙丁』『心火畏水，故危于壬癸』『脾土畏木，故死于甲乙』『肾水畏土，故死于戊己』『肝木畏金，故死于庚辛』；张志聪云『丙笃丁死，肺脏之气死于内也』。'),
 ('data/lingshu.js',
  '与十二月配足经之左右相对成两套。',
  '旧注：马莳云『此言手之十指，合十日之十干者，以其皆为阳也……所谓阳明者，以少太二阳之火并合也』；杨上善云『丙丁为阳明者，丙为五月，丁为六月，皆是南方火也。二火合明，故曰阳明也』。'),
 ('data/lingshu.js',
  '牡牝之分，以肝心为阳、脾肺肾为阴。',
  '旧注：张介宾云『春之生，阳气升也。夏之长，阳气盛也。秋之收，阳气降也。冬之藏，阳气伏也。是气之常，皆以阳气为言也』。按语「牡牝」一目自原文推得，旧注未及此目。'),
]

bak = {}
if APPLY:
    stamp = time.strftime('%H%M')
    for f, a, ad in JOBS:
        if f not in bak:
            b = f + '.bak_bz_' + stamp
            shutil.copy(f, b)
            bak[f] = b
            print('backup ->', b)

ok = True
texts = {}
for f, a, ad in JOBS:
    if f not in texts:
        texts[f] = io.open(f, encoding='utf-8').read()
    t = texts[f]
    c = t.count(a)
    print('[%s] 锚点命中 %d : %s' % (f.split('/')[-1], c, a[:18]))
    if c != 1:
        ok = False
        continue
    # 把追加文字插在该锚点之后（即按语收尾「」之前）
    texts[f] = t.replace(a, a + ad, 1)

if not ok:
    print('ABORT：有锚点非唯一，未写盘')
    sys.exit(1)

if APPLY:
    for f, t in texts.items():
        io.open(f, 'w', encoding='utf-8', newline='').write(t)
    print('APPLIED', ', '.join(texts.keys()))
else:
    print('DRY-RUN OK（6/6 唯一命中）')
