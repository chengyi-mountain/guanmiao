import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("王冰注「齐，和也」正释此义；旧亦有一说读「齐」为「斋」（斋戒而后用药），两说并存。",
  "顾从德本 p144「今之世必齐毒药攻其中，镵石针艾治其外也」句下王冰注只作「言法殊于往古也」，并无「齐，和也」之训——旧录所引查无，已删；读「齐」为「剂」是后世注家通说，旧亦有一说读「齐」为「斋」（斋戒而后用药），两说并存。"),
 ("（王冰注「以，已也」），存字于注。",
  "（顾从德本 p146「五藏阳以竭也」下王冰无释，仅有新校正「按全元起本又太素，阳作伤，义亦通」；「以」通「已」为后世注家之说，旧录所引「以，已也」查无，已删），存字出校。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2 处")
