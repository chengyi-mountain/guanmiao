const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const BODY={};
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){let t='';for(const p of c.paras||[]) if(p.t) t+=p.t+'\n';for(const q of c.couples||[]) if(q.t) t+=q.t+'\n';BODY[(b.title||id)+'·'+c.title]=t;}}
const T=[['坐忘论·得道七',['无惭己短','暂','有效人非','学人非']],
 ['黄帝内经·灵枢·根结第五',['折关败枢','开合而走']],
 ['抱朴子·知止第四十九',['蒂芥','虿介']],
 ['黄帝内经·灵枢·营气第十六',['出䪼内','出页']],
 ['抱朴子·安贫第三十六',['藜藿','草梨']]];
for(const [k,keys] of T){const B=BODY[k]||'';console.log('\n### '+k);
 for(const key of keys){const i=B.indexOf(key);console.log('  '+key+' : '+(i<0?'缺':('在 → '+B.slice(Math.max(0,i-24),i+36).replace(/\n/g,' / '))));}}
