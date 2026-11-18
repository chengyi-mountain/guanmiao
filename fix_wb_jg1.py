import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "「收受」谓所收所受（王冰注「收受，谓四时之所收取而禀受也」），即五脏各于四时有所禀受。"
new = ("「收受」谓所收所受，即五脏各于四时有所禀受。此句之下王冰无释（顾从德本 p57 该句跨两列，"
       "「帝曰五藏应四时各有收受乎」下无小字注，径接「岐伯曰有东方青色」正文；旧录所引「收受，谓四时之所收取而禀受也」查无，已删，出校存疑）。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
