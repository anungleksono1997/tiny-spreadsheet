import t from"node:fs"
const{MAKEFUN_INPUT_DIR:r="/input",MAKEFUN_OUTPUT_DIR:n="/output"}=process.env;
let e,o
const[s,c,f,u,i,l,a]="#VALUE!|#N/A|#REF!|#DIV/0!|#NUM!|#NAME?|#CIRC!".split("|").map(t=>({e:t})),
p=t=>t?.e!==void 0,
A=t=>isFinite(t)?t:i,
d=Math,
g=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Z_a-z][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
y=t=>[t.charCodeAt()-64,+t.slice(1)],
h={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5},
E=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
U=t=>"number"==typeof t?t:null==t?0:p(t)?t:"boolean"==typeof t?t?1:0:(e=E.exec(t))?e[2]?+e[1]/100:+e[1]:s,
m=t=>"string"==typeof t?t:null==t?"":p(t)?t:"boolean"==typeof t?t?"TRUE":"FALSE":""+ +t.toPrecision(15),
b=t=>"boolean"==typeof t||p(t)?t:null!=t&&("number"==typeof t?0!=t:"TRUE"==(o=t.toUpperCase())||"FALSE"!=o&&s),
T=t=>"number"==typeof t?0:"string"==typeof t?1:2,
N=(t,r)=>t??(+r===r?0:""+r===r&&""),
S=(t,r)=>{t=N(t,r),r=N(r,t);const n=T(t),e=T(r);return n-e?d.sign(n-e):1-n?(t<r?-1:t>r?1:0):(t=t.toLowerCase(),r=r.toLowerCase(),t<r?-1:t>r?1:0)};
function F(t){const r=[];let n,e=0;
for(g.lastIndex=0;g.lastIndex<t.length&&(n=g.exec(t));)r.push(n);
const o=t=>r[e]?.[5]==t,
s=t=>{let n=c();for(;;){const o=r[e],c=o&&o[5];
if("%"!=c){if(!o||null==h[c]||h[c]<t)break;e++,n=["b",c,n,s(h[c]+1)]}else e++,n=["p",n]}return n},
c=()=>o("-")||o("+")?["u",r[e++][5],c()]:f(),
f=()=>{const t=r[e++];
if(t[1])return["l",+t[1]];
if(t[2])return["l",t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[r,n=r]=t[3].replaceAll("$","").split(":").map(y);
return["g",{c1:d.min(r[0],n[0]),r1:d.min(r[1],n[1]),c2:d.max(r[0],n[0]),r2:d.max(r[1],n[1])},r==n]}
if(t[4]){const r=t[4].toUpperCase();
if(o("(")){const t=[];for(e++;!o(")");o(",")&&e++)t.push(s(1));return e++, ["f",r,t]}
return"TRUE"==r||"FALSE"==r?["l","TRUE"==r]:["w",r]}
const n=s(1);return e++,n};
return s(1)}
function R(t){const r=new Map,n=[];
for(const e of t.split("\n")){if(!e)continue;
const t=e.indexOf("\t"),o=e.slice(0,t),s=e.slice(t+1),[c,f]=y(o),u={c:c,r:f};
"="==s[0]?(u.ast=F(s.slice(1)),n.push(o)):u.v="'"==s[0]?s.slice(1):"TRUE"==s||"FALSE"!=s&&(/^-?\d+(\.\d+)?$/.test(s)?+s:s),
r.set(32*f+c,u)}
const e=[...r.values()].filter(t=>t.ast),
o=(t,r)=>{if("g"==t[0])r.push(t[1]);else if(Array.isArray(t))for(const n of t)o(n,r)};
for(const t of e){const r=[];o(t.ast,r);const n=new Set;
for(const t of r)for(const r of e)r.c>=t.c1&&r.c<=t.c2&&r.r>=t.r1&&r.r<=t.r2&&n.add(r);t.dp=n}
for(const t of e){const r=new Set(t.dp);for(const t of r)for(const n of t.dp)r.add(n);r.has(t)&&(t.ci=1)}
const g=(t,n)=>{const e=r.get(32*n+t);
return e?e.ast?e.ci?a:(e.v??=O(e.ast)??0,e.v):e.v:null},
h=t=>"g"==t[0]?t[1]:null,
N=({r1:t,r2:r,c1:n,c2:e})=>{const o=[];for(let s=t;s<=r;s++)for(let t=n;t<=e;t++)o.push(g(t,s));return o},
R=(t,r,n)=>{let e=-1;for(let o=0;o<r.length;o++){const s=r[o];
if(null==s||null==t||p(s)||p(t)||T(s)!=T(t))continue;const c=S(s,t);
if(0==n){if(0==c)return o}else{if(!(1==n?c<=0:c>=0))break;e=o}}return e},
w=(t,r)=>{const n=U(O(t[r]));return p(n)?n:d.trunc(n)},
C=(t,r,n)=>t.length>=r&&t.length<=n,
I=(t,r)=>{if(!C(t,1,2))return s;const n=m(O(t[0]));if(p(n))return n;
const e=2==t.length?w(t,1):1;return p(e)?e:e<0?s:r?n.slice(0,e):n.slice(n.length-e)},
L=(t,r)=>{if(!C(t,1,1))return s;const n=w(t,0);
return p(n)?n:n<61||n>2958465?i:+(t=>new Date(864e5*t).toJSON().slice(0,10).split("-"))(n-25569)[r]},
M=(t,r)=>{const n=(t=>{const r=[];for(const n of t){const t=h(n);
for(const e of t?N(t):[U(O(n))]){if(p(e))return e;"number"==typeof e&&r.push(e)}}return r})(t);
if(p(n))return n;if(!n.length)return 1==r?u:0;let e=0;
for(const t of n)e+=t;return 0==r?A(e):1==r?A(e/n.length):2==r?d.min(...n):d.max(...n)},
x={SUM:t=>M(t,0),AVERAGE:t=>M(t,1),MIN:t=>M(t,2),MAX:t=>M(t,3),
COUNT:t=>{let r=0;for(const n of t){const t=h(n);
if(t){for(const n of N(t))"number"==typeof n&&r++;continue}
const e=O(n);("number"==typeof e||"boolean"==typeof e||"string"==typeof e&&E.test(e))&&r++}return r},
IF:t=>{if(!C(t,2,3))return s;const r=b(O(t[0]));return p(r)?r:r?O(t[1]):3==t.length&&O(t[2])},
VLOOKUP:t=>{if(!C(t,3,4))return s;const r=O(t[0]);if(p(r))return r;if(null==r)return c;
const n=h(t[1]);if(!n)return s;const e=w(t,2);if(p(e))return e;
const o=4!=t.length||b(O(t[3]));if(p(o))return o;if(e<1)return s;
const{c1:u,c2:i,r1:l,r2:a}=n;if(e>i-u+1)return f;
const A=R(r,N({c1:u,r1:l,c2:u,r2:a}),o?1:0);return A<0?c:g(u+e-1,l+A)},
INDEX:t=>{if(!C(t,2,3))return s;const r=h(t[0]);if(!r)return s;
let n=w(t,1);if(p(n))return n;let e=1;
if(3==t.length){if(e=w(t,2),p(e))return e}else r.r1==r.r2&&r.c2>r.c1&&(e=n,n=1);
return n<1||e<1?s:n>r.r2-r.r1+1||e>r.c2-r.c1+1?f:g(r.c1+e-1,r.r1+n-1)},
MATCH:t=>{if(!C(t,2,3))return s;const r=O(t[0]);if(p(r))return r;if(null==r)return c;
const n=h(t[1]);if(!n)return s;let e=1;
if(3==t.length){if(e=w(t,2),p(e))return e;e=d.sign(e)}
if(n.r1!=n.r2&&n.c1!=n.c2)return c;const o=R(r,N(n),e);return o<0?c:o+1},
CONCAT:t=>{let r="";for(const n of t){const t=h(n);
for(const e of t?N(t):[O(n)]){const t=m(e);if(p(t))return t;r+=t}}return r},LEFT:t=>I(t,1),RIGHT:t=>I(t,0),
LEN:t=>{if(!C(t,1,1))return s;const r=m(O(t[0]));return p(r)?r:r.length},
DATE:t=>{if(!C(t,3,3))return s;const r=[w(t,0),w(t,1),w(t,2)];
for(const t of r)if(p(t))return t;const[n,e,o]=r;
if(n<1900||n>9999)return i;
const c=12*n+(e-1),f=d.floor(c/12),u=Date.UTC(f,c-12*f,1)/864e5+(o-1)+25569;
return u<61||u>2958465?i:u},YEAR:t=>L(t,0),MONTH:t=>L(t,1),DAY:t=>L(t,2)};
function O(t){switch(t[0]){
case"l":return t[1];case"g":return t[2]?g(t[1].c1,t[1].r1):s;case"w":return l;
case"u":{const r=O(t[2]);if("+"==t[1])return r;const n=U(r);return p(n)?n:0==n?0:-n}
case"p":{const r=U(O(t[1]));return p(r)?r:r/100}
case"f":{const r=x[t[1]];return r?r(t[2]):l}
case"b":return function(t,r,n){
if("&"==t){const t=m(r);if(p(t))return t;const e=m(n);return p(e)?e:t+e}
if("=<>" .includes(t[0])){if(p(r))return r;if(p(n))return n;
const e=S(r,n);return{"=":0==e,"<>":0!=e,"<":e<0,">":e>0,"<=":e<=0,">=":e>=0}[t]}
const e=U(r);if(p(e))return e;const o=U(n);if(p(o))return o;
if("^"==t){if(0==e&&0==o)return i;if(0==e&&o<0)return u;
const t=d.pow(e,o);return t!=t?i:A(t)}
return{"+":A(e+o),"-":A(e-o),"*":A(e*o),"/":0==o?u:A(e/o)}[t]}(t[1],O(t[2]),O(t[3]))}}
return n.map(t=>{const[r,n]=y(t),e=g(r,n);
return t+"\t"+(p(e)?e.e:"boolean"==typeof e?e?"TRUE":"FALSE":"string"==typeof e?JSON.stringify(e):""+e)+"\n"}).join("")}
for(const e of t.readdirSync(r)){const o=t.readFileSync(r+"/"+e+"/workbook.txt","utf8");let s;
t.mkdirSync(n+"/"+e,{recursive:!0});try{s=R(o)}catch{s=""}t.writeFileSync(n+"/"+e+"/values.txt",s)}
