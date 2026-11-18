import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()
old = "古以此篇所论刻于玉版（王冰注「玉版，谓玉之版也」），故名"
new = "古以此篇所论刻于玉版，故名（顾从德本 p147 篇题下王冰无注，只有新校正「按全元起本在第三卷」——旧录所引「玉版，谓玉之版也」查无，已删；「著之玉版」之语在本篇正文，其注见「命曰合玉机」下「玉机，篇名」）"
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
