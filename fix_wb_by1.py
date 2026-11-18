import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "底本「八远」，一本作「八达」，谓八方通达。王冰注「八远，谓八方之外」，今从底本。"
new = ("**顾从德本 p33 实作「视听八达之外」**（『达』字大字清晰），旧校记称底本作「八远」、一本作「八达」，"
       "**底本与一本之说适相反，已正**。王冰于「视听八达之外」下只注「**全神**」二字（承上「积精全神」，谓神全故视听能远），"
       "**并无「八远，谓八方之外」之训**，旧录所引查无，已删，出校存疑。今从底本作「八达」。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
