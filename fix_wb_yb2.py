import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("王冰注「和本，谓和其根本也」；一本作「和本曰昧」，非。今从底本。",
  "顾从德本 p92 王冰注「阴谓五神藏也。言五藏之所以能生，而全天真和气者，以各得自从其和性而安静尔。苟乖所适，则为他气所乘，百端之病由斯而起」；旧录「和本，谓和其根本也」非原文，为伪引，已删。一本作「和本曰昧」，非。今从底本。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:20]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok")
