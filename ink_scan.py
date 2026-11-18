import pymupdf, sys

p = r"C:\Users\Administrator\Desktop\相关资料\重广补注黄帝内经素问.24卷.王冰注.顾从德刻.明嘉靖1550年.pdf"
d = pymupdf.open(p)
start, end = int(sys.argv[1]), int(sys.argv[2])
for n in range(start, end + 1):
    pg = d[n - 1]
    pm = pg.get_pixmap(matrix=pymupdf.Matrix(40 / 72, 40 / 72), colorspace=pymupdf.csGRAY)
    px = pm.samples
    dark = sum(1 for b in px[::7] if b < 110)
    print(n, round(dark / max(1, len(px[::7])) * 100, 1))
