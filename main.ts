import*as f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
let m,u;
const VE={e:'#VALUE!'},NA={e:'#N/A'},RF={e:'#REF!'},DV={e:'#DIV/0!'},NU={e:'#NUM!'},NQ={e:'#NAME?'},CI={e:'#CIRC!'};
const isE=v=>v&&typeof v=='object'&&'e'in v,fin=x=>Number.isFinite(x)?x:NU;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>typeof v=='number'?v:v==null?0:isE(v)?v:typeof v=='boolean'?v?1:0:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:VE;
const toT=v=>typeof v=='string'?v:v==null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const toB=v=>typeof v=='boolean'?v:isE(v)?v:v==null?false:typeof v=='number'?v!=0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:VE;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{
a=a??(+b===b?0:''+b===b?'':false);
b=b??(+a===a?0:''+a===a?'':false);
const x=rk(a),y=rk(b);if(x!=y)return Math.sign(x-y);
if(x==1){const l=a.toLowerCase(),w=b.toLowerCase();return l<w?-1:l>w?1:0;}
return a<b?-1:a>b?1:0;};
const V=z=>new Date(z*864e5).toISOString().slice(0,10).split('-');
const EP=-25569;
function pa(src){
const ts=[];let i=0,x;TOK.lastIndex=0;
while(TOK.lastIndex<src.length&&(x=TOK.exec(src)))ts.push(x);
const op=v=>ts[i]?.[5]==v;
const P=p=>{let a=un();for(;;){const t=ts[i];if(t&&t[5]=='%'){i++;a=['p',a];continue;}if(!t||PR[t[5]]==undefined||PR[t[5]]<p)break;const o=t[5];i++;a=['b',o,a,P(PR[o]+1)];}return a;};
const un=()=>{if(op('-')||op('+')){const o=ts[i++][5];return['u',o,un()];}return pr();};
const pr=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at);return['g',{c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])},p==q];}
if(t[4]){const w=t[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(P(1));i++;return['f',w,a];}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['w',w];}
const e=P(1);i++;return e;};
return P(1);}
function wb(text){
const cl=new Map(),or=[];
for(const ln of text.split('\n')){
if(!ln)continue;
const t=ln.indexOf('\t'),rf=ln.slice(0,t),s=ln.slice(t+1),[c,r]=at(rf),x={c,r};
if(s[0]=='=')x.ast=pa(s.slice(1)),or.push(rf);
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cl.set(r*32+c,x);}
const fs=[...cl.values()].filter(x=>x.ast);
const nm=(n,d)=>{if(n[0]=='g')d.push(n[1]);else if(Array.isArray(n))for(const x of n)nm(x,d);};
for(const f of fs){const d=[];nm(f.ast,d);const out=new Set();for(const x of d)for(const g of fs)if(g.c>=x.c1&&g.c<=x.c2&&g.r>=x.r1&&g.r<=x.r2)out.add(g);f.dp=out;}
for(const f of fs){const s=new Set(f.dp);for(const w of s)for(const d of w.dp)s.add(d);if(s.has(f))f.ci=1;}
const get=(c,r)=>{const x=cl.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(x.ci)return CI;x.v??=ev(x.ast)??0;return x.v;};
const R=n=>n[0]=='g'?n[1]:null;
const G=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(get(c,r));return o;};
const N=a=>{const o=[];for(const x of a){const q=R(x);for(const v of q?G(q):[toN(ev(x))]){if(isE(v))return v;if(typeof v=='number')o.push(v);}}return o;};
const L=(v,l,t)=>{let j=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||isE(x)||isE(v)||rk(x)!=rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)j=k;else break;}return j;};
const H=(a,i)=>{const v=toN(ev(a[i]));return isE(v)?v:Math.trunc(v);};
const K=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,l)=>{if(!K(a,1,2))return VE;const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length==2?H(a,1):1;if(isE(n))return n;if(n<0)return VE;return l?t.slice(0,n):n==0?'':t.slice(-n);};
const pt=(a,k)=>{if(!K(a,1,1))return VE;const n=H(a,0);if(isE(n))return n;return n<61||n>2958465?NU:+V(n+EP)[k];};
const S=(a,k)=>{const x=N(a);if(isE(x))return x;if(!x.length)return k==1?DV:0;const s=x.reduce((p,y)=>p+y,0);return k==0?fin(s):k==1?fin(s/x.length):k==2?Math.min(...x):Math.max(...x);};
const F={
SUM:a=>S(a,0),
AVERAGE:a=>S(a,1),
MIN:a=>S(a,2),
MAX:a=>S(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of G(q))if(typeof v=='number')n++;continue;}const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&NR.test(v)))n++;}return n;},
IF:a=>{if(!K(a,2,3))return VE;const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(!K(a,3,4))return VE;const v=ev(a[0]);if(isE(v))return v;if(v==null)return NA;const q=R(a[1]);if(!q)return VE;const col=H(a,2);if(isE(col))return col;const ap=a.length==4?toB(ev(a[3])):true;if(isE(ap))return ap;if(col<1)return VE;if(col>q.c2-q.c1+1)return RF;const k=L(v,G({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),ap?1:0);return k<0?NA:get(q.c1+col-1,q.r1+k);},
INDEX:a=>{if(!K(a,2,3))return VE;const q=R(a[0]);if(!q)return VE;let row=H(a,1);if(isE(row))return row;let col=1;if(a.length==3){col=H(a,2);if(isE(col))return col;}else if(q.r1==q.r2&&q.c2>q.c1){col=row;row=1;}if(row<1||col<1)return VE;if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return RF;return get(q.c1+col-1,q.r1+row-1);},
MATCH:a=>{if(!K(a,2,3))return VE;const v=ev(a[0]);if(isE(v))return v;if(v==null)return NA;const q=R(a[1]);if(!q)return VE;let t=1;if(a.length==3){t=H(a,2);if(isE(t))return t;t=Math.sign(t);}if(q.r1!=q.r2&&q.c1!=q.c2)return NA;const k=L(v,G(q),t);return k<0?NA:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?G(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(!K(a,1,1))return VE;const t=toT(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{if(!K(a,3,3))return VE;const p=[H(a,0),H(a,1),H(a,2)];for(const v of p)if(isE(v))return v;const[y,mo,d]=p;if(y<1900||y>9999)return NU;const M=y*12+(mo-1),yy=Math.floor(M/12),s=Date.UTC(yy,M-yy*12,1)/864e5+(d-1)-EP;return s<61||s>2958465?NU:s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function ev(n){
switch(n[0]){
case'l':return n[1];
case'g':return n[2]?get(n[1].c1,n[1].r1):VE;
case'w':return NQ;
case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=toN(v);return isE(x)?x:x==0?0:-x;}
case'p':{const x=toN(ev(n[1]));return isE(x)?x:x/100;}
case'f':{const g=F[n[1]];return g==undefined?NQ:g(n[2]);}
case'b':return bn(n[1],ev(n[2]),ev(n[3]));}}
function bn(op,a,b){
if(op=='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t;}
if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=od(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
if(op=='^'){if(x==0&&y==0)return NU;if(x==0&&y<0)return DV;const p=Math.pow(x,y);return Number.isNaN(p)?NU:fin(p);}
return{'+':fin(x+y),'-':fin(x-y),'*':fin(x*y),'/':y==0?DV:fin(x/y)}[op];}
return or.map(rf=>{const[c,r]=at(rf),v=get(c,r);return rf+'\t'+(isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v)+'\n';}).join('');}
for(const id of f.readdirSync(I)){
const t=f.readFileSync(I+'/'+id+'/workbook.txt','utf8');
f.mkdirSync(O+'/'+id,{recursive:true});
let o;
try{o=wb(t);}catch{o='';}
f.writeFileSync(O+'/'+id+'/values.txt',o);}
