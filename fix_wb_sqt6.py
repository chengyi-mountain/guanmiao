import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
bak = p + ".bak_" + time.strftime("%H%M%S")
shutil.copy2(p, bak)
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("王冰注「轻用而纵竭」正释「好」义，是王冰本原作「好」。今从通行本作「耗」，出校存异。",
  "按王冰注「以耗散其真」云「乐色曰欲，轻用曰耗；乐色不节则精竭，轻用不止则真散」，是以「耗」为轻用，正释「耗」字，不释「好」；「轻用而纵竭」一语义见「不知持满，不时御神」注（原语作「言轻用而纵竭，欲也」）。今从通行本作「耗」，出校存异，并正旧引出处。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", bak)
