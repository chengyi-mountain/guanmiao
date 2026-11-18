import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "「削」谓削弱，王冰注「削，减也」。"
new = ("「削」谓削弱。顾从德本 p44「此谓自伤，气之削也」下王冰注作"
       "「**夫逆苍天之气，违清净之理，使正真之气如削去之者，非天降之，人自为之尔**」，"
       "以「削去」为释而**未单出「削，减也」之训**；旧录所引查无，已删，出校存疑。"
       "注意此句之重：气之削非天降，**是人自为之**。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
