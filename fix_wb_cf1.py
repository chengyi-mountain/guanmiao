import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

o1 = "特记于此以存勘。"
n1 = ("特记于此以存勘。**回核：顾从德刻本王冰注本实无此二篇**（卷二十三卷末接音释，卷二十四起于篇七十四），"
      "故本篇文字非出顾本，所据为通行遗篇本（宋刘温舒《素问入式运气论奥》附刊一系）；"
      "站内篇次七二、七三与通行本合，见《六元正纪》为七一。凡本篇「王冰注」云云，皆当目为后人所附，不入王冰注之列。")

o2 = "为遗篇与《玄珠密语》同源之一证。"
n2 = ("为遗篇与《玄珠密语》同源之一证。**回核**：《玄珠密语》在库（`素问六气玄珠密语-唐-王冰.txt`），"
      "然此本无「正司」「对司」「生成数」之文，未可径据以证遗篇之引，姑存其目；至若「《密语》即《玄珠密语》」之名实，"
      "通行遗篇本及《宋史·艺文志》并同，可据。")

for o, nw in ((o1, n1), (o2, n2)):
    c = s.count(o)
    if c != 1:
        print("ABORT", c, o); sys.exit(1)
    s = s.replace(o, nw)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2")
