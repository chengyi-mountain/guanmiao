import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "「浑浑」谓脉来滚滚无序，「革」谓急（王冰注「革，谓急也」），脉来急疾如泉水涌出，为病进而色弊。"
new = ("顾从德本 p160 王冰注作：「**浑浑，言脉气浊乱也。革至者，谓脉来弦而大实而长也。如涌泉者，言脉汩汩但出而不返也**」——"
       "旧录「革，谓急也」查无，「革」王冰以「弦而大、实而长」释之，非泛训「急」，已正。脉来弦大实长而浊乱，如泉涌出而不返，故病进而色弊。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
