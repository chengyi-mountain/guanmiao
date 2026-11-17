import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
bak = p + ".bak_" + time.strftime("%H%M%S")
shutil.copy2(p, bak)
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("（王冰注「雌雄，谓阴阳之相对也」）",
  "（王冰于此句止注「以其气象参合，故能上应于天」，未释「雌雄」二字）"),
 ("王冰注「八风发邪，以为经风」，是王冰本作「为」。",
  "王冰注「八风发邪，经脉受之，则循经而触于五藏」，可证王冰读作「以为经风」，唯非逐字引录。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:16]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", bak)
