import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("「环」王冰注「谓一周而死也」；一本作「还死」（还，旋也），义同。",
  "「环」王冰注「气行如环之一周则死也，正谓周十二辰也」（顾从德本 p154——旧录作「谓一周而死也」，节略而失「十二辰」，已正）；新校正「按刺禁论云：中心一日死，其动为噫，四时刺逆从论同此」。旧亦有一本作「还死」（还，旋也），义同。"),
 ("底本「必以布憿着之」，今「着」作「著」（俗字之正）；「憿」音jiǎo，旧注谓布巾之类（王冰注「憿，谓布也」），谓以单布覆其处而后刺。",
  "底本作「必以布憿著之」（顾从德本 p155 五倍局部确认，底本自作「著」；旧录称底本作「着」而校改为「著」，属误校，已正）；「憿」音jiǎo，新校正「按别本憿一作撽，又作撆」，王冰注于此句只作「形定则不误中于五脏也」——旧录所引「憿，谓布也」查无，已删；其义谓以单布覆其处而后刺。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2 处")
