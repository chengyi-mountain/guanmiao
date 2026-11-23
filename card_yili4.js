const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}

// 逐篇取正文（paras[].t + couples[].t）与校记（paras[].v / couples[].v）
function book(title){for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];if((b.title||id)===title||id===title)return b;}return null;}
function chap(b,re){for(const c of b.chapters||[]) if(re.test(c.title)) return c; return null;}
function body(c){let t='';for(const p of c.paras||[])if(p.t)t+=p.t+'\n';for(const q of c.couples||[])if(q.t)t+=q.t+'\n';return t;}
function vs(c){const out=[];for(const p of c.paras||[]) if(p.v&&p.v.length) out.push(...p.v);for(const q of c.couples||[]) if(q.v&&q.v.length) out.push(...q.v);return out;}
function ctx(B,key,w){const i=B.indexOf(key);return i<0?'缺':B.slice(Math.max(0,i-w),i+w).replace(/\n/g,' / ');}

function dump(title,re,keys){
  if(!(re instanceof RegExp)) re=new RegExp(re);
  const b=book(title); if(!b){console.log('无书 '+title);return null;}
  const c=chap(b,re); if(!c){console.log('无篇 '+title+' '+re);return null;}
  const B=body(c);
  console.log('\n===== '+title+'·'+c.title+'（'+B.replace(/\n/g,'').length+' 字）');
  for(const k of keys) console.log('  ['+k+'] '+ctx(B,k,28));
  const V=vs(c); console.log('  校记 '+V.length+' 条：');
  for(const v of V) console.log('   - '+v);
  return {c,B,V};
}

const R={};
R['1']=dump('抱朴子','君道',['元凯','元岂','玄纁','玄熏']);
R['2']=dump('寿世青编','服药须知',['炭火','桴','□炭']);
// 协纪：様 等异体字，全书统计 + 选择要论内统计
(function(){
  const b=book('协纪辨方书'); if(!b){console.log('无协纪');return;}
  let tot=0, hit={};
  const chaps=[];
  for(const c of b.chapters||[]){const B=body(c);let n=0;
    for(const k of ['様','於','尅','箇','儘','纔','邨','竝']){const m=B.split(k).length-1;if(m){hit[k]=(hit[k]||0)+m;n+=m;}}
    if(n)chaps.push([c.title,n]);
    tot+=n;}
  console.log('\n===== 协纪辨方书 全书异体字统计');
  console.log('  合计 '+tot+' 处；分字 '+JSON.stringify(hit));
  console.log('  有异体字的篇 '+chaps.length+' 篇／共 '+((b.chapters||[]).length)+' 篇');
  const c=chap(b,/选择要论/);
  if(c){const B=body(c);console.log('\n----- 选择要论（'+B.replace(/\n/g,'').length+' 字）');
    const h={};for(const k of ['様','於','尅','箇','儘','纔','竝']){const m=B.split(k).length-1;if(m)h[k]=m;}
    console.log('  本篇异体 '+JSON.stringify(h));
    const V=vs(c);console.log('  校记 '+V.length+' 条：');for(const v of V)console.log('   - '+v);}
})();
R['4']=dump('协纪辨方书','月德合',['二六十月在己','二六十月在巳']);
