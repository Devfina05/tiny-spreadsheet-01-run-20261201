import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',U=Math.trunc;
const E=c=>({e:c}),K=v=>{if(v&&v.e)throw v;return v},R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let a,b;
const N=v=>typeof v=='number'?v:v===null?0:typeof(v=K(v))=='boolean'?+v:(a=R.exec(v))?a[2]?+a[1]/100:+a[1]:K(E('#VALUE!'));
const S=v=>typeof(v=K(v))=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const Y=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[b=K(v).toUpperCase()]??K(E('#VALUE!'));
const G=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z=t=>t===0?0:t===1?'':false;
const Q=(x,y)=>{x=K(x);y=K(y);if(x===null)x=Z(G(y));if(y===null)y=Z(G(x));const p=G(x)-G(y);if(p)return p;if(typeof x=='string')x=x.toLowerCase(),y=y.toLowerCase();return x<y?-1:x>y?1:0};
const fin=x=>Number.isFinite(x)?x:E('#NUM!');
const EP=-2209161600000;
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s,R){
const t=[];let x,i=0;
TOK.lastIndex=0;
while(TOK.lastIndex<s.length&&(x=TOK.exec(s)))t.push(x);
const o=v=>t[i]?.[5]===v;
const n=(f,z)=>()=>{let e=f();while(z.includes(t[i]?.[5]))e=['b',t[i++][5],e,f()];return e};
const p=()=>{
const q=t[i++];
if(q[1]!==undefined)return['l',+q[1]];
if(q[2]!==undefined)return['l',q[2].slice(1,-1).replaceAll('""','"')];
if(q[3]!==undefined){const u=q[3].replaceAll('$','').split(':'),c=at(u[0]),d=at(u[1]||u[0]),r=[Math.min(c[0],d[0]),Math.min(c[1],d[1]),Math.max(c[0],d[0]),Math.max(c[1],d[1])];R.push(r);return['g',r,!u[1]]}
if(q[4]!==undefined){const w=q[4].toUpperCase(),g=[];if(!o('('))return['l',{TRUE:true,FALSE:false}[w]??E('#NAME?')];for(i++;!o(')');o(',')&&i++)g.push(c2());i++;return['f',w,g]}
const e=c2();return i++,e;
};
const pc=()=>{let e;if(o('-')||o('+'))return['n',t[i++][5],pc()];e=p();for(;o('%');i++)e=['p',e];return e};
const c2=n(n(n(n(n(pc,'^'),'*/'),'+-'),'&'),'=<> < > <= >=');
return c2();
}
function w(s){
const M={};
for(const l of s.split('\n')){
if(!l)continue;
const t=l.indexOf('\t'),e=l.slice(t+1),x={c:l.charCodeAt(0)-64,r:+l.slice(1,t),k:l.slice(0,t)};
if(e[0]==='='){x.q=[];x.a=P(e.slice(1),x.q);x.f=1}
else x.v=e[0]==="'"?e.slice(1):{TRUE:true,FALSE:false}[e]??(/^-?\d+(\.\d+)?$/.test(e)?+e:e);
M[x.r*32+x.c]=x;
}
const A=Object.values(M).filter(x=>x.f);
for(const f of A){const s=new Set();for(const q of f.q)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const y=M[r*32+c];if(y?.f)s.add(y)}f.d=s}
const cc=new Set();
const c3=(t,f,s=new Set())=>{for(const y of f.d){if(y===t)return 1;if(!s.has(y)){s.add(y);if(c3(t,y,s))return 1}}return 0};
for(const f of A)if(c3(f,f))cc.add(f);
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return E('#CIRC!');if(x.v===undefined){try{x.v=ev(x.a)}catch(e){x.v=e}if(x.v===null)x.v=0}return x.v};
const rc=n=>n[0]==='g'?n[1]:null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q!==null){for(const v of al(q)){K(v);if(typeof v==='number')o.push(v)}}else o.push(N(ev(n)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||x&&x.e||G(x)!==G(v))continue;const o=Q(x,v);if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const C=(a,l,h)=>{if(a.length<l||a.length>h)throw E('#VALUE!')};
const R2=a=>{const q=rc(a);if(!q)throw E('#VALUE!');return q};
const pt=(a,k)=>{C(a,1,1);let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)return E('#NUM!');const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const sd=(a,l)=>{C(a,1,2);const t=S(ev(a[0]));const n=a.length===2?U(N(ev(a[1]))):1;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)};
const sm=x=>x.reduce((s,y)=>s+y,0);
const Fs={
SUM:a=>fin(sm(nm(a))),
AVERAGE:a=>{const x=nm(a);return x.length?fin(sm(x)/x.length):E('#DIV/0!')},
MIN:a=>{const x=nm(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=nm(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q!==null){for(const v of al(q))if(typeof v==='number')n++;continue}try{const v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){N(v);n++}}catch(e){}}return n},
IF:a=>{C(a,2,3);const c=Y(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{C(a,3,4);const v=K(ev(a[0]));if(v===null)return E('#N/A');const q=R2(a[1]);const c=U(N(ev(a[2])));const p=a.length===4?Y(ev(a[3])):true;if(c<1||c>q[2]-q[0]+1)return E(c<1?'#VALUE!':'#REF!');const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E('#N/A'):g(q[0]+c-1,q[1]+k)},
INDEX:a=>{C(a,2,3);const q=R2(a[0]);let r=U(N(ev(a[1]))),c=1;if(a.length===3)c=U(N(ev(a[2])));else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{C(a,2,3);const v=K(ev(a[0]));if(v===null)return E('#N/A');const q=R2(a[1]);let t=1;if(a.length===3)t=Math.sign(U(N(ev(a[2]))));if(q[1]-q[3]&&q[0]-q[2])return E('#N/A');const k=lk(v,al(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x),v=q!==null?al(q):[ev(x)];for(const y of v)s+=S(y)}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{C(a,1,1);return S(ev(a[0])).length},
DATE:a=>{C(a,3,3);const p=[];for(const x of a)p.push(U(N(ev(x))));const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s<61||s>2958465?E('#NUM!'):s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
const bn=(o,x,y)=>{
if(o==='&')return S(x)+S(y);
if('<=>'.includes(o[0])){const p=Q(x,y);return o==='='?p===0:o==='<>'?p!==0:o==='<'?p<0:o==='>'?p>0:o==='<='?p<=0:p>=0}
const p=N(x),q=N(y);
if(o==='/')return q===0?E('#DIV/0!'):fin(p/q);
if(o==='^'){if(!p&&!q)return E('#NUM!');if(!p&&q<0)return E('#DIV/0!');const r=Math.pow(p,q);return Number.isNaN(r)?E('#NUM!'):fin(r)}
return fin(o==='+'?p+q:o==='-'?p-q:p*q)};
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?g(n[1][0],n[1][1]):E('#VALUE!');if(k==='n')return n[1]==='+'?ev(n[2]):-N(ev(n[2]))||0;if(k==='p')return N(ev(n[1]))/100;if(k==='f')return Fs[n[1]]?Fs[n[1]](n[2]):E('#NAME?');return bn(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>v&&v.e?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?v?'TRUE':'FALSE':''+(v||0);
return A.map(x=>x.k+'\t'+fm(g(x.c,x.r))+'\n').join('');
}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',w(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
