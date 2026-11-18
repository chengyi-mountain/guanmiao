import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "「不应」谓其数不相当（王冰注「不应，谓不应天地阴阳之数」），非「不应答」之义。"
new = ("「不应」谓其数不相当，非「不应答」之义。此句王冰无释（顾从德本 p83「今三阴三阳不应阴阳，其故何也」一句跨列直下，下无小字，"
       "只前句「不可胜数然其要一也」有注「一谓离合也。虽不可胜数，然其要妙以离合推步，悉可知之」；旧录所引「不应，谓不应天地阴阳之数」查无，已删，出校存疑）。"
       "同页「天为阳，至成一岁」上有识重小注「与六节藏象篇重」，可证此篇与《六节藏象论》文字重出。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
