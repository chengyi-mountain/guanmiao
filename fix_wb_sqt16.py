import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "「四维相代」谓四肢更替而肿（王冰注「四维，谓四肢也；相代，谓更代而肿」），「阳气乃竭」则其终。"
new = ("「四维相代」旧读为四肢更替而肿，然顾从德本 p45 王冰注实作"
       "「**气虚湿热加之，气湿热争，故为肿也。然邪气渐盛，正气浸微，筋骨血脉，互相代负，故云四维相代也。致邪代正气不宣通，卫无所从，使至衰竭，故言阳气乃竭也。卫者阳气也**」，"
       "**四维指筋骨血脉四者互相代负，非四肢**；旧录所引「四维，谓四肢也；相代，谓更代而肿」查无，已删改正。「阳气乃竭」则其终，注并点明「卫者阳气也」。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
