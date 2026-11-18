import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("「若有私意，若已有得」八字最精，王冰注「言其所欲，不欲彰露」，谓藏之至。",
  "「若有私意，若已有得」八字最精，顾从德本 p38 王冰注作「**皆谓不欲妄出于外，触冒寒气也**」，"
  "旧录所引「言其所欲，不欲彰露」查无，已删改正。同页「使气亟夺」注又有「**亟，数也**」——与《生气通天论》p49 同训，可互证。"),
 ("其结语之「奉」字，王冰注「奉，承也」，谓本季之气不足，则所奉于下一季者少",
  "其结语之「奉」字，顾从德本 p36「奉长者少」注作「**逆春伤肝，故少气以奉于夏长之令也**」，p38「奉藏者少」注作「**逆秋伤肺，故少气以奉于冬藏之令也**」，"
  "**王冰未出「奉，承也」之单训**（旧录所引查无，已删）；然由其「少气以奉于下一季之令」可定「奉」为承奉、供输之义"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:14]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2 处")
