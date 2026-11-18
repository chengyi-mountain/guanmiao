import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "为卷五之三。篇名「经脉别论」：别，谓辨别（王冰注「别，谓辨别经脉之常与变」）；"
new = ("为卷七之首（顾从德本 p223 卷七卷首叶，同叶篇目有藏气法时论、宣明五气篇、血气形志篇；"
       "旧记「卷五之三」误，新校正云「按全元起本在第四卷中」，可参）。篇名「经脉别论」："
       "**王冰于篇题下无注**（p223 篇题下只有新校正一行，旧引「别，谓辨别经脉之常与变」查无，已删，出校存疑）；"
       "「别」取辨别之义，谓辨经脉之常与变，非经脉循行之常；")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", n)
