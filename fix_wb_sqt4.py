import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
bak = p + ".bak_" + time.strftime("%H%M%S")
shutil.copy2(p, bak)
s = io.open(p, encoding="utf-8").read()

old = "王冰注「德全，谓不犯养生之道也」，其实即上八段所言之总名，非别有德。"
new = "王冰注「不涉于危，故德全也」，又引《庄子》「执道者德全，德全者形全，形全者圣人之道也」，其实即上八段所言之总名，非别有德。"
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", bak)
