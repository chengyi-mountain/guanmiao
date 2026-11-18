import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("（王冰注「祝由，谓祝说病由，不劳针石」）",
  "（顾从德本 p139 王冰原注作「是以移精变气，无假毒药，祝说病由，不劳针石而已」——语在长注末句，非专训「祝由」二字；旧录节略改写作「祝由，谓祝说病由，不劳针石」，已还其原文。又新校正引全元起云「祝由，南方神」，是六朝旧说以祝由为南方之神，与此本「祝说病由」之解并存）"),
 ("（王冰注「僦贷季，岐伯之师也」）",
  "（顾从德本 p139 王冰注「岐伯祖世之师僦贷季也」——旧录节略作「岐伯之师」，漏「祖世」二字，已还原文）"),
 ("（王冰注「谓能远死近生，故曰圣王」）",
  "（顾从德本 p140 王冰注「上帝闻道勤而行之，生道以长，惟圣王乃尔而常用也」；上句「所以远死而近生」之注则作「观色脉之臧否，晓死生之征兆，故能常远于死而近于生也」；旧录「谓能远死近生，故曰圣王」查无，已删）"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 3 处")
