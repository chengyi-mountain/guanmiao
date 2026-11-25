import io,shutil,datetime,sys
p='data/neijing.js'
ts=datetime.datetime.now().strftime('%H%M')
shutil.copy(p,p+'.bak_r108_'+ts)
s=io.open(p,encoding='utf-8').read()
pairs=[('「邪谓风邪之气，风中有表则汗而发之」','「邪谓风邪之气，风中于表则汗而发之」',1),
       ('「详『赢』当作『盈』，古文赢与盈通用」','「详『赢』当作『盈』，脉盛四倍已上非赢也，乃盛极也，古文赢与盈通用」',2)]
for old,new,cnt in pairs:
    c=s.count(old)
    print(c,old[:20])
    if c!=cnt: print('ABORT count'); sys.exit(1)
    s=s.replace(old,new)
io.open(p,'w',encoding='utf-8').write(s)
print('written')
