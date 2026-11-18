import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "然无他本可据，不改，记疑于此。"
new = ("然无他本可据，不改，记疑于此。**回核补记**：顾从德本《六元正纪大论》诸叶（卷二十一，p719 卷首、p720 首段、p721 壬辰壬戌、p722 甲辰甲戌与庚辰庚戌，均经 150dpi 逐叶读图）"
       "所系者唯「其运某」「其化某某」「其变某某」「其病某某」之文，**并无「某化若干」之数**；此数系出于后世运气图籍（《玄珠密语》一系以河图生成数配正司、对司），"
       "本书取以立辅表，非顾本原有。故本条所校者，乃辅表之数例，非底本之异文；读者不可以辅表之数回改王冰本之文。")
if s.count(old) != 1:
    print("ABORT", s.count(old)); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1")
