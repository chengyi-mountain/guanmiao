import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("亦为卷三之末篇。篇题「移精变气」",
  "亦为卷四之第二篇（顾从德本 p135 卷四首叶五篇之目：异法方宜论、移精变气论、汤液醪醴论、玉版论要篇、诊要经终论；旧录「卷三之末篇」误，卷三末篇是五藏别论）。篇题「移精变气」"),
 ("亦为卷四之首。篇题「汤液醪醴」",
  "为卷四之第三篇（顾从德本 p135 卷四首叶五篇之目，首篇为异法方宜论；旧录「卷四之首」误）。篇题「汤液醪醴」"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2 处")
