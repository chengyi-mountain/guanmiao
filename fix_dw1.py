# -*- coding: utf-8 -*-
import shutil, time, sys
tasks = {
 'data/lingshu.js': [
  ('底本「阴阳已知」，通行作「阴阳已和」或「阴阳相和」，本书存底本「已和」之义而存旧文，出校。',
   '底本「阴阳已知」，通行作「阴阳已和」或「阴阳相和」；「知」疑为「和」之形误，本书正文存底本作「知」，出校备考。'),
  ('「俛」为「俯」之古字，此处义当作「悗」，本书存底本而出校。',
   '「俛」为「俯」之古字，此处义当作「悗」，本书正文作「悗」，出校。'),
  ('本书从底本存「桥」，出校备考。',
   '「桥」为「蹻」之借，本书正文作「蹻」，出校备考。'),
 ],
 'data/neijing.js': [
  ('；本书从底本作「紧束」，出校存两说。',
   '；本书正文作「坚束」，出校存两说。'),
 ],
 'data/baopuzi.js': [
  ('与下文「道引」用字不一，此存底本之别。',
   '与下文「道引」用字不一；本书正文作「道引」，出校存底本之别。'),
 ],
 'data/baopuzi-4.js': [
  ('「疵」疑当作「庇」，姑存原貌。',
   '「疵」疑当作「庇」，本书正文作「庇」，出校存疑。'),
  ('底本「草鬼」未详，疑有讹脱，存原貌俟考。',
   '底本「草鬼」未详，疑有讹脱；本书正文从次条所举丛刊本作「搜畋」，出校俟考。'),
 ],
}
for p, pairs in tasks.items():
    s = open(p, encoding='utf-8').read()
    shutil.copy(p, p + '.bak_dw' + time.strftime('%H%M'))
    for old, new in pairs:
        n = s.count(old)
        print(p, old[:14], 'hits', n)
        if n != 1:
            sys.exit('ABORT')
        s = s.replace(old, new)
    open(p, 'w', encoding='utf-8').write(s)
print('OK')
