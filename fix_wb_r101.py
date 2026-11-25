# -*- coding: utf-8 -*-
# R101：针解段8 引新校正字数与「佇」字，据顾本 p465 影印订正
import json, os, shutil, sys, datetime

D = 'data/'
T = json.load(open('_t3.json', encoding='utf-8'))

old = T['z']
new = (
 '［校·甲］底本末段自「人一以观动静」起、至「一四方各作解」止（顾从德刻本 p464–p465）；'
 '「九窍三百六十五」六字底本无，为通行校本所题，本书从通行本补题而存之。'
 '王冰注此段曰「此一百二十四字，蠹简烂文，义理残缺，莫可寻究，而上古书故且载之以佇后之具本也」'
 '（p465），新校正承之作字数校记「详王氏云一百二十四字，今有一百二十三字，又亡一字」'
 '（按顾本 p465 正文实一百二十二字，故云亡一字；旧录作「一百二十二字，亡二字」，误，已正），'
 '并无「文不相属，义无所取」之评，旧录所引误。'
 '历代注家多以「存疑」处之；本书照录原文，不加句读之强解——此段义不可通，非本书之失校，'
 '乃底本残损使然，与《脉解》之「据通行本补整节」同一处例而言之。'
)

bak = '.bak_' + datetime.datetime.now().strftime('%H%M')
src = {f: open(D + f, encoding='utf-8').read() for f in os.listdir(D) if f.endswith('.js')}
hit = [f for f in src if src[f].count(old) >= 1]
if len(hit) != 1:
    print('ABORT files:', hit); sys.exit(1)
f = hit[0]
if src[f].count(old) != 1:
    print('ABORT count', src[f].count(old)); sys.exit(1)
shutil.copy2(D + f, D + f + bak)
open(D + f, 'w', encoding='utf-8').write(src[f].replace(old, new, 1))
print('OK', f, len(old), '->', len(new))
