const fs=require('fs');
let d=process.env.MAKEFUN_INPUT_DIR||'/input',u=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const h={
E(c){throw{e:c}},
e(v){if(v&&v.e)throw v;return v},
cv(v,m){h.e(v);let t=typeof v;if(t=='number')return m==0?v:m==1?''+ +v.toPrecision(15):v!==0;if(t=='boolean')return m==0?v?1:0:m==1?v?'TRUE':'FALSE':v;if(v===null)return m==0?0:m==1?'':false;if(t=='string'){if(m==1)return v;if(m==0){let n=v.match(/^\s*([+-]?[-+\d.eE]+)(%?)\s*$/);if(n){let x=Number(n[1]);if(x===x)return x/(n[2]?100:1)}}else{let u=v.toLowerCase();if(u=='true'||u=='false')return u=='true'}}h.E('#VALUE!')},
I(v){return Math.trunc(h.cv(v,0))},
Q(x){return isFinite(x)?x:h.E('#NUM!')},
C(a,b){if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
K(a,o,b){h.e(a);h.e(b);a=a??(typeof b=='number'?0:typeof b=='string'?'':false);b=b??(typeof a=='number'?0:typeof a=='string'?'':false);let c=typeof a==typeof b?h.C(a,b):'nsb'.indexOf((typeof a)[0])-'nsb'.indexOf((typeof b)[0]);return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0},
L(v,l,t,z){let f=-1;for(let i=0;i<l.length;i+=z||1){let x=l[i];if(x===null||(x&&x.e)||typeof x!=typeof v)continue;let c=h.C(v,x);if(!t){if(!c)return i}else{if(t*c<0)break;f=i}}return f},
D(a,b,m){if(m){if(!a&&!b)h.E('#NUM!');if(!a&&b<0)h.E('#DIV/0!')}else if(!b)h.E('#DIV/0!');let x=m?Math.pow(a,b):a/b;if(!isFinite(x))h.E('#NUM!');return x},
S(m,...a){let s=0,n=0,q=1/0,r=-1/0,f=y=>{s+=y;n++;if(y<q)q=y;if(y>r)r=y};for(let x of a){x=x();if(!Array.isArray(x))x=[h.cv(x,0)];for(let y of x){h.e(y);if(y===+y)f(y)}}if(!isFinite(s))h.E('#NUM!');return m==0?s:m==1?n?s/n:h.E('#DIV/0!'):m==2?n?q:0:n?r:0},
O(...a){let n=0;for(let x of a){let v;try{v=x()}catch(z){continue}if(Array.isArray(v)){for(let y of v)if(y===+y)n++}else if(v!==null){try{h.cv(v,0);n++}catch(z){}}}return n},
J(...a){let t='';for(let x of a){x=x();if(!Array.isArray(x))x=[x];for(let y of x)t+=h.cv(y,1)}return t},
w(t,n,r){let l=arguments.length;if(l<2||l>3)h.E('#VALUE!');t=h.cv(t(),1);if(l==2){r=n;n=1}else n=h.I(n());if(n<0)h.E('#VALUE!');return r?n?t.slice(-n):'':t.slice(0,n)},
Z(t){if(arguments.length-1)h.E('#VALUE!');return h.cv(t(),1).length},
y(s){if(!(s>=61&&s<=2958465))h.E('#NUM!');return s},
k(v){v=v();h.e(v);if(v===null)h.E('#N/A');return v},
A(a,b,c){if(arguments.length-3)h.E('#VALUE!');a=h.I(a());b=h.I(b());c=h.I(c());if(a<1900||a>9999)h.E('#NUM!');return h.y(Date.UTC(a,b-1,c)/864e5+25569)},
Y(m,s){if(arguments.length-2)h.E('#VALUE!');s=h.y(h.I(s()));let dd=new Date((s-25569)*864e5);return m==0?dd.getUTCFullYear():m==1?dd.getUTCMonth()+1:dd.getUTCDate()},
V(v,t,c,a){v=h.k(v);if(arguments.length<3||arguments.length>4)h.E('#VALUE!');t=t();c=h.I(c());a=a?h.cv(a(),2):true;if(c<1||c>t.w)h.E(c<1?'#VALUE!':'#REF!');let r=h.L(v,t,a?1:0,t.w);if(r<0)h.E('#N/A');return t[r+c-1]},
X(t,r,c){if(arguments.length<2||arguments.length>3)h.E('#VALUE!');t=t();r=h.I(r());if(arguments.length==2){if(t.h==1&&t.w>1){c=r;r=1}else c=1}else c=h.I(c());if(r<1||c<1||r>t.h||c>t.w)h.E(r<1||c<1?'#VALUE!':'#REF!');return t[(r-1)*t.w+c-1]},
M(v,t,y){v=h.k(v);if(arguments.length<2||arguments.length>3)h.E('#VALUE!');t=t();y=y?Math.sign(h.I(y())):1;if(t.w>1&&t.h>1)h.E('#N/A');let r=h.L(v,t,y);if(r<0)h.E('#N/A');return r+1},
i(c,t,f){if(arguments.length<2||arguments.length>3)h.E('#VALUE!');return h.cv(c(),2)?t():f?f():false}
};
let s='',q=0,g=[],ca=new Map();
function sp(){while(s[q]==' ')q++}
function rr(){sp();let m=s.slice(q).match(/^\$?([A-Za-z])\$?(\d+)(?![A-Za-z0-9_.(])/);if(!m)return 0;let k=m[1].toUpperCase()+m[2];g.push(k);q+=m[0].length;return k}
function rc(a,b,f){let c1=a.charCodeAt(0),r1=+a.slice(1),c2=b.charCodeAt(0),r2=+b.slice(1),n1=Math.min(c1,c2),n2=Math.max(c1,c2),m1=Math.min(r1,r2),m2=Math.max(r1,r2);for(let r=m1;r<=m2;r++)for(let c=n1;c<=n2;c++)f(String.fromCharCode(c)+r);return[n2-n1+1,m2-m1+1]}
function br(){let o=q;let a=rr();if(!a){q=o;return 0}sp();let b=a;if(s[q]==':'){q++;b=rr();if(!b){q=o;return 0}}sp();if(s[q]==','||s[q]==')'){if(b!==a)rc(a,b,k=>g.push(k));return[a,b]}q=o;return 0}
function P(p){sp();let x,c=s[q],u=s.slice(q);if(c=='-'){q++;x=`(0-cv(${P(6)},0))`}else if(c=='+'){q++;x=P(6)}else if(c=='('){q++;x='('+P(0)+')';sp();if(s[q]==')')q++}else if(c=='"'){let m=u.match(/^"((?:[^"]|"")*)"/);q+=m[0].length;x=JSON.stringify(m[1].replace(/""/g,'"'))}else if(/\d/.test(c)){let m=u.match(/^\d+(\.\d*)?/);q+=m[0].length;x=m[0]}else if(/[A-Za-z_$]/.test(c)){let r=rr();if(r){x=`R('${r}')`;sp();if(s[q]==':'){q++;let r2=rr();if(r2){rc(r,r2,k=>g.push(k));x=`E('#VALUE!')`}}}else{let m=u.match(/^[A-Za-z0-9_.]+/);let wd=m[0].toUpperCase();q+=m[0].length;if(wd=='TRUE'||wd=='FALSE')x=wd.toLowerCase();else{sp();if(s[q]=='('){q++;x=cl(wd)}else x=`E('#NAME?')`}}}else x=`E('#VALUE!')`;for(;;){sp();if(s[q]=='%'){q++;x=`cv(${x},0)/100`}else break}for(;;){sp();let m=s.slice(q).match(/^(<=|>=|<>|=|<|>|&|\+|-|\*|\/|\^)/);if(!m)break;let o=m[0],b=+'111233445'['<>=&+-*/^'.indexOf(o[0])];if(b<=p)break;q+=o.length;let y=P(b),A=`cv(${x},0)`,B=`cv(${y},0)`;x=b==1?`K(e(${x}),'${o}',e(${y}))`:b==2?`cv(${x},1)+cv(${y},1)`:o=='/'?`D(${A},${B})`:o=='^'?`D(${A},${B},1)`:`Q(${A}${o}${B})`}return x}
function cl(w){let a=[];for(;;){sp();if(s[q]==')'){q++;break}let r='SUM,AVERAGE,MIN,MAX,COUNT,CONCAT'.includes(w)||'VLOOKUP1,INDEX0,MATCH1'.includes(w+a.length),x;if(r){let b=br();if(b)x=`G('${b[0]}','${b[1]}')`;else{x=P(0);if('VLOOKUP,INDEX,MATCH'.includes(w))x=`E('#VALUE!')`}}else x=P(0);a.push(x);sp();if(s[q]==')'){q++;break}if(s[q]==',')q++}let j=a.map(x=>`(()=>${x})`).join(','),i='SUM,AVERAGE,MIN,MAX,YEAR,MONTH,DAY,LEFT,RIGHT'.split(',').indexOf(w);if(i>=0)return i<4?`S(${i},${j})`:i<7?`Y(${i-4},${j})`:j?`w(${j},${i-7})`:`E('#VALUE!')`;let d={COUNT:'O',CONCAT:'J',VLOOKUP:'V',INDEX:'X',MATCH:'M',LEN:'Z',DATE:'A',IF:'i'};if(d[w])return `${d[w]}(${j})`;return `E('#NAME?')`}
function wb(id){let b={},o=[];for(let ln of fs.readFileSync(d+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let[k,c]=ln.split('\t');if(c[0]=='='){b[k]={f:c.slice(1)};o.push(k)}else b[k]=c[0]=="'"?c.slice(1):c=='TRUE'||c=='FALSE'?c=='TRUE':/^-?\d+(\.\d+)?$/.test(c)?+c:c}
let ed={};for(let k of o){let cc=ca.get(b[k].f);if(!cc){s=b[k].f;q=0;g=[];g.f=new Function('h','with(h){return '+P(0)+'}');ca.set(b[k].f,g);cc=g}ed[k]=cc}
let cy=new Set();for(let k of o){let z=new Set(ed[k]);for(let x of z)for(let y of ed[x]||[])z.add(y);if(z.has(k))cy.add(k)}
let mm={};function vl(k){if(k in mm)return mm[k];let v;if(cy.has(k))v={e:'#CIRC!'};else{try{v=ca.get(b[k].f).f(h)}catch(x){v=x}}return mm[k]=v}
function R(k){let c=b[k];return c===undefined?null:c&&c.f!==undefined?vl(k):c}
function G(a,bb){let x=[],w=rc(a,bb,k=>x.push(R(k)));x.w=w[0];x.h=w[1];return x}
h.R=R;h.G=G;fs.mkdirSync(u+'/'+id,{recursive:true});fs.writeFileSync(u+'/'+id+'/values.txt',o.map(k=>{let v=vl(k);return k+'\t'+(v===null?'0':typeof v=='number'?String(v||0):typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v&&v.e?v.e:'#VALUE!')+'\n'}).join(''))}
for(let id of fs.readdirSync(d).sort()){try{wb(id)}catch(x){console.error(id,x)}}
