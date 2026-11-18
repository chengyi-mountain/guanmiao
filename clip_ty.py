import pymupdf
p = r"C:\Users\Administrator\Desktop\相关资料\重广补注黄帝内经素问.24卷.王冰注.顾从德刻.明嘉靖1550年.pdf"
d = pymupdf.open(p)
def clip(n, x0, y0, x1, y1, name, dpi=320):
    pg = d[n-1]; r = pg.rect
    c = pymupdf.Rect(r.width*x0, r.height*y0, r.width*x1, r.height*y1)
    pg.get_pixmap(matrix=pymupdf.Matrix(dpi/72, dpi/72), clip=c).save(name)
clip(144, 0.03, 0.60, 0.40, 1.00, "_c144a.png")
clip(146, 0.40, 0.12, 0.66, 0.55, "_c146a.png")
print("ok")
