import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
bak = p + ".bak_" + time.strftime("%H%M%S")
shutil.copy2(p, bak)
s = io.open(p, encoding="utf-8").read()

pairs = [
 # 14 解堕：王冰此句无注，删去伪引
 ("王冰注「懈堕」。此段总收上文男女二数，而归之于「无子」。",
  "王冰于此句无训，注止云「所谓物壮则老，谓之天道者也」，是以壮老之常释之。此段总收上文男女二数，而归之于「无子」。"),
 # 15 身年：注文实录
 ("王冰注「身年，谓身之年龄」，是王冰本有「身」字，今从之。",
  "王冰注此句止云「是所谓得道之人也，道成之证如下章云」，未释「身年」二字，无可为据，姑从底本，出校存异。"),
 # 20 被服章：王冰无此注，新校正疑衍
 ("王冰注「被服章者，言其服色与世无别」；一本无「章」字。今从底本，出校。",
  "王冰无释；新校正云「详被服章三字疑衍，此三字上下不属」，一本亦无「章」字。今姑从底本存文，出校记疑衍之论。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", bak)
