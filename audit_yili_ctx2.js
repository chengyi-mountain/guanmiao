const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const BODY={};
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){let t='';for(const p of c.paras||[]) if(p.t) t+=p.t+'\n';for(const q of c.couples||[]) if(q.t) t+=q.t+'\n';BODY[(b.title||id)+'·'+c.title]=t;}}
const T=[['抱朴子·名实第二十',['王輈','王周','輈']],
 ['抱朴子·喻蔽第四十三',['位埤','不觉','水觉']],
 ['抱朴子·安贫第三十六',['治生之车','藜藿','山嵬']],
 ['黄帝内经·灵枢·师传第二十九',['䯏','𩨗','骨曷']],
 ['寿世青编·卷下·服药须知与煎药有法',['桴','□炭火']],
 ['协纪辨方书·大时【大败　咸池】',['是□凶之辰','是□凶']],
 ['协纪辨方书·论相主',['之□','起例']],
 ['遵生八笺·收藏品第',['片片成']]];
for(const [k,keys] of T){const B=BODY[k]||'';
 console.log('\n### '+k);
 for(const key of keys){const i=B.indexOf(key);console.log('  '+key+' : '+(i<0?'缺':('在 → '+B.slice(Math.max(0,i-30),i+40).replace(/\n/g,' / '))));}}
