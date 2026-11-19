import sys, pymupdf
P = r'C:\Users\Administrator\Desktop\相关资料\重广补注黄帝内经素问.24卷.王冰注.顾从德刻.明嘉靖1550年.pdf'
# usage: c_t6.py page x1 y1 x2 y2 dpi out
n = int(sys.argv[1]); dpi = int(sys.argv[6]); out = sys.argv[7]
x1, y1, x2, y2 = [float(v) for v in sys.argv[2:6]]
d = pymupdf.open(P)
pg = d[n - 1]
w, h = pg.rect.width, pg.rect.height
clip = pymupdf.Rect(w * x1, h * y1, w * x2, h * y2)
pg.get_pixmap(matrix=pymupdf.Matrix(dpi / 72, dpi / 72), clip=clip).save(out)
print('ok', out, clip)
d.close()
