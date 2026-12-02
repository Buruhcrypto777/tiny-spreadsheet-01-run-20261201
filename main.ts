import f from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>{throw{e:c}},VAL='#VALUE!',DIV='#DIV/0!',REF='#REF!',NAM='#NAME?',NA='#N/A',NUM='#NUM!',CIR='#CIRC!';
const N=v=>{if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;let m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(%?)\s*$/.exec(v);return m?+m[1]*(m[2]?.01:1):E(VAL)};
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v===null?false:(v=v.toLowerCase())=='true'?true:v=='false'?false:E(VAL);
const K=v=>Math.trunc(N(v));
const J=v=>v*1===v?0:typeof v=='string'?1:2;
const Q=(a,b)=>{let d=J(a)-J(b);if(d)return d;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
let Tk,p;
const TK=s=>{let t=[],re=/\s+|(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Za-z]+\$?\d*)|(<>|<=|>=|[<>=&+\-*/^%(),:])/g,m;while(m=re.exec(s)){m[1]?t.push(+m[1]):m[2]?t.push(m[2]):m[3]?t.push(m[3].replace(/\$/g,'').toUpperCase()):m[4]&&t.push(m[4])}return t};
const PE=b=>{
 let t=Tk[p++],l;
 if(t=='-')l=['*',-1,PE(7)];else if(t==='+')l=PE(7);
 else if(t=='('){l=PE(0);p++}
 else if(+t===t)l=t;
 else if(t[0]=='"')l=t.slice(1,-1).replace(/""/g,'"');
 else if(typeof t=='string'){
  if(t=='TRUE')l=true;
  else if(t=='FALSE')l=false;
  else if(Tk[p]=='('){p++;let a=[];while(Tk[p]!==')'){a.push(PE(0));if(Tk[p]==',')p++}p++;l=FN[t]?[t,...a]:['?']}
  else if(/^[A-Z]\d+$/.test(t)){l=['r',t];if(Tk[p]==':'){p++;l=['R',t,Tk[p++]]}}
  else l=['?'];
 } else l=['?'];
 while(Tk[p]=='%'){p++;l=['%',l]}
 for(;;){let o=Tk[p],x=BP[o];if(x===undefined||x<b)break;p++;l=[o,l,PE(x+1)]}
 return l;
};
let C={},Y={};
const V=r=>{let c=C[r];if(!c)return null;if('v' in c)return c.v;if(Y[r])E(CIR);return c.v=EV(c.a)};
const G=r=>[r.charCodeAt(0)-65,+r.slice(1)];
const ED=r=>{let s=[];const w=n=>{if(!Array.isArray(n))return;if(n[0]=='r'){if(C[n[1]]&&C[n[1]].a)s.push(n[1])}else if(n[0]=='R'){for(let k of RC(n))if(C[k]&&C[k].a)s.push(k)}else n.forEach(w)};w(C[r].a);return s};
const CYC=o=>{for(let r of o){let s=[r];const d=x=>{for(let y of ED(x)){if(y===r||!s.includes(y)&&s.push(y)&&d(y))return true}return false};if(d(r))Y[r]=1}};
const PC=t=>t[0]=='='?{a:(Tk=TK(t.slice(1)),p=0,PE(0))}:t[0]=="'"?{v:t.slice(1)}:t=='TRUE'||t=='FALSE'?{v:t=='TRUE'}:/^-?\d+\.?\d*$/.test(t)?{v:+t}:{v:t};
const EV=n=>{
 if(!Array.isArray(n))return n;
 let o=n[0];
 if(o=='r')return V(n[1]);
 if(o=='?')E(NAM);
 if(o=='%')return N(EV(n[1]))/100;
 if(o=='&')return T(EV(n[1]))+T(EV(n[2]));
 if(o=='+'||o=='-'||o=='*'||o=='/'||o=='^'){
  let a=N(EV(n[1])),b=N(EV(n[2])),r;
  if(o=='+')r=a+b;else if(o=='-')r=a-b;else if(o=='*')r=a*b;
  else if(o=='/'){if(!b)E(DIV);r=a/b}
  else{r=a===0?b===0?E(NUM):b<0?E(DIV):0:Math.pow(a,b);if(!isFinite(r))E(NUM)}
  if(!isFinite(r))E(NUM);
  return r;
 }
 if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){
  let a=EV(n[1]),b=EV(n[2]);
  if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':b===null?0:false;
  if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;
  let d=Q(a,b);
  return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0;
 }
 return FN[o](n.slice(1));
};
const A=x=>String.fromCharCode(65+x);
const BD=t=>{let a=G(t[1]),b=G(t[0]=='r'?t[1]:t[2]);return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]};
const RC=a=>{if(!Array.isArray(a)||a[0]!='r'&&a[0]!='R')return null;if(a[0]=='r')return[a[1]];let[x0,y0,x1,y1]=BD(a),o=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)o.push(A(x)+y);return o};
const NU=a=>{let s=[];for(let x of a){let r=RC(x);if(r)for(let c of r){let v=V(c);if(typeof v=='number')s.push(v)}else s.push(N(EV(x)))}return s};
const AD=a=>{let s=NU(a),t=0;for(let v of s){t+=v;if(!isFinite(t))E(NUM)}return[t,s.length]};
const MM=(a,f)=>{let s=NU(a);return s.length?f(...s):0};
const LK=(v,cs,t)=>{let l=-1;for(let i=0;i<cs.length;i++){let c;try{c=V(cs[i])}catch(e){continue}if(c===null||J(c)!==J(v))continue;let d=Q(c,v);if(t*d>0)break;if(!t){if(!d)return i}else l=i}return l};
const LR=(a,r)=>{let t=T(EV(a[0])),n=a.length>1?K(EV(a[1])):1;if(n<0)E(VAL);return r?t.slice(0,n):t.slice(Math.max(0,t.length-n))};
const RF=t=>{if(!Array.isArray(t)||t[0]!='r'&&t[0]!='R')E(VAL)};
const FN={
 SUM:a=>AD(a)[0],
 AVERAGE:a=>{let[t,n]=AD(a);if(!n)E(DIV);return t/n},
 MIN:a=>MM(a,Math.min),
 MAX:a=>MM(a,Math.max),
 COUNT:a=>{let n=0;for(let x of a){let r=RC(x);if(r)for(let c of r){try{if(typeof V(c)=='number')n++}catch(e){}}else try{let v=EV(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){N(v);n++}}catch(e){}}return n},
 IF:a=>B(EV(a[0]))?EV(a[1]):a.length>2?EV(a[2]):false,
 VLOOKUP:a=>{let v=EV(a[0]);if(v==null)E(NA);let t=a[1];RF(t);let c=K(EV(a[2])),ap=a.length>3?B(EV(a[3])):true,[x0,y0,x1,y1]=BD(t);if(c<1)E(VAL);if(c>x1-x0+1)E(REF);let i=LK(v,RC(['R',A(x0)+y0,A(x0)+y1]),ap?1:0);if(i<0)E(NA);return V(A(x0+c-1)+(y0+i))},
 INDEX:a=>{let t=a[0];RF(t);let[x0,y0,x1,y1]=BD(t),w=x1-x0+1,h=y1-y0+1,v=K(EV(a[1])),r,c;if(a.length>2){r=v;c=K(EV(a[2]))}else{r=h==1&&w>1?1:v;c=h==1&&w>1?v:1}if(r<1||c<1)E(VAL);if(r>h||c>w)E(REF);return V(A(x0+c-1)+(y0+r-1))},
 MATCH:a=>{let v=EV(a[0]);if(v==null)E(NA);let t=a[1];RF(t);let ty=a.length>2?Math.sign(K(EV(a[2]))):1,[x0,y0,x1,y1]=BD(t);if(y1-y0>0&&x1-x0>0)E(NA);let i=LK(v,RC(t),ty);if(i<0)E(NA);return i+1},
 CONCAT:a=>{let s='';for(let x of a){let r=RC(x);if(r)for(let c of r)s+=T(V(c));else s+=T(EV(x))}return s},
 LEFT:a=>LR(a,1),
 RIGHT:a=>LR(a,0),
 LEN:a=>T(EV(a[0])).length,
 DATE:a=>{let s=(Date.UTC(K(EV(a[0])),K(EV(a[1]))-1,K(EV(a[2])))+2209161600000)/864e5;if(s<61||s>2958465)E(NUM);return s},
 YM:(a,f)=>{let s=K(EV(a[0]));if(s<61||s>2958465)E(NUM);return new Date(s*864e5-2209161600000)[f]()},
 YEAR:a=>FN.YM(a,'getUTCFullYear'),
 MONTH:a=>FN.YM(a,'getUTCMonth')+1,
 DAY:a=>FN.YM(a,'getUTCDate')
};
for(let id of f.readdirSync(I)){let L=f.readFileSync(I+'/'+id+'/workbook.txt','utf8').trimEnd().split('\n');C={};Y={};let o=[];for(let ln of L){let[r,t]=ln.split('\t');if((C[r]=PC(t)).a)o.push(r)}CYC(o);f.mkdirSync(O+'/'+id,{recursive:true});let u='';for(let r of o){let v;try{v=V(r)}catch(e){v=e&&e.e?e:{e:VAL}}u+=r+'\t'+(v===null?'0':typeof v=='object'?v.e:typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE')+'\n'}f.writeFileSync(O+'/'+id+'/values.txt',u)}
