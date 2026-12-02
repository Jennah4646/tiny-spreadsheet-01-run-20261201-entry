import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as d}from'node:fs';
const[D0,VL,RF,NM,NA,NU,CI]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const E=v=>v&&v.e;const E0=-2209161600000;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;const tN=v=>typeof v=='number'?v:v==null?0:E(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:VL)(NR.exec(v));
const tT=v=>typeof v=='string'?v:v==null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const tB=v=>typeof v=='boolean'?v:E(v)?v:v==null?false:typeof v=='number'?v!=0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:VL;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const M=Math.min,X=Math.max;
function od(a,b){a??=[0,'',false][rk(b)];b??=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;x==1&&(a=a.toLowerCase(),b=b.toLowerCase());return a<b?-1:a>b?1:0}
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){let m,i=0;const t=[];
for(TOK.lastIndex=0;TOK.lastIndex<s.length&&(m=TOK.exec(s));)t.push(m);
const op=v=>t[i]?.[5]==v;
const bn=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{
let a;const x=t[i++];
if(x[1])a=['l',+x[1]];
else if(x[2])a=['l',x[2].slice(1,-1).replace(/""/g,'"')];
else if(x[3]){const[p,q]=x[3].replace(/\$/g,'').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]);a=q?['g',M(p[0],q[0]),M(p[1],q[1]),X(p[0],q[0]),X(p[1],q[1])]:['g',p[0],p[1]]}
else if(x[4]){const w=x[4].toUpperCase();if(!op('('))a=w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w];else{const b=[];for(i++;!op(')');op(',')&&i++)b.push(cm());i++;a=['f',w,b]}}
else{a=cm();i++}
for(;op('%');i++)a=['p',a];
return a;
};
const un=()=>(op('-')||op('+')?['u',t[i++][5],un()]:pr());
const pw=bn(un,'^'),pd=bn(pw,'*/'),ad=bn(pd,'+-'),ct=bn(ad,'&'),cm=bn(ct,'=<><><=>=');
return cm();
}
function W(text){const C=new Map(),Q=[];
for(const L of text.split('\n'))if(L){const[R,s]=L.split('\t'),c=R.charCodeAt(0)-64,r=+R.slice(1),x={c,r};
if(s[0]=='='){x.a=P(s.slice(1));Q.push([R,c,r])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x);
}
const F=[...C.values()].filter(x=>x.a);
const dp=(n,S)=>{if(n[0]=='g'){const x=n[3]||n[1],y=n[4]||n[2];for(const g of F)if(g.c>=n[1]&&g.c<=x&&g.r>=n[2]&&g.r<=y)S.push(g)}else for(const c of n)if(Array.isArray(c))dp(c,S)};
const Y=new Set();
for(const f of F){const V=new Set(),s=[];dp(f.a,s);while(s.length){const w=s.pop();w==f?Y.add(f):V.has(w)||(V.add(w),dp(w.a,s))}}
const cv=(c,r)=>{const x=C.get(r*32+c);return!x?null:!x.a?x.v:Y.has(x)?CI:x.v??=ev(x.a)??0};
const rc=n=>n[0]=='g'?(n.length<4?[n[1],n[2],n[1],n[2]]:n.slice(1)):null;
const co=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
const nm2=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q)){if(E(v))return v;typeof v=='number'&&o.push(v)}}else{const v=tN(ev(n));if(E(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||E(x)||E(v)||rk(x)!=rk(v))continue;const o=od(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const wi=a=>{const v=tN(ev(a));return E(v)?v:Math.trunc(v)};
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const fn=x=>isFinite(x)?x:NU;
const g2=(a,f)=>{const x=nm2(a);return E(x)?x:f(x)};
const FN={SUM:a=>g2(a,x=>fn(x.reduce((p,q)=>p+q,0))),
AVERAGE:a=>g2(a,x=>x.length?fn(x.reduce((p,q)=>p+q,0)/x.length):D0),
MIN:a=>g2(a,x=>x.length?M(...x):0),
MAX:a=>g2(a,x=>x.length?X(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))typeof v=='number'&&n++}else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!E(tN(v))}}return n},
IF:a=>!cn(a,2,3)?VL:(c=>E(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false)(tB(ev(a[0]))),
VLOOKUP:a=>{if(!cn(a,3,4))return VL;const v=ev(a[0]);if(E(v))return v;if(v==null)return NA;const q=rc(a[1]);if(!q)return VL;const c=wi(a[2]);if(E(c))return c;const p=a[3]?tB(ev(a[3])):true;if(E(p))return p;if(c<1)return VL;if(c>q[2]-q[0]+1)return RF;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!cn(a,2,3))return VL;const q=rc(a[0]);if(!q)return VL;let r=wi(a[1]);if(E(r))return r;let c=1;if(a[2]){c=wi(a[2]);if(E(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return VL;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!cn(a,2,3))return VL;const v=ev(a[0]);if(E(v))return v;if(v==null)return NA;const q=rc(a[1]);if(!q)return VL;let t=1;if(a[2]){t=wi(a[2]);if(E(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return NA;const k=lk(v,co(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=tT(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>!cn(a,1,1)?VL:(t=>E(t)?t:t.length)(tT(ev(a[0]))),
DATE:a=>{if(!cn(a,3,3))return VL;const p=a.map(wi),e=p.find(E);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return NU;const s=(Date.UTC(y,m-1,1)-E0)/864e5+d-1;return s<61||s>2958465||s!=s?NU:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),};
function sd(a,l){if(!cn(a,1,2))return VL;const t=tT(ev(a[0]));if(E(t))return t;const n=a[1]?wi(a[1]):1;if(E(n))return n;if(n<0)return VL;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(!cn(a,1,1))return VL;let n=tN(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NU;const q=new Date(E0+n*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][k]}
function ev(n){const k=n[0];return k=='l'?n[1]:k=='g'?n.length<4?cv(n[1],n[2]):VL:k=='n'?NM:k=='u'?((v=>n[1]=='+'?v:(x=>E(x)?x:-x||0)(tN(v)))(ev(n[2]))):k=='p'?((x=>E(x)?x:x/100)(tN(ev(n[1])))):k=='f'?(FN[n[1]]||(()=>NM))(n[2]):bn(n[1],ev(n[2]),ev(n[3]));
}
function bn(o,a,b){if(o=='&'){const u=tT(a),w=tT(b);return E(u)?u:E(w)?w:u+w}
if(o>'/'&&o<'^'){if(E(a))return a;if(E(b))return b;const d=od(a,b);return d?d<0?o[0]=='<':o[0]=='>'||o=='<>':o=='='||o=='<='||o=='>='}
const x=tN(a);if(E(x))return x;const y=tN(b);if(E(y))return y;
return o=='+'?fn(x+y):o=='-'?fn(x-y):o=='*'?fn(x*y):o=='/'?y==0?D0:fn(x/y):x==0&&y==0?NU:x==0&&y<0?D0:(p=>p!=p?NU:fn(p))(x**y);
}
const fm=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
return Q.map(q=>q[0]+'\t'+fm(cv(q[1],q[2]))+'\n').join('');
}
const{MAKEFUN_INPUT_DIR:ID='/input',MAKEFUN_OUTPUT_DIR:OD='/output'}=process.env;
for(const id of a(ID).sort()){const p=ID+'/'+id,q=OD+'/'+id;d(q,{recursive:true});c(q+'/values.txt',W(b(p+'/workbook.txt','utf8')))}
