import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=v=>v&&v.e;
const[V,D,U,A,H,J,K]=['#VALUE!','#DIV/0!','#NUM!','#N/A','#REF!','#NAME?','#CIRC!'].map(e=>({e}));
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(src){
const ts=[...src.matchAll(/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|([\w$][\w.$:]*)|([<>=]+|[-+*/^&%(),])/g)];
let i=0;
const op=v=>ts[i]?.[4]===v;
const prim=()=>{
const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){
const w=t[3].toUpperCase();
if(op('(')){i++;const a=[];for(;!op(')');){a.push(cmp());if(!op(','))break;i++}i++;return['f',w,a]}
if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];
const r=t[3].replace(/\$/g,'');
if(!/^[A-Z][1-9]\d{0,2}(:[A-Z][1-9]\d{0,2})?$/.test(r))return['m',w];
const s=r.split(':'),p=at(s[0]);if(!s[1])return['r',p[0],p[1]];const q=at(s[1]);return['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];
}
const e=cmp();i++;return e;
};
const lv=['^','*/','+-','&','<=>=<>'];
const cmp=(d=5)=>{let a;if(d)a=cmp(d-1);else{if(op('-')||op('+'))a=['n',ts[i++][4],cmp(0)];else a=prim();while(op('%')){i++;a=['p',a]}}while(d&&lv[d-1].includes(ts[i]?.[4]))a=['b',ts[i++][4],a,cmp(d-1)];return a};
return cmp();
}
const EP=Date.UTC(1899,11,30);
function wb(t){
const C={},Q=[],fs=[];
for(const L of t.split('\n')){
if(!L)continue;
const[R,s]=L.split('\t'),[c,r]=at(R),x={c,r,R};
if(s[0]==='='){x.a=ps(s.slice(1));Q.push(x);fs.push(x)}
else x.v=s[0]==="'"?s.slice(1):{'TRUE':true,'FALSE':false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
C[r*32+c]=x;
}
const nw=n=>{const k=n[0];if(k==='r'){const x=C[n[2]*32+n[1]];return x&&x.a?[x]:[]}if(k==='g')return fs.filter(x=>x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4]);if(k==='b')return[...nw(n[2]),...nw(n[3])];if(k==='p')return nw(n[1]);if(k==='n')return nw(n[2]);if(k==='f')return n[2].flatMap(nw);return[]};
for(const f of fs)f.d=nw(f.a);
for(const f of fs)for(const u of f.d)for(const v of u.d)if(!f.d.includes(v))f.d.push(v);
const ci=new Set(fs.filter(f=>f.d.includes(f)));
const W=x=>isFinite(x)?x:U;
const Z=(c,r)=>{const x=C[r*32+c];return!x?null:!x.a?x.v:ci.has(x)?K:x.v??=ev(x.a)??0};
let m,u,V0;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'?v:v===null?0:E(v)?v:rk(v)>1?+v:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:V;
const T=v=>rk(v)===1?v:v===null?'':E(v)?v:rk(v)>1?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const b=v=>E(v)?v:v===null?false:rk(v)===0?v!==0:rk(v)>1?v:(u=v.toUpperCase())==='TRUE'?true:u==='FALSE'?false:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bz=v=>rk(v)===0?0:rk(v)===1?'':false;
const od=(a,b)=>{if(a===null)a=bz(b);if(b===null)b=bz(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rc=x=>x[0]==='g'?x.slice(1):x[0]==='r'?[x[1],x[2],x[1],x[2]]:null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(Z(c,r));return o};
const nu=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?al(q):[n(ev(x))]){if(E(v))return v;if(rk(v)===0)o.push(v)}}return o};
const lk=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===null||E(x)||rk(x)!==rk(v))continue;
const o=od(x,v);
if(t===0){if(o===0)return k}
else if(t===1?o<=0:o>=0)f=k;
else break;
}
return f;
};
const ar=(f,l,h)=>(a,...r)=>a.length<l||a.length>h?V:f(a,...r);
const wn=x=>{const v=n(x);return E(v)?v:Math.trunc(v)};
const pt=ar((a,k)=>{const x=wn(ev(a[0]));if(E(x))return x;if(x<61||x>2958465)return U;const w=new Date(EP+x*864e5);return[w.getUTCFullYear(),w.getUTCMonth()+1,w.getUTCDate()][k]},1,1);
const sd=ar((a,left)=>{
const x=T(ev(a[0]));if(E(x))return x;
const y=a.length===2?wn(ev(a[1])):1;if(E(y))return y;
if(y<0)return V;
return left?x.slice(0,y):y===0?'':x.slice(-y);
},1,2);
const ag=(a,k)=>{const x=nu(a);if(E(x))return x;if(!x.length)return k===1?D:0;let s=0,l=x[0],h=l;for(const v of x){s+=v;if(v<l)l=v;if(v>h)h=v}return k===0?W(s):k===1?W(s/x.length):k===2?l:h};
const g2=a=>{V0=ev(a[0]);if(E(V0))return V0;if(V0===null)return A;const q=rc(a[1]);if(!q)return V;return q};
const FN={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{let y=0;for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)]){if(rk(v)===0)y++;else if(!q&&(typeof v=='boolean'||rk(v)===1&&!E(n(v))))y++}}return y},
IF:ar(a=>{
const c=b(ev(a[0]));if(E(c))return c;
return c?ev(a[1]):a.length===3?ev(a[2]):false;
},2,3),
VLOOKUP:ar(a=>{
const q=g2(a);if(E(q))return q;
const col=wn(ev(a[2]));if(E(col))return col;
const ap=a.length===4?b(ev(a[3])):true;if(E(ap))return ap;
if(col<1||col>q[2]-q[0]+1)return col<1?V:H;
const k=lk(V0,al([q[0],q[1],q[0],q[3]]),ap?1:0);
if(k<0)return A;
return Z(q[0]+col-1,q[1]+k);
},3,4),
INDEX:ar(a=>{
const q=rc(a[0]);if(!q)return V;
let row=wn(ev(a[1])),col=a.length===3?wn(ev(a[2])):1;
if(E(row))return row;if(E(col))return col;
if(a.length===2&&q[1]===q[3]&&q[2]>q[0]){col=row;row=1}
return row<1||col<1?V:row>q[3]-q[1]+1||col>q[2]-q[0]+1?H:Z(q[0]+col-1,q[1]+row-1);
},2,3),
MATCH:ar(a=>{
const q=g2(a);if(E(q))return q;
let y=a.length===3?wn(ev(a[2])):1;if(E(y))return y;y=Math.sign(y);
if(q[1]!==q[3]&&q[0]!==q[2])return A;
const k=lk(V0,al(q),y);
return k<0?A:k+1;
},2,3),
CONCAT:a=>{
let s='';
for(const x of a){
const q=rc(x);
for(const v of q?al(q):[ev(x)]){const y=T(v);if(E(y))return y;s+=y}
}
return s;
},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:ar(a=>{
const x=T(ev(a[0]));return E(x)?x:x.length;
},1,1),
DATE:ar(a=>{
const[y,mo,d]=a.map(x=>wn(ev(x)));const e=[y,mo,d].find(E);if(e)return e;
if(y<1900||y>9999)return U;
const w=new Date(0);w.setUTCFullYear(y,mo-1,d);const s=(w.getTime()-EP)/864e5;
if(s<61||s>2958465)return U;
return s;
},3,3),
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function ev(x){
const k=x[0];
if(k==='l'||k==='r'||k==='g'||k==='m')return k==='l'?x[1]:k==='r'?Z(x[1],x[2]):k==='g'?V:J;
if(k==='n'){const v=ev(x[2]),y=n(v);return x[1]==='+'?v:E(y)?y:y===0?0:-y}
if(k==='p'){const y=n(ev(x[1]));return E(y)?y:y/100}
if(k==='f'){const f=FN[x[1]];return f?f(x[2]):J}
const op=x[1],a=ev(x[2]),b=ev(x[3]);
if(op==='&'){const s=T(a);if(E(s))return s;const y=T(b);return E(y)?y:s+y}
if('<=>=<>'.includes(op)){
if(E(a))return a;if(E(b))return b;
const o=od(a,b);
return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;
}
const p=n(a);if(E(p))return p;
const q=n(b);if(E(q))return q;
if(op==='/')return q===0?D:W(p/q);
if(op==='^'){if(p===0&&q===0)return U;if(p===0&&q<0)return D;const w=p**q;return w!==w?U:W(w)}
return W(op==='+'?p+q:op==='-'?p-q:p*q);
}
return Q.map(q=>{const v=Z(q.c,q.r);return q.R+'\t'+(E(v)?v.e:v===true?'TRUE':v===false?'FALSE':rk(v)===1?JSON.stringify(v):''+v)+'\n'}).join('');
}
for(const id of fs.readdirSync(I)){const p=O+'/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
