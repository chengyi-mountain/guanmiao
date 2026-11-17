import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
bak = p + ".bak_" + time.strftime("%H%M%S")
shutil.copy2(p, bak)
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("厥逆之气上行，则血脉胀满而形色脱失。",
  "厥逆之气上行，满于经脉，则神气浮越，离形而去。"),
 ("（王冰注「气逆上行，满于经脉，神气浮越，去离形骸」）。此为气逆致神散之危候。",
  "（王冰注「厥气，逆也。逆气上行，满乎经脉，则神气浮越，去离形骸矣」，顾从德本 p68）。此为气逆致神散之危候。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:12]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", bak)
