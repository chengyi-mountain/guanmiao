import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
bak = p + ".bak_" + time.strftime("%H%M%S")
shutil.copy2(p, bak)
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("「能始」，王冰注「能，读为胎；胎始，谓本始也」。",
  "「能始」，王冰注「谓能为变化之生成之元始」（顾从德本 p75）。"),
 ("「男女」谓阴阳之代称（王冰注「男女，阴阳之别名」），非实指性别。",
  "「男女」谓阴阳之代称（王冰注「阴主血，阳主气，阴生女，阳生男」，顾从德本 p75），非实指性别。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:14]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", bak)
