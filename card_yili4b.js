const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
function book(t){for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];if((b.title||id)===t||id===t)return b;}return null;}
function body(c){let s='';for(const p of c.paras||[])if(p.t)s+=p.t+'\n';for(const q of c.couples||[])if(q.t)s+=q.t+'\n';return s;}

// 月德合全篇正文
const x=book('协纪辨方书');
for(const c of x.chapters||[]) if(/月德合/.test(c.title)){console.log('=== '+c.title);console.log(body(c));}

// 协纪 於/尅/様 上下文抽 6 例
let cnt=0;
for(const c of x.chapters||[]){const B=body(c);
  for(const k of ['於','尅','様']){
    let i=-1;
    while((i=B.indexOf(k,i+1))>=0 && cnt<12){
      console.log('\n['+k+'] '+c.title+': '+B.slice(Math.max(0,i-30),i+30).replace(/\n/g,' / '));cnt++;break;}
  }
  if(cnt>=12)break;}
console.log('\n--- 全书 於 所在篇与次数');
const m={};for(const c of x.chapters||[]){const B=body(c);const n=B.split('於').length-1;if(n)m[c.title]=n;}
console.log(JSON.stringify(m,null,1));
