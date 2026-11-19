import sys, pymupdf
from PIL import Image
P = r"C:\Users\Administrator\Desktop\相关资料\重广补注黄帝内经素问.24卷.王冰注.顾从德刻.明嘉靖1550年.pdf"
a, b = int(sys.argv[1]), int(sys.argv[2])
dpi = int(sys.argv[3]) if len(sys.argv) > 3 else 95
out = sys.argv[4] if len(sys.argv) > 4 else "_sheet_%d_%d.jpg" % (a, b)
d = pymupdf.open(P)
imgs = []
for n in range(a, b + 1):
    pm = d[n - 1].get_pixmap(matrix=pymupdf.Matrix(dpi / 72, dpi / 72))
    imgs.append((n, Image.frombytes("RGB", (pm.width, pm.height), pm.samples)))
w = max(i.width for _, i in imgs); h = max(i.height for _, i in imgs)
cols = 4
rows = (len(imgs) + cols - 1) // cols
c = Image.new("RGB", (w * cols, h * rows), "white")
for k, (n, img) in enumerate(imgs):
    c.paste(img, ((k % cols) * w, (k // cols) * h))
c.save(out, quality=60)
print(out, c.size, a, b)
d.close()
