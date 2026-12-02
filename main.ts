import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const er=c=>({e:c}),D0=er('#DIV/0!'),VL=er('#VALUE!'),RF=er('#REF!'),NM=er('#NAME?'),NA=er('#N/A'),NU=er('#NUM!'),CI=er('#CIRC!');
const E=v=>v!=null&&typeof v=='object'&&typeof v.e=='string';const E0=-2209161600000;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;const tN=v=>typeof v==='number'?v:v===null?0:E(v)?v:typeof v==='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:VL)(NR.exec(v));
const tT=v=>typeof v==='string'?v:v===null?'':E(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':v===0?'0':String(+v.toPrecision(15));
const tB=v=>typeof v==='boolean'?v:E(v)?v:v===null?false:typeof v==='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:VL;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
function od(a,b){if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);
if(x!==y)return x<y?-1:1;
if(x===1)return(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0)
return a<b?-1:a>b?1:0;
}
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){let m,i=0;const t=[];
TOK.lastIndex=0;
while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]===v;
const bn=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{
let a;const x=t[i++];
if(x[1])a=['l',+x[1]];
else if(x[2])a=['l',x[2].slice(1,-1).replaceAll('""','"')];
else if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]);a=p===q?['g',p[0],p[1]]:['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]}
else if(x[4]){const w=x[4].toUpperCase();if(!op('('))a=w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w];else{const b=[];for(i++;!op(')');op(',')&&i++)b.push(cm());i++;a=['f',w,b]}}
else{a=cm();i++}
for(;op('%');i++)a=['p',a];
return a;
};
const un=()=>(op('-')||op('+')?['u',t[i++][5],un()]:pr());
const pw=bn(un,'^'),pd=bn(pw,'*/'),ad=bn(pd,'+-'),ct=bn(ad,'&'),cm=bn(ct,'=<><><=>=');
return cm();
}
function W(text){const C=new Map(),Q=[];
for(const L of text.split('\n')){if(!L)continue;
const[R,s]=L.split('\t'),c=R.charCodeAt(0)-64,r=+R.slice(1),x={c,r};
if(s[0]==='='){x.a=P(s.slice(1));Q.push(R)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x);
}
const F=[...C.values()].filter(x=>x.a),D=new Map();
const wk=(n,S)=>{if(n[0]==='g'){const x=n[3]??n[1],y=n[4]??n[2];for(const g of F)if(g.c>=n[1]&&g.c<=x&&g.r>=n[2]&&g.r<=y)S.add(g)}else for(const c of n)if(Array.isArray(c))wk(c,S)};
for(const f of F){const S=new Set();wk(f.a,S);D.set(f,S)}
const Y=new Set();
for(const f of F){const S=new Set(),s=[...D.get(f)];
while(s.length){const w=s.pop();if(w===f){Y.add(f);break}if(!S.has(w)){S.add(w);s.push(...D.get(w))}}
}
const cv=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return CI;return x.v??=ev(x.a)??0};
const rc=n=>n[0]==='g'?(n.length===3?[n[1],n[2],n[1],n[2]]:n.slice(1)):null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
const nm2=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q)){if(E(v))return v;if(typeof v==='number')o.push(v)}}else{const v=tN(ev(n));if(E(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||E(x)||E(v)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wi=a=>{const v=tN(ev(a));return E(v)?v:Math.trunc(v)};
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const fn=x=>Number.isFinite(x)?x:NU;
const g2=(a,f)=>{const x=nm2(a);return E(x)?x:f(x)};
const FN={SUM:a=>g2(a,x=>fn(x.reduce((p,q)=>p+q,0))),
AVERAGE:a=>g2(a,x=>x.length?fn(x.reduce((p,q)=>p+q,0)/x.length):D0),
MIN:a=>g2(a,x=>x.length?Math.min(...x):0),
MAX:a=>g2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))n+=typeof v==='number'}else{const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!E(tN(v))}}return n},
IF:a=>!cn(a,2,3)?VL:(c=>E(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false)(tB(ev(a[0]))),
VLOOKUP:a=>{if(!cn(a,3,4))return VL;const v=ev(a[0]);if(E(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return VL;const c=wi(a[2]);if(E(c))return c;const p=a.length===4?tB(ev(a[3])):true;if(E(p))return p;if(c<1)return VL;if(c>q[2]-q[0]+1)return RF;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!cn(a,2,3))return VL;const q=rc(a[0]);if(!q)return VL;let r=wi(a[1]);if(E(r))return r;let c=1;if(a.length===3){c=wi(a[2]);if(E(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return VL;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!cn(a,2,3))return VL;const v=ev(a[0]);if(E(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return VL;let t=1;if(a.length===3){t=wi(a[2]);if(E(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=lk(v,co(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=tT(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>!cn(a,1,1)?VL:(t=>E(t)?t:t.length)(tT(ev(a[0]))),
DATE:a=>{if(!cn(a,3,3))return VL;const p=a.map(wi),e=p.find(E);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return NU;const o=y*12+m-1,yy=Math.floor(o/12),s=(Date.UTC(yy,o-yy*12,1)-E0)/864e5+d-1;return s<61||s>2958465||s!==s?NU:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),};
function sd(a,l){if(!cn(a,1,2))return VL;const t=tT(ev(a[0]));if(E(t))return t;const n=a.length===2?wi(a[1]):1;if(E(n))return n;if(n<0)return VL;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(!cn(a,1,1))return VL;let n=tN(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NU;const q=new Date(E0+n*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][k]}
function ev(n){const k=n[0];return k==='l'?n[1]:k==='g'?n.length===3?cv(n[1],n[2]):VL:k==='n'?NM:k==='u'?((v=>n[1]==='+'?v:(x=>E(x)?x:-x||0)(tN(v)))(ev(n[2]))):k==='p'?((x=>E(x)?x:x/100)(tN(ev(n[1])))):k==='f'?((f=>f?f(n[2]):NM)(FN[n[1]])):bn(n[1],ev(n[2]),ev(n[3]));
}
function bn(o,a,b){if(o==='&')return(s=>E(s)?s:(t=>E(t)?t:s+t)(tT(b)))(tT(a));
if('=<>'.includes(o[0]))return(a=>E(a)?a:(b=>E(b)?b:(d=>o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0)(od(a,b)))(b))(a);
const x=tN(a);if(E(x))return x;const y=tN(b);if(E(y))return y;
return o==='+'?fn(x+y):o==='-'?fn(x-y):o==='*'?fn(x*y):o==='/'?y===0?D0:fn(x/y):x===0&&y===0?NU:x===0&&y<0?D0:(p=>Number.isNaN(p)?NU:fn(p))(Math.pow(x,y));
}
const fm=v=>E(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0);
return Q.map(R=>R+'\t'+fm(cv(R.charCodeAt(0)-64,+R.slice(1)))+'\n').join('');
}
const ID=process.env.MAKEFUN_INPUT_DIR??'/input',OD=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of readdirSync(ID).sort()){mkdirSync(OD+'/'+id,{recursive:true});writeFileSync(OD+'/'+id+'/values.txt',W(readFileSync(ID+'/'+id+'/workbook.txt','utf8')))}
