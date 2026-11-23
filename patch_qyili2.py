# -*- coding: utf-8 -*-
import io
src = io.open('q_yili3.js', encoding='utf-8').read()
old = "fs.writeFileSync('义理改字清单.md',md,'utf8');"
new = """// 保留人工追加的「## 五、」及以后各节（脚本只重建一至四节）
let tail='';
try{const old=fs.readFileSync('义理改字清单.md','utf8');const i=old.indexOf('## 五、');if(i>=0)tail='\\n'+old.slice(i);}catch(e){}
md=md.replace(/\\s+$/,'')+'\\n'+tail;
fs.writeFileSync('义理改字清单.md',md,'utf8');"""
assert src.count(old) == 1
io.open('q_yili3.js', 'w', encoding='utf-8', newline='').write(src.replace(old, new, 1))
print('tail-preserve ok')
