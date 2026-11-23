# -*- coding: utf-8 -*-
import io
p = '待决与卡点.md'
t = io.open(p, encoding='utf-8').read()
assert '## 十八、' not in t
add = '''
### 十八、33 条降级：预备脚本已就位（dry-run 通过，未落手）

- 新增 `fix_grade_an_jia.py`（默认 dry-run，须显式 `--apply` 才写盘；改前留 `.bak_grade_<时分>`），键由 `audit_an_jia_keys.js` 生成。
- dry-run 结果：**唯一命中 33 处**，逐条打印位置与条首；按书分布 huangting 1、laolao 2、lingshu 4、neijing 4、zhouyi 7、zunsheng 1、zunsheng-2 7、zunsheng-3 3、zunsheng-8 1＝33。与原记「遵生 13／周易 7／素问 5／灵枢 5」略差 1 条（素问 4、灵枢 4），以 JS 结构枚举为准，文档原数应改。
- 判据与 `audit_an_jia.js` 完全同源（同一条内 CITE 正则），非新口径。
- **仍待拍板**：是否执行降级（甲 634→601、乙 7,684→7,717，须同步七处口径）。拍板前不跑 `--apply`。
'''
t = t.rstrip('\n') + '\n' + add
io.open(p, 'w', encoding='utf-8', newline='').write(t)
print('待决与卡点 ok，行数', len(t.splitlines()))
