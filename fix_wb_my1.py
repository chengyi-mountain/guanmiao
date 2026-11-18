import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("亦为卷四中最长之篇。篇题「脉要精微」：脉要，谓持脉之要；精微，谓其理之精微（王冰注「脉要，谓持脉之要；精微，谓精微之理」）。",
  "亦为卷五之首篇（顾从德本 p159 卷五首叶，篇目只两篇：脉要精微论第十七、平人气象论第十八；旧录「卷四中最长之篇」误——卷四首篇是异法方宜、末篇是诊要经终）。篇题「脉要精微」：脉要，谓持脉之要；精微，谓其理之精微（顾从德本 p159 篇题下王冰无注，只新校正「按全元起本在第六卷」；旧录所引「脉要，谓持脉之要；精微，谓精微之理」查无，已删）。"),
 ("（王冰注「守，谓守其常也」）",
  "（顾从德本 p161 王冰注「身形之中，五神安守之所也。此则明观五藏也」＋新校正「按甲乙经及太素，守作府」——旧录「守，谓守其常也」查无，已正）"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2 处")
