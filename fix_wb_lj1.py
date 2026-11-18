import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("「三而成天，三而成地，三而成人」——三阴三阳之气，各三分而成天地人。「三而三之，合则为九」——九野（地之九州分野）、九脏（人之九脏）皆应此九数。",
  "「三而成天，三而成地，三而成人」——三阴三阳之气，各三分而成天地人（王冰注「此三者亦副三元」；又于「三而成人」下申之曰「非唯人独由三气以生，天地之道亦如是矣，故《易》乾坤诸卦皆必三矣」，顾从德本 p112）。「三而三之，合则为九」——九野、九脏皆应此九数（九野谓九分野：邑外为郊，郊外为甸，甸外为牧，牧外为林，林外为垧，垧外为野，王冰引《尔雅》，同页）。"),
 ("形脏谓有形之府（王冰注以头角、耳目、口齿、胸中为四形脏，一说指胃、大肠、小肠、膀胱），神脏谓藏神之脏（心、肝、脾、肺、肾）。",
  "形脏谓有形之府（王冰注「形藏四者：一头角，二耳目，三口齿，四胸中也」，同页；一说指胃、大肠、小肠、膀胱），神脏谓藏神之脏（王冰注「神藏五者：一肝，二心，三脾，四肺，五肾也」，同页）。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2 处")
