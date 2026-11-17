import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
bak = p + ".bak_" + time.strftime("%H%M%S")
shutil.copy2(p, bak)
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("金匮，谓藏书之匮（王冰注「金匮，谓藏之金匮，秘之至也」），谓其言可宝而宜藏。",
  "金匮，谓藏书之匮（王冰于篇题下无释，「金匮」之训见后世注家），谓其言可宝而宜藏。"),
 ("王冰注「八风，谓八方之风；经，谓经脉；五风，谓五脏之风」。",
  "王冰注「經謂經脈，所以流通榮衛血氣者也」；「八風發邪」下注「八風發邪，經脈受之，則循經而觸於五藏，以邪干正，故發病也」。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:20]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", bak)
