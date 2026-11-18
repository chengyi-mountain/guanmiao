import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "「沮」谓止（王冰注「沮，止也」），谓半身汗出而半身无汗，故「使人偏枯」（半身不遂）。"
new = ("「沮」谓**湿润**，非「止」（顾从德本 p46 王冰注「**夫人之身常偏汗出而湿润者，久久偏枯，半身不随**」，"
       "正以「湿润」释「沮」；旧录「沮，止也」查无，且与王冰训相反，已正）。谓人身常偏于一处汗出而湿，久久则偏枯、半身不随。"
       "此为以汗之偏辨偏枯之先兆，最见古人对体征之细察。注文「偏枯，半身不随」四字即旧所谓「半身不遂」之本字。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
