import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("（凶凶，喧扰粗莽之状，王冰注「粗工，谓粗略之工也；凶凶，谓不慎密也」）",
  "（凶凶，喧扰粗莽之状。顾从德本 p142 王冰注「粗谓粗略也。凶凶，谓不料事宜之可否也」，其下另有小注「意义粗略，不精审也」；旧录作「粗工，谓粗略之工也；凶凶，谓不慎密也」，两语皆非原文，已正）"),
 ("（王冰注「暮世，谓近世也」）",
  "（顾从德本 p141「暮世之治病也则不然」下王冰无释，「暮世，谓近世也」查无，旧录所引当系后人注语，已删；出校存疑）"),
 ("（王冰注「因，谓因问而得之」）",
  "（顾从德本 p143 王冰注「因问而得之也」，旧录衍「谓」字，已正）"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 3 处")
