import pymupdf
from PIL import Image
d = pymupdf.open(r"C:\Users\Administrator\Desktop\相关资料\重广补注黄帝内经素问.24卷.王冰注.顾从德刻.明嘉靖1550年.pdf")

def sheet(pages, out, dpi=110, cols=3):
    imgs = []
    for n in pages:
        pg = d[n-1]
        pm = pg.get_pixmap(matrix=pymupdf.Matrix(dpi/72, dpi/72))
        img = Image.frombytes("RGB", (pm.width, pm.height), pm.samples)
        imgs.append((n, img))
    w = max(i.width for _, i in imgs); h = max(i.height for _, i in imgs)
    rows = (len(imgs)+cols-1)//cols
    canvas = Image.new("RGB", (w*cols, h*rows), "white")
    for k, (n, img) in enumerate(imgs):
        canvas.paste(img, ((k%cols)*w, (k//cols)*h))
    canvas.save(out, quality=62)
    print(out, canvas.size)

sheet(range(181,193), "_sheet_181_192.jpg")
