import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old1 = "「营」读如营垒之营（王冰注「营，如营垒之营，谓沉而搏也」），谓脉沉而搏指，如营垒之固。"
new1 = ("顾从德本 p198 王冰于「故曰营」下注「**言沈而搏击于手也**」，**并无「营，如营垒之营」之训**（旧引查无，已删）；"
        "底本字作「**沈**」（「其气来沈以搏」），非「沉」。新校正于此下云「详『深』一作『濡』，又『搏』字当从《甲乙经》为『濡』」，"
        "是宋人已见两本。今按：营之为名，取脉沉而搏指之意，王冰只就「搏击于手」立说，营垒之喻出后人，不敢阑入。")
n = s.count(old1)
if n != 1:
    print("ABORT1", n); sys.exit(1)
s = s.replace(old1, new1)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", n)
