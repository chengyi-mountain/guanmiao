import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "「眇中清」——眇，谓季胁下空软之处（王冰注「眇，谓季胁下空软处也」），清，谓清冷。"
new = ("「**䏚**中清」（顾从德本 p199 大字实作「**䏚**」，从月从少；旧录作「眇」乃目旁之误，已正）——"
       "王冰注「**䏚者，季胁之下，侠脊两傍空软处也。肾外当䏚，故䏚中清冷也**」（旧引「眇，谓季胁下空软处也」为节略改写，已正），清，谓清冷。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", n)
