import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("王冰注「赢，谓有余也」，是王注已以「盈」义释「赢」。",
  "顾从德本 p122 王冰于此字无训（只释「俱盛谓俱大于平常之脉四倍也。物不可以久盛，极则衰败，故不能极于天地之精气则死矣」），「赢当作盈」是新校正之说（「详『赢』当作『盈』，古文赢与盈通用」）；旧录系之王注者查无，已删。"),
 ("「赢」旧注读为「盈」（有余），谓脉盛极。",
  "「赢」读为「盈」（新校正「详『赢』当作『盈』，古文赢与盈通用」，顾从德本 p122），谓脉盛极。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2 处")
