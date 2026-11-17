# 数据级字面替换（替代已失的构建链）：python note_edit.py <书id> <替换次数> <待替换文本> <新文本>
# 用法示例：
#   python note_edit.py neijing 1 "［校·乙］旧文" "［校·甲］新文"
# 规则：
#   1. 只在 data/<id>.js 内做**完整字面量**整体替换，禁止正则模糊匹配（旧事故：patch() 曾把 13 段正文换成校记文字）。
#   2. 命中次数必须等于声明值，否则中止；改前自动备份 <id>.js.bak_<时间戳>。
#   3. 改后立即比「全库校记总数」，掉数即说明吞了邻条——脚本会自己比。
#   4. 不做 JSON 解析与整本回写（旧事故：整本写回曾致章段数暴涨）。
import sys, os, re, shutil, time, subprocess

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, "data")


def note_total():
    out = subprocess.run(["node", os.path.join(ROOT, "chk_book.js")], capture_output=True, text=True, encoding="utf-8", cwd=ROOT)
    m = re.search(r"校 (\d+)", out.stdout)
    if not m:
        print("! 无法取得全库校记总数，chk_book.js 输出异常")
        return None
    return int(m.group(1))


def main():
    if len(sys.argv) < 5:
        print("用法：python note_edit.py <书id> <次数> <旧文> <新文>")
        sys.exit(1)
    bid, cnt = sys.argv[1], int(sys.argv[2])
    old, new = sys.argv[3], sys.argv[4]
    f = os.path.join(DATA, bid + ".js")
    if not os.path.exists(f):
        print("找不到 " + f)
        sys.exit(1)
    before = note_total()
    src = open(f, encoding="utf-8").read()
    got = src.count(old)
    if got != cnt:
        print("中止：命中 %d 次，声明 %d 次。未改动任何内容。" % (got, cnt))
        sys.exit(2)
    bak = f + ".bak_" + time.strftime("%H%M%S")
    shutil.copy2(f, bak)
    newsrc = src.replace(old, new)
    with open(f, "w", encoding="utf-8", newline="") as fh:
        fh.write(newsrc)
    after = note_total()
    print("已改：%s  %d 处" % (bid, cnt))
    print("备份：%s" % os.path.basename(bak))
    print("全库校记总数 %s -> %s %s" % (before, after, "（一致）" if before == after else "（掉数！立即回退该 .bak）"))


main()
