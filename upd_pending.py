import io, sys

p = '待决与卡点.md'
lines = io.open(p, encoding='utf-8').read().split('\n')
new = ('- **阴阳别论「肝至悬绝急」＝空校（已实证，已按甲案执行）**：正文、校记所引底本、所引通行本三者逐字码点全同'
       '（`U+809D U+81F3 U+60AC U+7EDD U+6025`），加顾本 p89 原叶与四个外部通行本来源印证。2026-11-23 用户拍板取**甲案**，'
       '已落数据：［校·甲］改［按·甲］，首句改写为「此条无校可出……旧记『通行本作』云云实为底本复写之误，已删」，'
       '释义与伪引之删照旧保留（`fix_nj_yybl.py`，备份 `data/neijing.js.bak_1240`）。等级仍计甲级 1 条，故甲乙丙与 8,796 总数不变。'
       '原文详见《两本并引复核》第三节。')

hit = [i for i, l in enumerate(lines) if l.startswith('- **阴阳别论「肝至悬绝急」＝空校（已实证）**')]
print('命中行', hit)
if len(hit) != 1:
    sys.exit(1)
lines[hit[0]] = new
io.open(p, 'w', encoding='utf-8', newline='').write('\n'.join(lines))
print('已替换')
