import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "「魄汗」即汗（魄，白也，汗出于肺，肺藏魄，王冰注「魄汗，谓汗之白色者也」）；"
new = ("「魄汗」即汗（魄，白也，汗出于肺，肺藏魄）。顾从德本 p47「魄汗未尽」下王冰注只释全句作「**汗出未止，形弱气消，风寒薄之，穴俞随闭，热藏不出，以至于秋，秋阳复收，两热相合，故令振栗，寒热相移，以作疟也**」，"
       "无「魄汗，谓汗之白色者也」之训；旧录所引查无，已删，出校存疑。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
