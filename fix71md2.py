import io
p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\总目.md"
L = io.open(p, encoding="utf-8").read().split("\n")
hit = [i for i,l in enumerate(L) if "第七十一篇《六元正纪大论》**" in l and "校记五十六条" in l]
if len(hit)==1:
    L[hit[0]] = L[hit[0]].replace("校记五十六条","校记五十七条",1)
    print("ok", hit[0]+1)
else:
    print("BAD", len(hit))
io.open(p,"w",encoding="utf-8",newline="\n").write("\n".join(L))
print(L[1753][:80])
