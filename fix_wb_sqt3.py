import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
bak = p + ".bak_" + time.strftime("%H%M%S")
shutil.copy2(p, bak)
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("［校·甲］底本「藏德不止」，一本「止」作「上」，王冰注「止，谓常止而不下」，是王冰本作「止」，今从之，出校存异。",
  "［校·甲］底本「藏德不止」，一本「止」作「上」，新校正云「按别本止一作上」。王冰注：「德隐则应用不屈，故不下也」，是以「不止」为不息不已，非训「止」为「常止」。今从底本作「止」，出校存异。"),
 ("「洞」为空（王冰注「洞，谓空洞」）",
  "「洞」为空（王冰注「洞谓中空也」）"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:20]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", bak)
