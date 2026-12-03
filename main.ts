import t from"node:fs"
const{MAKEFUN_INPUT_DIR:r="/input",MAKEFUN_OUTPUT_DIR:n="/output"}=process.env
let e
const[s,c,f,u,i,l,a]="#VALUE!|#N/A|#REF!|#DIV/0!|#NUM!|#NAME?|#CIRC!".split("|").map(t=>({e:t})),
p=t=>t&&t.e,
A=t=>isFinite(t)?t:i,
d=Math,
g=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-P]\$?[1-9]\d?(?::\$?[A-P]\$?[1-9]\d?)?)(?![\w.(])|([A-Z]+)|(<[=>]?|>=?|[-+*/^&=%,()]))/y,
y=t=>[t.charCodeAt()-64,+t.slice(1)],
h=t=>t=="^"?5:t[0]=="&"?2:"=<>".includes(t[0])?1:"+-".includes(t)?3:"*/".includes(t)?4:0,
E=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/,
K=t=>t instanceof Array,
J=t=>{throw t},
Y=t=>p(t)?J(t):t,
U=t=>t*1===t?t:t==null?0:p(t)?J(t):t===!0||t===!1?+t:(e=E.exec(t))?+e[1]/(e[4]?100:1):J(s),
m=t=>t+""===t?t:t==null?"":p(t)?J(t):t===!0||t===!1?t?"TRUE":"FALSE":""+ +t.toPrecision(15),
b=t=>p(t)?J(t):t===!0||t===!1?t:t==null?!1:t*1===t?!!t:/^true$/i.test(t)?!0:/^false$/i.test(t)?!1:J(s),
T=t=>t*1===t?0:t+""===t?1:2,
N=(t,r)=>t??(+r===r?0:""+r===r&&""),
S=(t,r)=>{t=N(t,r),r=N(r,t);let n=T(t)-T(r);return n?n>0?1:-1:T(t)==1?(t=t.toLowerCase(),r=r.toLowerCase(),t<r?-1:t>r?1:0):d.sign(t-r)},
D=(t,n)=>n?A(t/n):u,
X=(t,n)=>t?A(t**n):n?n<0?u:0:i
function F(t){const r=[];let n,e=0
for(g.lastIndex=0;g.lastIndex<t.length&&(n=g.exec(t));)r.push(n)
const o=t=>r[e]?.[5]==t,
B=(t,a,b)=>"&"==t?"m("+a+")+m("+b+")":"=<>".includes(t[0])?"S(Y("+a+"),Y("+b+"))"+(t=="="?"==0":t=="<>"?"!=0":t+"0"):"/"==t?"D(U("+a+"),U("+b+"))":"^"==t?"X(U("+a+"),U("+b+"))":"A(U("+a+")"+t+"U("+b+"))",
s=t=>{let n=c();for(let j,k;(j=r[e])&&(k=j[5])&&("%"==k||h(k)>=t);)n="%"==k?(e++,"(U("+n+")/100)"):(e++,B(k,n,s(h(k)+1)));return n},
c=()=>o("-")?(e++,"(-U("+c()+")||0)"):f(),
f=()=>{const t=r[e++]
if(t[1])return t[1]
if(t[2])return t[2]
if(t[3]){const[a,b]=t[3].replace(/\$/g,"").split(":").map(y);return b?"["+a+","+b+"]":"g("+a[0]+","+a[1]+")"}
if(t[4]){const n=t[4];if(o("(")){const a=[];for(e++;!o(")");a.push(s(1)))o(",")&&e++;e++;return n=="IF"?"(b("+a[0]+")?"+a[1]+":"+(a[2]??"!1")+")":"(x."+n+"||(()=>l))(["+a.join(",")+"])"}return n=="TRUE"?"!0":n=="FALSE"?"!1":"l"}
const n=s(1);return e++,n}
return s(1)}
function R(t){const r=[],n=[]
for(const e of t.split("\n")){if(!e)continue
const t=e.indexOf("\t"),o=e.slice(0,t),s=e.slice(t+1),[c,f]=y(o),u={c,r:f}
"="==s[0]?(u.js=F(s.slice(1)),n.push(o)):u.v="'"==s[0]?s.slice(1):"TRUE"==s||"FALSE"!=s&&(/^-?\d+\.?\d*$/.test(s)?+s:s)
r[16*f+c]=u}
const V=t=>{try{return eval(t)}catch(e){if(p(e))return e;throw e}},
g=(t,n)=>{const e=r[16*n+t];if(!e)return null;if(!e.js)return e.v;if(e.v!==undefined)return e.v;if(e.b)return a;e.b=1;e.v=V(e.js)??0;e.b=0;return e.v},
P=t=>{const o=[];for(let r=t[1];r<=t[3];r++)for(let n=t[0];n<=t[2];n++)o.push(g(n,r));return o},
R2=(t,r,n)=>{let e=-1;for(const[o,s]of r.entries()){if(null==s||p(s)||T(s)!=T(t))continue;const c=S(s,t);if(!n){if(!c)return o}else{if(c>0)break;e=o}}return e},
w=t=>d.trunc(U(t)),
I=(t,r)=>{const n=m(t[0]);const e=2==t.length?w(t[1]):1;return e<0?s:r?n.slice(0,e):e?n.slice(-e):""},
L=(t,r)=>{const n=w(t[0]);return n<61|n>2958465?i:+new Date(864e5*(n-25569)).toJSON().slice(0,10).split("-")[r]},
M=(t,r)=>{const n=[];for(const a of t){for(const e of K(a)?P(a):[U(a)]){if(p(e))return e;e*1===e&&n.push(e)}}if(!n.length)return 1==r?u:0;const e=n.reduce((a,b)=>a+b,0);return[A(e),A(e/n.length),d.min(...n),d.max(...n)][r]},
x={SUM:t=>M(t,0),AVERAGE:t=>M(t,1),MIN:t=>M(t,2),MAX:t=>M(t,3),
COUNT:t=>{let r=0;for(const n of t){if(K(n)){for(const e of P(n))e*1===e&&r++;continue}const e=n;(e*1===e||e===!0||e===!1||e+""===e&&E.test(e))&&r++}return r},
VLOOKUP:t=>{const r=t[0];if(p(r))return r;if(null==r)return c;const n=t[1],e=w(t[2]),o=4!=t.length||b(t[3]),[v1,v2,v3,v4]=n;if(e>v3-v1+1)return f;const k=R2(r,P([v1,v2,v1,v4]),o?1:0);return k<0?c:g(v1+e-1,v2+k)},
INDEX:t=>{const r=t[0];let n=w(t[1]),e=1;if(3==t.length)e=w(t[2]);return n<1||e<1?s:n>r[3]-r[1]+1||e>r[2]-r[0]+1?f:g(r[0]+e-1,r[1]+n-1)},
MATCH:t=>{const r=t[0];if(p(r))return r;if(null==r)return c;const n=t[1];let e=1;if(3==t.length)e=w(t[2]);const o=R2(r,P(n),e);return o<0?c:o+1},
CONCAT:t=>{let r="";for(const n of t)for(const e of K(n)?P(n):[n])r+=m(e);return r},LEFT:t=>I(t,1),RIGHT:t=>I(t,0),
LEN:t=>m(t[0]).length,
DATE:t=>{const a=t.map(w);if(a[0]<1900|a[0]>9999)return i;let u=Date.UTC(a[0],a[1]-1,a[2])/864e5+25569;return u<61|u>2958465?i:u},YEAR:t=>L(t,0),MONTH:t=>L(t,1),DAY:t=>L(t,2)}
return n.map(t=>{const[r,n]=y(t),e=g(r,n);return t+"\t"+(p(e)?e.e:e===!0?"TRUE":e===!1?"FALSE":e+""===e?JSON.stringify(e):""+e)+"\n"}).join("")}
for(const e of t.readdirSync(r)){const o=t.readFileSync(r+"/"+e+"/workbook.txt","utf8");let s="";t.mkdirSync(n+"/"+e,{recursive:!0});try{s=R(o)}catch{}t.writeFileSync(n+"/"+e+"/values.txt",s)}
