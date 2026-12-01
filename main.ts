import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const K=v=>v?.e,T=v=>typeof v,EP=Date.UTC(1899,11,30);
const[VD,VV,VR,VN,VA,VU,VC]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const CP=['=','<>','<','>','<=','>='];
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){
 let t=[],m,i=0;
 while(m=R.exec(s))t.push(m);
 const op=v=>t[i]?.[5]==v;
 const L=[CP,'&','+-','*/','^'];
 const P=k=>{const g=()=>k>3?un():P(k+1);let a=g();while(t[i]?.[5]&&L[k].includes(t[i][5]))a=[t[i++][5],a,g()];return a};
 const pr=()=>{
  const x=t[i++];
  if(x[1]!==undefined)return+x[1];
  if(x[2]!==undefined)return x[2].slice(1,-1).replaceAll('""','"');
  if(x[3]!==undefined){const[a,b]=x[3].replaceAll('$','').split(':'),A=at(a);if(!b)return[1,A[0],A[1]];const B=at(b);return[2,Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]}
  if(x[4]!==undefined){
   const w=x[4].toUpperCase();
   if(op('(')){i++;const a=[];while(!op(')')){a.push(P(0));if(op(','))i++;else break}i++;return[4,w,a]}
   return w=='TRUE'?true:w=='FALSE'?false:[3,w];
  }
  const e=P(0);i++;return e;
 };
 const un=()=>{let a=op('-')||op('+')?[6,t[i++][5],un()]:pr();while(op('%')){i++;a=[7,a]}return a};
 return P(0);
}
for(const id of fs.readdirSync(I).sort()){
 const text=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
 const C=new Map(),ol=[];
 for(const l of text.split('\n')){
  const tb=l.indexOf('\t');if(tb<0)continue;
  const f=l.slice(0,tb),s=l.slice(tb+1),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r,f};
  if(s[0]=='='){x.a=ps(s.slice(1));ol.push(x)}
  else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  C.set(r*32+c,x);
 }
 const Fs=[...C.values()].filter(x=>x.a);
 for(const f of Fs){
  const st=new Set(),w=n=>{if(T(n)!='object')return;const k=n[0];
   if(k==1){const g=C.get(n[2]*32+n[1]);if(g&&g.a)st.add(g)}
   else if(k==2){for(const g of Fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])st.add(g)}
   else if(k==4)for(const a of n[2])w(a);
   else if(k>5)w(n[k==6?2:1]);
   else{w(n[1]);w(n[2])}};
  w(f.a);f.d=[...st];
 }
 for(const f of Fs){const s=new Set([f]),q=[...f.d];while(q.length){const g=q.pop();if(g==f){f.y=1;break}if(!s.has(g)){s.add(g);q.push(...g.d)}}}
 const gv=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.y)return VC;try{x.v??=ev(x.a)??0}catch(e){x.v=e}return x.v};
 const NT=/^ *([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?) *(%?) *$/;
 const TN=v=>{if(T(v)=='number')return v;if(v===null)return 0;if(K(v))throw v;if(T(v)=='boolean')return v?1:0;const m=NT.exec(v);if(!m)throw VV;return m[2]?+m[1]/100:+m[1]};
 const TT=v=>{if(T(v)=='string')return v;if(v==null)return'';if(K(v))throw v;if(T(v)=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)};
 const TB=v=>{if(T(v)=='boolean')return v;if(K(v))throw v;if(v==null)return false;if(T(v)=='number')return v!==0;const u=v.toUpperCase();if(u!='TRUE'&&u!='FALSE')throw VV;return u=='TRUE'};
 const fin=x=>isFinite(x)?x:VU;
 const rk=v=>({number:0,string:1}[T(v)]??2);
 const bl=v=>T(v)=='number'?0:T(v)=='string'?'':false;
 const oc=(a,b)=>{if(a===null)a=bl(b);if(b===null)b=bl(a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}return Math.sign(a-b)};
 const st=(a,b)=>a!==null&&b!==null&&!K(a)&&!K(b)&&rk(a)==rk(b);
 const rc=n=>T(n)=='object'&&n[0]<3?[n[1],n[2],n[0]==2?n[3]:n[1],n[0]==2?n[4]:n[2]]:null;
 const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
 const ns=a=>{const o=[];for(const n of a){const q=rc(n),vs=q?co(q):[TN(ev(n))];for(const v of vs){if(K(v))throw v;if(!q||T(v)=='number')o.push(v)}}return o};
 const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x,v))continue;const o=oc(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
 const W=a=>{const v=TN(ev(a));return K(v)?v:Math.trunc(v)};
 const sd=(a,l)=>{const t=TT(ev(a[0]));const n=W(a[1]??1);if(n<0)throw VV;return l?t.slice(0,n):n==0?'':t.slice(-n)};
 const pt=(a,k)=>{let n=TN(ev(a[0]));n|=0;if(n<61||n>2958465)throw VU;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
 const AG=(a,f)=>f(ns(a));
 const F={
  SUM:a=>AG(a,x=>fin(x.reduce((s,v)=>s+v,0))),
  AVERAGE:a=>AG(a,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):VD),
  MIN:a=>AG(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),
  MAX:a=>AG(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),
  COUNT:a=>a.reduce((n,x)=>{const q=rc(x);if(q)return n+co(q).filter(v=>T(v)=='number').length;let v;try{v=ev(x)}catch(e){return n}return n+(T(v)=='number'||T(v)=='boolean'||T(v)=='string'&&NT.test(v))},0),
  IF:a=>{const c=TB(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
  VLOOKUP:a=>{const v=ev(a[0]);if(K(v))throw v;if(v==null)throw VA;const q=rc(a[1]);if(!q)throw VV;const c=W(a[2]);const p=TB(ev(a[3]??true));if(c<1)throw VV;if(c>q[2]-q[0]+1)throw VR;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)throw VA;return gv(q[0]+c-1,q[1]+k)},
  INDEX:a=>{const q=rc(a[0]);if(!q)throw VV;let r=W(a[1]);let c=W(a[2]??1);if(a.length<3&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)throw VV;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw VR;return gv(q[0]+c-1,q[1]+r-1)},
  MATCH:a=>{const v=ev(a[0]);if(K(v))throw v;if(v==null)throw VA;const q=rc(a[1]);if(!q)throw VV;let t=W(a[2]??1);t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])throw VA;const k=lk(v,co(q),t);if(k<0)throw VA;return k+1},
  CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?co(q):[ev(n)])s+=TT(v)}return s},
  LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
  LEN:a=>TT(ev(a[0])).length,
  DATE:a=>{const[y,m,d]=a.map(W);if(y<1900||y>9999)throw VU;const mo=y*12+m-1,yy=mo/12|0,s=(Date.UTC(yy,mo-yy*12,1)-EP)/864e5+d-1;if(!(s>=61&&s<=2958465))throw VU;return s},
  YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)
 };
 function bn(o,a,b){
  if(o=='&')return TT(a)+TT(b);
  if(CP.includes(o)){if(K(a))throw a;if(K(b))throw b;const r=oc(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
  const x=TN(a),y=TN(b);
  if(o!='^'){const r={'+':x+y,'-':x-y,'*':x*y,'/':y==0?VD:x/y}[o];return K(r)?r:fin(r)}
  if(x==0&&y==0)throw VU;if(x==0&&y<0)throw VD;
  const p=x**y;if(p!=p)throw VU;return fin(p);
 }
 function ev(n){
  if(T(n)!='object')return n;
  const k=n[0];
  if(k==1){const v=gv(n[1],n[2]);if(K(v))throw v;return v}
  if(k==2)throw VV;
  if(k==3)throw VN;
  if(k==4){const f=F[n[1]];if(!f)throw VN;return f(n[2])}
  if(k==6){if(n[1]=='+')return ev(n[2]);const x=TN(ev(n[2]));return x==0?0:-x}
  if(k==7){const x=TN(ev(n[1]));return x/100}
  return bn(k,ev(n[1]),ev(n[2]));
 }
 const fm=v=>K(v)?v.e:T(v)=='boolean'?(v?'TRUE':'FALSE'):T(v)=='string'?'"'+v+'"':''+v;
 fs.mkdirSync(O+'/'+id,{recursive:true});
 fs.writeFileSync(O+'/'+id+'/values.txt',ol.map(x=>x.f+'\t'+fm(gv(x.c,x.r))+'\n').join(''));
}
