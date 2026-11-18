import pymupdf
from PIL import Image
d = pymupdf.open(r"C:\Users\Administrator\Desktop\相关资料\重广补注黄帝内经素问.24卷.王冰注.顾从德刻.明嘉靖1550年.pdf")
def sheet(pages, out, dpi=110, cols=3):
    imgs=[]
    for n in pages:
        pm=d[n-1].get_pixmap(matrix=pymupdf.Matrix(dpi/72,dpi/72))
        imgs.append((n, Image.frombytes("RGB",(pm.width,pm.height),pm.samples)))
    w=max(i.width for _,i in imgs); h=max(i.height for _,i in imgs)
    rows=(len(imgs)+cols-1)//cols
    c=Image.new("RGB",(w*cols,h*rows),"white")
    for k,(n,img) in enumerate(imgs): c.paste(img,((k%cols)*w,(k//cols)*h))
    c.save(out,quality=62); print(out,c.size)
sheet(range(188,200),"_sheet_188_199.jpg")
