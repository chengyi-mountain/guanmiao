import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("「陈」谓陈列、部署（王冰注「陈，谓陈设」），谓使阴阳各得其位；",
  "「陈」谓陈列、部署，谓使阴阳各得其位。顾从德本 p50「是以圣人陈阴阳」下王冰只注后三句作「**从，顺也。言循阴阳法，近养生道，则筋脉骨髓各得其宜，故气血皆能顺时和也**」，未单释「陈」字；旧录所引「陈，谓陈设」查无，已删，出校存疑（「陈」之训为本文推释）。"),
 ("「淫」谓浸淫、侵害（王冰注「淫，谓浸淫」），谓风邪客于人身而浸淫其气，故精亡而伤肝——肝为风木之脏，故风伤必及肝。",
  "「淫」谓浸淫、侵害，谓风邪客于人身而浸淫其气，故精亡而伤肝——肝为风木之脏，故风伤必及肝。顾从德本 p50 王冰注「**自此以下四科，并谓失圣人之道也。风气应肝，故风淫精亡，则伤肝也。《阴阳应象大论》曰：风气通于肝。风薄则热起，热盛则水干，水乾则肾气不营，故精乃无也。亡，无也**」，亦未单释「淫」；旧录所引「淫，谓浸淫」查无，已删。新校正并存两说：「按全元起云：淫气者，阴阳之乱气，因其相乱而风客之则伤精，精伤则邪入于肝也」。"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:16]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2 处")
