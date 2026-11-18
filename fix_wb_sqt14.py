import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "王冰注「谷气」，是王冰本原作「谷」。今从通行本作「骨」，出校存异。"
new = ("顾从德本 p53「如是则骨气以精」下王冰只于「谨道如法，长有天命」注「**是所谓修养天真之至道也**」，"
       "**并未出「谷气」二字**；旧录称「王冰注『谷气』，是王冰本原作『谷』」，查无实据，已删，出校存疑。"
       "今从通行本作「骨」，出校存异。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
