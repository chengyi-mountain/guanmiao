import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
bak = p + ".bak_" + time.strftime("%H%M%S")
shutil.copy2(p, bak)
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("「因其衰而彰之」谓正气衰者宜补益以彰之（王冰注「彰，谓彰著其气」）。",
  "「因其衰而彰之」谓正气衰者宜补益以彰之（王冰注「因病气衰，攻令邪去，则真气坚固，血色彰明」，顾从德本 p81）。"),
 ("「渍形以为汗」，谓以汤液浸渍身体取汗（王冰注「渍，谓浸渍也」）；「按而收之」，谓按摩之使邪收敛；",
  "「渍形以为汗」，谓以汤液浸渍身体取汗（此句王冰不释「渍」字，其注为「邪谓风邪之气，风中有表则汗而发之」，顾从德本 p82；旧录「渍，谓浸渍也」为伪引，已删）；「按而收之」，谓按摩之使邪收敛（王冰注「慓，疾也；悍，利也，气候疾利，则按之以收敛也」）；"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:16]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", bak)
