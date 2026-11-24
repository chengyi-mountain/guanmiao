// R71c：列出 meta 字数与实测不符的章（供改字后同步）
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const skip=/\.bak_|\.bak$|\.orig$/;
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!skip.test(f));
const base=files.filter(f=>!/-\d+\.js$/.test(f));
const ch=files.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const DIG={'〇':0,'零':0,'一':1,'二':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9};
function cn2num(s){if(/^\d+$/.test(s))return +s;let t=0,se=0,n=0;for(const c of s){if(DIG[c]!==undefined)n=DIG[c];else if(c==='十'){se+=(n||1)*10;n=0;}else if(c==='百'){se+=(n||1)*100;n=0;}else if(c==='千'){se+=(n||1)*1000;n=0;}else if(c==='万'){t+=(se+n)*10000;se=0;n=0;}}return t+se+n;}
const PUNCT=/[，。、；：？！「」『』（）《》〈〉…—·“”‘’\s]/g;
for(const id of Object.keys(W.__BOOKS)){for(const c of W.__BOOKS[id].chapters||[]){
 const m=(c.meta||'').match(/([〇零一二三四五六七八九十百千\d]+)字/);if(!m)continue;
 let raw=0,np=0;for(const p of c.paras||[]){raw+=(p.t||'').length;np+=(p.t||'').replace(PUNCT,'').length;}
 for(const cp of c.couples||[]){raw+=(cp.w||'').length;np+=(cp.w||'').replace(PUNCT,'').length;}
 const d=cn2num(m[1]);
 if(d!==raw&&d!==np)console.log(id+'/'+c.id+'「'+c.title+'」声明'+d+' 实测含标点'+raw+' 不含标点'+np+' ｜meta: '+c.meta.slice(0,80));
}}
