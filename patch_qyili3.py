# -*- coding: utf-8 -*-
import io
src = io.open('q_yili3.js', encoding='utf-8').read()
old = "md+='结果：全库校记 '+tot+' 条"
new = "const fmt=n=>n.toString().replace(/(\\d)(?=(\\d{3})+$)/g,'$1,');\nmd+='结果：全库校记 '+fmt(tot)+' 条"
assert src.count(old) == 1
src = src.replace(old, new, 1)
src = src.replace('含义理词者 \'+kwc+\' 条', "含义理词者 '+kwc+' 条", 1)
src = src.replace("'+(100*hits.length/tot).toFixed(1)+'%", "'+(100*hits.length/tot).toFixed(1)+'%", 1)
io.open('q_yili3.js', 'w', encoding='utf-8', newline='').write(src)
print('ok')
