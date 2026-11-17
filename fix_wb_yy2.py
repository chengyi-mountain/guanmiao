import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
bak = p + ".bak_" + time.strftime("%H%M%S")
shutil.copy2(p, bak)
s = io.open(p, encoding="utf-8").read()

old = "旧注（王冰）以前「食」为销铄、后「食」为仰养，本书从之"
new = "王冰注「气生壮火，故云壮火食气；少火滋气，故云气食少火」，前「食」为销铄、后「食」为仰养，本书从之"
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", bak)
