import io
p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\总目.md"
L = io.open(p, encoding="utf-8").read().split("\n")
def fix(anchor, old, new):
    hit = [i for i,l in enumerate(L) if anchor in l and old in l]
    if len(hit)==1:
        L[hit[0]] = L[hit[0]].replace(old,new,1); print("ok", hit[0]+1, old, "->", new)
    else: print("BAD", anchor[:16], len(hit))
fix("**第六十九篇《六元正纪大论》**", "第六十九篇《六元正纪大论》", "**第七十一篇《六元正纪大论》**".replace("**","").replace("**",""))
fix("第六元正纪大论）", "校记五十六条", "校记五十七条")
fix("校勘方面，卷二十六独篇", "五十六条校记", "五十七条校记")
io.open(p,"w",encoding="utf-8",newline="\n").write("\n".join(L))
print(L[1753][:60]); print(L[1715][:50]); print(L[1765][:60])
