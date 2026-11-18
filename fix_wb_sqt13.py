import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "「洞泄」谓泄之如洞（王冰注「洞，谓洞彻也」），非洞中之泄。"
new = ("「洞泄」谓泄之如洞、直下无阻，非「洞中之泄」。顾从德本 p51「春伤于风，邪气留连，乃为洞泄」下王冰注只作"
       "「**风气通肝，春肝木王，木胜脾土，故洞泄生也**」，未释「洞」字；旧录所引「洞，谓洞彻也」查无，已删，出校存疑。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
