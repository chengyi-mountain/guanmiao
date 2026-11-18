import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("（王冰注「迫近，谓近于身也；以微，谓微妙也」）",
  "（顾从德本 p148 王冰注作「言五色五脉变化之要道，迫近于天常而又微妙」——旧录作「迫近，谓近于身也；以微，谓微妙也」，查无，已正）"),
 ("（王冰注「女子色见于右为逆，左为从；男子色见于左为逆，右为从」）",
  "（顾从德本 p149 王冰注作「左为阳，故男子右为从而左为逆；右为阴，故女子右为逆而左为从」，又「色见于上者，伤神之兆也，故逆」「色见于下者，病生之气也，故从」；旧录语序改易、节略过甚，已正）"),
 ("（王冰注「易，谓变革常度也」）",
  "（顾从德本 p149 王冰注作「易，男子色见于左，是曰重阳，女子色见于右，是曰重阴，气极则反，故皆死也」；旧录所引「易，谓变革常度也」查无，已删）"),
 ("王冰注「反他，谓反常也」即以「反常」释之。",
  "顾从德本 p149「阴阳反他」句下王冰无释，只有新校正「按阴阳应象大论云：阴阳反作」——旧录所引「反他，谓反常也」查无，已删。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 4 处")
