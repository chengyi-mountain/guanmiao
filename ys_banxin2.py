# 版心拼图（网格版，定卷用）：python ys_banxin2.py <起页> <止页>  或  python ys_banxin2.py 300 301 …
# 产物 bx_<起>_<止>.jpg：每叶取版心横带（x 0.40–0.62、y 0.26–0.56），排成 6 列网格，每格左上标页码
# 要点：版心「內經〇〇」是横排小字，位于页面上中部；带子取窄才放得大，6 列网格一眼可读十余叶。
# 若某些叶版心位置偏高/偏低，可改 Y0/Y1 微调。
import sys, os, math, warnings
warnings.filterwarnings("ignore")
import fitz
from PIL import Image, ImageDraw

PDF = r"C:\Users\Administrator\Desktop\相关资料\330000-1705-0004686.重廣補註黃帝內經素問二十四卷.唐王冰注.宋林億等校正.宋孫兆改誤.明嘉靖影宋刻本.pdf"
OUT = os.path.dirname(os.path.abspath(__file__))
DPI = 300
X0, X1, Y0, Y1 = 0.40, 0.62, 0.26, 0.56
CELL_W = 520
COLS = 6
Q = 62


def main():
    args = [int(a) for a in sys.argv[1:]]
    if not args:
        print("用法：python ys_banxin2.py 300 301 …  或  python ys_banxin2.py 300 305（起止区间）")
        sys.exit(1)
    pages = list(range(args[0], args[1] + 1)) if len(args) == 2 else args
    doc = fitz.open(PDF)
    zoom = DPI / 72.0
    cells = []
    for p in pages:
        if p < 1 or p > doc.page_count:
            continue
        pix = doc[p - 1].get_pixmap(matrix=fitz.Matrix(zoom, zoom))
        im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        box = (int(im.width * X0), int(im.height * Y0), int(im.width * X1), int(im.height * Y1))
        c = im.crop(box)
        h = max(1, int(c.height * CELL_W / c.width))
        cells.append((p, c.resize((CELL_W, h))))
    doc.close()
    if not cells:
        print("无可出图")
        return
    ch = max(c.height for _, c in cells)
    rows = math.ceil(len(cells) / COLS)
    gap, label_h = 8, 26
    W = COLS * CELL_W + (COLS + 1) * gap
    H = rows * (ch + label_h) + (rows + 1) * gap
    canvas = Image.new("RGB", (W, H), (255, 255, 255))
    d = ImageDraw.Draw(canvas)
    for i, (p, c) in enumerate(cells):
        r, col = divmod(i, COLS)
        x = gap + col * (CELL_W + gap)
        y = gap + r * (ch + label_h + gap)
        d.text((x + 2, y + 6), str(p), fill=(0, 0, 0))
        canvas.paste(c, (x, y + label_h))
    name = "bx_%d_%d.jpg" % (cells[0][0], cells[-1][0])
    f = os.path.join(OUT, name)
    canvas.save(f, quality=Q, optimize=True)
    print("%s  %d 叶  %.0f KB  %dx%d" % (name, len(cells), os.path.getsize(f) / 1024, canvas.width, canvas.height))


main()
