const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const BODY={};
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){let body='';for(const p of c.paras||[]) if(p.t) body+=p.t+'\n';for(const q of c.couples||[]) if(q.t) body+=q.t+'\n';
  BODY[(b.title||id)+'·'+c.title]=body;}}
const T=[
 ['抱朴子·崇教第四','富贵者沈'],
 ['抱朴子·君道第五','毕集'],
 ['抱朴子·交际第十六','龙'],
 ['抱朴子·任命第十九','仓庚'],
 ['抱朴子·任命第十九','文种解'],
 ['抱朴子·名实第二十','辇'],
 ['抱朴子·酒诫第二十四','戴尊'],
 ['抱朴子·安贫第三十六','餐屡空'],
 ['抱朴子·安贫第三十六','洪涛山'],
 ['抱朴子·喻蔽第四十三','南溟'],
 ['黄帝内经·灵枢·周痹第二十七','先刺其下以'],
 ['黄帝内经·灵枢·胀论第三十五','脾胀者'],
 ['黄帝内经·灵枢·胀论第三十五','善'],
 ['黄帝内经·刺法论','既明其升'],
 ['寿世青编·卷下·服药须知与煎药有法','炭火'],
 ['协纪辨方书·大时【大败　咸池】','凶之辰'],
];
for(const [k,key] of T){const B=BODY[k]||'';const i=B.indexOf(key);
 console.log('\n### '+k+'  key='+key+' '+(i<0?'未检得':''));
 if(i>=0){const s=Math.max(0,i-50);console.log(B.slice(s,i+90).replace(/\n/g,' / '));}
 else{const i2=B.indexOf(key.slice(0,2)); if(i2>=0) console.log('（取前两字定位）'+B.slice(Math.max(0,i2-40),i2+80).replace(/\n/g,' / '));}
}
