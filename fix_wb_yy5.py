import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
bak = p + ".bak_" + time.strftime("%H%M%S")
shutil.copy2(p, bak)
s = io.open(p, encoding="utf-8").read()

old = "旧注（王冰、杨上善）以房事损益为释；"
new = "旧注（王冰、杨上善）以房事损益为释——王冰注「用谓房色也……然阴七可损，则海满而血自下；阳八宜益，交会而泄精。由此则七损八益理可知矣」（顾从德本 p76）；"
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
io.open(p, "w", encoding="utf-8", newline="").write(s.replace(old, new))
print("ok", bak)
