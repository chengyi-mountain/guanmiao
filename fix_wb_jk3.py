import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
bak = p + ".bak_" + time.strftime("%H%M%S")
shutil.copy2(p, bak)
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("（王冰注「肾气化为二阴」）",
  "（王冰注「水精之气，其神志，肾藏精，阴泄注，故开窍于二阴也」）"),
 ("王冰注「谿，谓肉之小会也」",
  "王冰注「谿谓肉之小会也」，又与《气穴论》「肉之小会为谿」互证"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:16]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", bak)
