import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 # 段12 按：死期之数，补王冰成数说
 ("五脏真脏脉死期之序，以肝十八日、心九日、肺十二日、肾七日、脾四日为次（非五行相生之序），旧注谓依脏气之衰速为差（王冰有说）。",
  "五脏真脏脉死期之序，以肝十八日、心九日、肺十二日、肾七日、脾四日为次（非五行相生之序）。顾从德本 p89 王冰以五行生成之数推之：「十八日者，金木成数之余也；九日者，水火生成数之余也；四日者，木生数之余也；十二日者，金生成数之余也」，而总之曰「如是者皆至所期，不胜而死也。何者？以不胜克贼之气也」——非「依脏气衰速为差」。「余」即生数、成数相配后所余之数，其配法王冰未详，故历来视为「其法不传」。"),
 # 段23 淖：补全注文
 ("顾从德本 p92 王冰注残文作「淖者，阳常胜，视人之血……淖者宜谨和，其气常使流通」，旧录「淖，谓寒湿之气也」查无此注，已删，全行待复读）",
  "顾从德本 p92 王冰注「血淖者，阳常胜，视人之血；淖者宜谨和，其气常使流通」（双行小字，末「通」字贴页框，可辨；旧录「淖，谓寒湿之气也」查无此注，已删）"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2 处")
