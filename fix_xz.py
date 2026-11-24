# -*- coding: utf-8 -*-
"""R71：12 条「校记与正文不符」甲乙两案替换串的命中数预检（DRY，只读不写）
用法：python -X utf8 fix_xz.py            -> 只打印每条的两个案命中数
      python -X utf8 fix_xz.py --apply    -> 按 TABLE_SEL 指定的案真正落字（每条命中数须为 1，否则 abort）
"""
import os, re, sys, glob, shutil, datetime

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, 'data')

# 甲案＝改正文使其合于校记；乙案＝改校记使其合于正文（或标「未改，存底本」）
# 每条：label, 案, 文件提示, 旧串, 新串
TABLE = [
 ('#1 老老恒言·饮食 虐→疟', '甲', 'laolao.js',
  '夏暑汗不出者，秋成风虐。」汗由气化', '夏暑汗不出者，秋成风疟。」汗由气化'),
 ('#1 老老恒言·饮食 虐→疟（今译）', '甲', 'laolao.js',
  '「夏暑汗不出者，秋成风虐」——汗由气化', '「夏暑汗不出者，秋成风疟」——汗由气化'),
 ('#1 老老恒言·饮食 虐→疟', '乙', 'laolao.js',
  '「夏暑汗不出者，秋成风虐」——底本「虐」当作「疟」，**形近而讹，径改并出校**。',
  '「夏暑汗不出者，秋成风虐」——底本作「虐」，《素问·金匮真言论》通行本作「疟」，疑形近之讹；未改，存底本。'),
 ('#2 老老恒言·散步 问→间', '甲', 'laolao.js',
  '一昼夜问，寝兴分而二之', '一昼夜间，寝兴分而二之'),
 ('#2 老老恒言·散步 问→间', '乙', 'laolao.js',
  '底本「一昼夜问」，「问」为「间」之讹，**径改并出校**。',
  '底本「一昼夜问」，「问」疑为「间」之讹；未改，存底本。'),
 ('#3 养性延命录 噏→吸', '甲', 'yangxing.js',
  '阴气噏阳，阳则转损', '阴气吸阳，阳则转损'),
 ('#3 养性延命录 噏→吸', '乙', 'yangxing.js',
  '「阴气噏阳」，「噏」当作「吸」，谓阴气吸阳。同声借字，从义改。',
  '「阴气噏阳」，「噏」当作「吸」，谓阴气吸阳，同声借字；未改，存底本。'),
 ('#4 抱朴子·塞难 项杨→项讬、杨乌', '甲', 'baopuzi',
  '而项杨无春雕之悲矣', '而项讬、杨乌无春雕之悲矣'),
 ('#4 抱朴子·塞难 项杨→项讬、杨乌', '乙', 'baopuzi',
  '订正为项讬、杨乌二人，据改。', '订正为项讬、杨乌二人；未改，存底本。'),
 ('#6 协纪 様→样', '甲', 'xieji.js',
  '及各様火星', '及各样火星'),
 ('#6 协纪 様→样', '乙', 'xieji.js',
  '「各様火星」之「様」为「样」之异体，径改。',
  '「各様火星」之「様」为「样」之异体；未改，存底本（并入「２２１处异体统一处理」议）。'),
 ('#7 素问 八远→八达', '甲', 'neijing.js',
  '视听八远之外，此盖益其寿命', '视听八达之外，此盖益其寿命'),
 ('#7 素问 八远→八达', '乙', 'neijing.js',
  '旧录所引查无，已删，出校存疑。今从底本作「八达」。',
  '旧录所引查无，已删，出校存疑。然正文仍作「八远」，未落「达」字；存旧文，出校待改。'),
 ('#8 灵枢 五言→五官', '甲', 'lingshu.js',
  '雷公曰：五言之辨奈何', '雷公曰：五官之辨奈何'),
 ('#8 灵枢 五言→五官', '乙', 'lingshu.js',
  '皆作「官」），径改「五官」。', '皆作「官」）；未改，存底本。'),
 ('#9 遵生 奈→柰', '甲', 'zunsheng',
  '北种奈杏为吉', '北种柰杏为吉'),
 ('#9 遵生 奈→柰', '乙', 'zunsheng',
  '今从通行字作「柰」，并存校记。', '今从通行字作「柰」之说，正文未从；存底本「奈」，并记其说。'),
 ('#10 周易 补卼', '甲', 'zhouyi.js',
  '困于葛藟，于臲；曰动悔有悔', '困于葛藟，于臲卼；曰动悔有悔'),
 ('#10 周易 补卼', '乙', 'zhouyi.js',
  '今据补作「于臲卼」，并出校。', '今据《释文》补「卼」之说，正文未补；存底本脱字，出校存疑。'),
 ('#11 抱朴子·崇教 补意', '甲', 'baopuzi',
  '释老庄之不急，精六经之正道也', '释老庄之意不急，精六经之正道也'),
 ('#11 抱朴子·崇教 补意', '乙', 'baopuzi',
  '今从底本仍存「意」字并记其说。', '底本原刻自注「意字衍」，正文已无「意」；据原刻自注存其说，不补字。'),
 ('#12 坐忘论 矢／户', '甲', 'zuowang.js',
  '喻则张弓凿户，法则挫锐解纷', '喻则张弓凿矢，法则挫锐解纷'),
 ('#12 坐忘论 矢／户', '乙', 'zuowang.js',
  '作「户」义长，然底本作「矢」，存字记其说。', '作「户」义长，今从《全唐文》作「户」，底本「矢」字存说。'),
]

# 建议采案（甲：有实证／校记自称径改且证据足；乙：校记自身已判义长或声明存字）
REC = {'#1': '甲', '#2': '甲', '#3': '甲', '#4': '甲', '#5': '不动（待核）',
       '#6': '甲', '#7': '甲', '#8': '甲', '#9': '甲', '#10': '甲', '#11': '甲', '#12': '乙'}

def files():
    return sorted(f for f in glob.glob(os.path.join(DATA, '*.js'))
                  if '.bak' not in os.path.basename(f) and not f.endswith('.bak'))

def count(old):
    hits = []
    for f in files():
        s = open(f, encoding='utf-8').read()
        c = s.count(old)
        if c:
            hits.append((os.path.basename(f), c))
    return hits

def main():
    apply = '--apply' in sys.argv
    plan = []
    for label, an, hint, old, new in TABLE:
        hs = count(old)
        tot = sum(c for _, c in hs)
        flag = 'OK' if tot == 1 else 'HIT=%d' % tot
        print('%-32s %s  %-22s %s' % (label, an, flag, ', '.join('%s×%d' % h for h in hs)))
        if apply and an == REC[label.split()[0]]:
            plan.append((label, an, hint, old, new, hs, tot))
    if not apply:
        print('\n[DRY] 以上为预检，未改动任何文件。建议案见 REC 表。')
        return
    bad = [p for p in plan if p[6] != 1]
    if bad:
        for b in bad:
            print('ABORT：%s %s 命中 %d，须为 1' % (b[0], b[1], b[6]))
        sys.exit(1)
    stamp = datetime.datetime.now().strftime('%H%M')
    for label, an, hint, old, new, hs, tot in plan:
        fn = os.path.join(DATA, hs[0][0])
        shutil.copy2(fn, fn + '.bak_xz' + stamp)
        s = open(fn, encoding='utf-8').read()
        assert s.count(old) == 1
        open(fn, 'w', encoding='utf-8', newline='').write(s.replace(old, new))
        print('落字 %-32s %s → %s' % (label, an, os.path.basename(fn)))

if __name__ == '__main__':
    main()
