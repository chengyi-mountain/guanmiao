import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

o1 = "底本「天温日月」，「月」当作「明」（与下文「天寒日阴」对举，王冰注本作「天温日明」），径改出校。"
n1 = ("**底本 p268 实作「天温日明」**（与下文「天寒日阴」对举，正合），旧记称底本作「天温日月」，"
      "谓当作「明」而径改——**底本原不误，旧校失据，已删**。")
o2 = "底本「八正者，所以八风之虚邪以时至者也」，于「所以」下脱「候」字（文义不属，王冰注本作「所以候八风之虚邪以时至者也」），今补「候」字而出校。"
n2 = ("**底本 p270 实作「八正者，所以候八风之虚邪以时至者也」**，「候」字在，文义自足；"
      "旧记称底本脱「候」字而补——**底本原不脱，旧校失据，已删**。")

for o, nw in ((o1, n1), (o2, n2)):
    c = s.count(o)
    if c != 1:
        print("ABORT", c, o[:20]); sys.exit(1)
    s = s.replace(o, nw)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2")
