import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "「亟」读为急（王冰注「亟，急也」），谓阴藏精而能急起以应阳之用；"
new = ("「亟」读为**数**（顾从德本 p49 王冰注「**言在人之用也。亟，数也**」——旧录作「亟，急也」，查无，已正），"
       "谓阴藏精而屡起以应阳之用；")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
