import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "（王冰注「脾气不足，则九窍不通，名曰重强，谓脏气重迭，气强而为病也」）"
new = "（顾从德本 p200 王冰注「**脾之孤藏以灌四傍，今病则五藏不和，故九窍不通也。《八十一难经》曰：五藏不和则九窍不通。重谓藏气重叠，强谓气不和顺**」——旧引「气强而为病」为改写，已正）"
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", n)
