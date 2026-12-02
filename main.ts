import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:G='/input',MAKEFUN_OUTPUT_DIR:H='/output'}=process.env;
const TH=c=>{throw{e:c}},fin=x=>isFinite(x)?x:TH('#NUM!');
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m,Rf;
const N=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?v?1:0:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:TH('#VALUE!');
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':(+v.toPrecision(15)||0)+'';
const B=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()]??TH('#VALUE!'));
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const D=v=>typeof v=='number'?0:typeof v=='string'?'':false;
function O(a,b){if(a===null)a=D(b);if(b===null)b=D(a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){const u=a.toLowerCase(),w=b.toLowerCase();return(u>w)-(u<w)}return(a>b)-(a<b)}

const J=(y,mo,d)=>Date.UTC(y,mo-1,d)/864e5+25569;
const Z=n=>new Date((n-25569)*864e5).toISOString().slice(0,10).split('-');
function K(s){s=s.trim();const o=[];TK.lastIndex=0;while(TK.lastIndex<s.length){m=TK.exec(s);if(!m)break;o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:m[5])}return o}
function P(s){const T=K(s);let i=0;const op=v=>T[i]===v;const bin=(n,o)=>()=>{let a=n();while(o.includes(T[i]))a=['b',T[i++],a,n()];return a};const prim=()=>{const t=T[i++];if(t[0]<2)return['l',t[1]];if(t[0]==2){const[a,b]=t[1].split(':');const C=s=>[s.charCodeAt(0)-64,+s.slice(1)],A=C(a),F=C(b||a),g=[Math.min(A[0],F[0]),Math.min(A[1],F[1]),Math.max(A[0],F[0]),Math.max(A[1],F[1])];Rf.push(g);return['r',...g]}if(t[0]==3){if(op('(')){i++;const a=[];for(;!op(')');){a.push(cmp());if(!op(','))break;i++}i++;return['f',t[1],a]}if(t[1]=='TRUE'||t[1]=='FALSE')return['l',t[1]=='TRUE'];return['x',t[1]]}const e=cmp();i++;return e};const un=()=>op('-')||op('+')?['n',T[i++],un()]:prim();const pc=()=>{let a=un();while(op('%')){i++;a=['p',0,a]}return a};const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<> < > <= >=');return cmp()}
function A(text){
const M=new Map();
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};if(s[0]=='='){Rf=[];x.a=P(s.slice(1));x.w=Rf}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(r*32+c,x)}
const Fs=[...M.values()].filter(x=>x.a),cy=new Set();
for(const f of Fs){const sn=new Set([f]),st=[f];let h=0;while(st.length&&!h){const w=st.pop();for(const q of w.w){if(h)break;for(const g of Fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3]){if(g===f)h=1;else if(!sn.has(g)){sn.add(g);st.push(g)}}}}if(h)cy.add(f)}
const V=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(cy.has(x))TH('#CIRC!');if(x.er)throw x.er;if(x.v===undefined){try{x.v=e(x.a)}catch(er){x.er=er?.e?er:{e:'#VALUE!'};throw x.er}x.v??=0}return x.v};
const TV=(c,r)=>{try{return V(c,r)}catch(er){return er}};
const G=n=>n[0]=='r'?n:null;
const CC=(p,F)=>{const o=[];for(let r=p[2];r<=p[4];r++)for(let c=p[1];c<=p[3];c++)o.push(F(c,r));return o};
const U=a=>{const o=[];for(const n of a){const p=G(n);if(p){for(const v of CC(p,V))if(typeof v=='number')o.push(v)}else o.push(N(e(n)))}return o};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||x?.e||R(x)!==R(v))continue;const o=O(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const H=(a,l)=>{if(!a.length||a.length>2)TH('#VALUE!');const t=T(e(a[0]));const n=a.length==2?~~N(e(a[1])):1;if(n<0)TH('#VALUE!');return l?t.slice(0,n):t.slice(t.length-n)};
const Y=(a,k)=>{if(a.length!=1)TH('#VALUE!');const n=~~N(e(a[0]));if(n<61||n>2958465)TH('#NUM!');return +Z(n)[k]};
const X=(a,h)=>{const x=U(a);let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const F={
SUM:a=>fin(U(a).reduce((s,y)=>s+y,0)),
AVERAGE:a=>{const x=U(a);if(!x.length)TH('#DIV/0!');return fin(x.reduce((s,y)=>s+y,0)/x.length)},
MIN:a=>X(a,0),MAX:a=>X(a,1),
COUNT:a=>{let n=0;for(const t of a){const p=G(t);if(p){for(const v of CC(p,TV))if(typeof v=='number')n++}else{let v;try{v=e(t)}catch{continue}if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string')try{N(v);n++}catch{}}}return n},
IF:a=>{if(a.length<2||a.length>3)TH('#VALUE!');return B(e(a[0]))?e(a[1]):a.length==3?e(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)TH('#VALUE!');const v=e(a[0]);if(v===null)TH('#N/A');const p=G(a[1]);if(!p)TH('#VALUE!');const c=~~N(e(a[2]));const ap=a.length==4?B(e(a[3])):true;if(c<1)TH('#VALUE!');if(c>p[3]-p[1]+1)TH('#REF!');const k=L(v,CC([0,p[1],p[2],p[1],p[4]],TV),ap?1:0);if(k<0)TH('#N/A');return V(p[1]+c-1,p[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)TH('#VALUE!');const p=G(a[0]);if(!p)TH('#VALUE!');let r=~~N(e(a[1]));let c=1;if(a.length==3)c=~~N(e(a[2]));else if(p[2]==p[4]&&p[3]>p[1]){c=r;r=1}if(r<1||c<1)TH('#VALUE!');if(r>p[4]-p[2]+1||c>p[3]-p[1]+1)TH('#REF!');return V(p[1]+c-1,p[2]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)TH('#VALUE!');const v=e(a[0]);if(v===null)TH('#N/A');const p=G(a[1]);if(!p)TH('#VALUE!');let t=1;if(a.length==3)t=Math.sign(~~N(e(a[2])));if(p[2]!=p[4]&&p[1]!=p[3])TH('#N/A');const k=L(v,CC(p,TV),t);if(k<0)TH('#N/A');return k+1},
CONCAT:a=>{let s='';for(const t of a){const p=G(t);for(const v of p?CC(p,V):[e(t)])s+=T(v)}return s},
LEFT:a=>H(a,1),RIGHT:a=>H(a,0),
LEN:a=>{if(a.length!=1)TH('#VALUE!');return T(e(a[0])).length},
DATE:a=>{if(a.length!=3)TH('#VALUE!');const p=[];for(const t of a)p.push(~~N(e(t)));const[y,mo,d]=p;if(y<1900||y>9999)TH('#NUM!');const s=J(y,mo,d);if(!(s>=61&&s<=2958465))TH('#NUM!');return s},
YEAR:a=>Y(a,0),MONTH:a=>Y(a,1),DAY:a=>Y(a,2)};
function e(n){switch(n[0]){
case 'l':return n[1];
case 'r':return n[1]==n[3]&&n[2]==n[4]?V(n[1],n[2]):TH('#VALUE!');
case 'x':return TH('#NAME?');
case 'n':{const v=e(n[2]);return n[1]=='+'?v:-N(v)||0}
case 'p':return N(e(n[2]))/100;
case 'f':return Object.hasOwn(F,n[1])?F[n[1]](n[2]):TH('#NAME?');
default:return b(n[1],e(n[2]),e(n[3]))}}
function b(o,a,c){
if(o=='&')return T(a)+T(c);
if('=<>'.includes(o[0])){const r=O(a,c);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=N(a),y=N(c);
if(o!='^')return fin(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:y==0?TH('#DIV/0!'):x/y);
if(x==0&&y==0)TH('#NUM!');if(x==0&&y<0)TH('#DIV/0!');
const p=x**y;if(p!=p)TH('#NUM!');return fin(p)}
const S=v=>v?.e?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?'"'+v+'"':v+'';
return Fs.map(x=>{let v;try{v=V(x.c,x.r)}catch(er){v=er}return x.ref+'\t'+S(v)+'\n'}).join('')}
for(const id of fs.readdirSync(G)){fs.mkdirSync(H+'/'+id,{recursive:!0});fs.writeFileSync(H+'/'+id+'/values.txt',A(fs.readFileSync(G+'/'+id+'/workbook.txt','utf8')))}
