import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("灵兰，即灵台兰室（王冰注「灵兰室，黄帝之书府也」），谓其典藏于黄帝书府而为秘要之典。",
  "灵兰，即灵台兰室，黄帝藏书之所（顾从德本 p108「藏灵兰之室，以传保焉」王冰注只作「秘之至也」，旧录「灵兰室，黄帝之书府也」查无此注，已删），谓其典藏于秘府而为秘要之典。"),
 ("素问卷二至此四篇全成（第五阴阳应象、第六阴阳离合、第七阴阳别论、第八灵兰秘典）。",
  "素问卷二至此三篇全成（第五阴阳应象、第六阴阳离合、第七阴阳别论）；第八灵兰秘典已入卷三（顾从德本 p105 卷三首叶四篇之目，此篇居首）。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2 处")
