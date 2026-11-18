import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 # 段33 阴搏阳别
 ("（王冰注「阴脉搏手，与阳脉有别，此为有子之候」）",
  "（王冰注「阴谓尺中也。搏谓搏触于手也。尺脉搏击与寸口殊别，阳气挺然，则为有妊之兆。何者？阴中有别阳故」，顾从德本 p93）"),
 # 段28 结斜
 ("「斜」当为「邪」之借（王冰注「斜，谓不正也」，即邪之所凑）；一本作「阴阳结邪」。本书存「斜」字而出校。",
  "「斜」当为「邪」之借，即邪气偏结一经；一本作「阴阳结邪」（顾从德本 p93 王冰注此处仅存「所谓…失法」残文，未见「斜，谓不正也」之释，旧录所引查无实据，已删，注文待 400dpi 复读）。本书存「斜」字而出校。"),
 # 段23 淖
 ("「淖」谓寒湿泥淖之气（王冰注「淖，谓寒湿之气也」）；谓寒湿偏胜则刚柔失和，经气乃绝。",
  "「淖」谓血之淖（濡润浑浊）而阳气偏胜（顾从德本 p92 王冰注残文作「淖者，阳常胜，视人之血……淖者宜谨和，其气常使流通」，旧录「淖，谓寒湿之气也」查无此注，已删，全行待复读）；谓刚柔失和则经气乃绝。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:24]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 3 处")
