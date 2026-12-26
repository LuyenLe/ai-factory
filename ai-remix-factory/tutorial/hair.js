// Vẽ hoạt hình hướng dẫn tóc. Mọi hình đều do mã này tạo ra, không dùng video hay ảnh của ai.
const W=1080,H=1920,TAU=Math.PI*2;
const cv=document.getElementById('c'),g=cv.getContext('2d');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const E=t=>{t=cl(t);return t*t*(3-2*t)},seg=(t,a,b)=>E((t-a)/(b-a));
const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t)),rgb=(c,k=1,a=1)=>`rgba(${c.map(v=>Math.round(cl(v*k,0,255))).join(',')},${a})`;
const HAIR=[96,58,40],C1=[196,122,62],C2=[104,60,42],C3=[168,72,88],ACC='#e8455f',CX=540;

function line(p,w,col){g.beginPath();g.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]);g.lineWidth=w;g.strokeStyle=col;g.stroke()}
function bez(a,b,c,d,n=22){const r=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;r.push([0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]))}return r}
// Chia lại đường theo độ dài đều nhau
function resample(p,step=11){const o=[p[0].slice()];let need=step;for(let i=1;i<p.length;i++){let a=p[i-1],b=p[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]),pos=0;
  while(d-pos>=need){pos+=need;o.push([lerp(a[0],b[0],pos/d),lerp(a[1],b[1],pos/d)]);need=step}need-=d-pos}
  if(o.length<2)o.push(p[p.length-1].slice());return o}
// Một tập lọn tóc chạy theo đường tâm. off: lệch ngang, z: lớp trên/dưới, hw: nửa bề rộng, tw: độ xoắn
function locks(center,list,step=11){const c=resample(center,step),n=c.length,ch=[];
  const N=c.map((_,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(n-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/d,(b[0]-a[0])/d]}).map(v=>[-v[0],-v[1]]);
  list.forEach((L,k)=>{const P=c.map((p,i)=>{const s=i*step,o=L.off?L.off(s):0;return[p[0]+N[i][0]*o,p[1]+N[i][1]*o]});
    for(let i=0;i<n-1;i++){const s=i*step;ch.push({L,P,i,s,k,key:(L.z?L.z(s):0)+s*.01*(L.order??1)})}});
  ch.sort((a,b)=>a.key-b.key);
  for(const{L,P,i,s,k}of ch){const nn=j=>{const a=P[Math.max(0,j-1)],b=P[Math.min(P.length-1,j+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[1]-a[1])/d,-(b[0]-a[0])/d]};
    const n0=nn(i),n1=nn(i+1),w0=L.hw(s),w1=L.hw(s+step),p=P[i],q=P[i+1],col=typeof L.col==='function'?L.col(s):L.col;if(w0<.6&&w1<.6)continue;
    const at=(o0,o1,ex=.12)=>{const a=[p[0]+n0[0]*w0*o0,p[1]+n0[1]*w0*o0],b=[q[0]+n1[0]*w1*o1,q[1]+n1[1]*w1*o1];return[[a[0]-(b[0]-a[0])*ex,a[1]-(b[1]-a[1])*ex],[b[0]+(b[0]-a[0])*ex,b[1]+(b[1]-a[1])*ex]]};
    // nền tối + viền
    const e=1+3.5/Math.max(4,w0);g.beginPath();const A=at(e,e,0),B=at(-e,-e,0);g.moveTo(...A[0]);g.lineTo(...A[1]);g.lineTo(...B[1]);g.lineTo(...B[0]);g.closePath();g.fillStyle=rgb(col,.33);g.fill();
    const M=Math.max(6,Math.round(w0/2.1)),lw=Math.max(1.6,2*w0/M*1.25);
    for(let j=0;j<M;j++){let o0,o1,r=rnd(j+k*50);
      if(L.tw){const a0=TAU*j/M+L.tw(s),a1=TAU*j/M+L.tw(s+step);if(Math.cos(a0)<-.12)continue;o0=Math.sin(a0)*.95;o1=Math.sin(a1)*.95}else o0=o1=(j+.5)/M*2-1;
      const sh=.5+.62*Math.sqrt(Math.max(0,1-o0*o0))+(r-.5)*.34+(L.gl?L.gl(s):0)+(L.tw&&j%5==0?-.28:0);line(at(o0,o1),lw,rgb(col,sh))}}}
const taper=(L,w,end=.35)=>s=>s>L?0:w*(s>L-90?lerp(1,end,E((s-L+90)/90)):1);

const BG=[['#fdeee6','#f6cfc4'],['#e9f3ee','#bfded2'],['#eeeafb','#cfc5ef']];
function bg(i){const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,BG[i][0]);G.addColorStop(1,BG[i][1]);g.fillStyle=G;g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.arc(CX,830,470,0,TAU);g.fill()}
const HX=196,HY=236,HCY=600;
function body(i){const top=['#5d7fa6','#c06c52','#3f8579'][i];g.fillStyle='#e9b795';g.beginPath();g.moveTo(462,760);g.bezierCurveTo(468,900,460,940,400,975);g.lineTo(400,1015);g.lineTo(680,1015);g.lineTo(680,975);g.bezierCurveTo(620,940,612,900,618,760);g.fill();
  g.fillStyle='rgba(150,80,50,.22)';g.beginPath();g.ellipse(CX,850,80,44,0,0,TAU);g.fill();
  g.fillStyle=top;g.beginPath();g.moveTo(425,955);g.bezierCurveTo(330,985,215,1010,190,1130);g.lineTo(165,1385);g.lineTo(915,1385);g.lineTo(890,1130);g.bezierCurveTo(865,1010,750,985,655,955);g.bezierCurveTo(600,1000,480,1000,425,955);g.fill();
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=5;g.beginPath();g.moveTo(425,962);g.bezierCurveTo(480,1008,600,1008,655,962);g.stroke();
  for(const s of[-1,1]){g.fillStyle='#e2aa86';g.beginPath();g.ellipse(CX+s*(HX+4),640,20,40,s*.15,0,TAU);g.fill()}}
// Tóc ôm đầu, chải về một hoặc hai điểm gom
function cap(Gs,part=0){g.save();g.fillStyle=rgb(HAIR,.5);g.beginPath();g.ellipse(CX,HCY,HX,HY,0,0,TAU);g.fill();g.beginPath();g.ellipse(CX,HCY,HX,HY,0,0,TAU);g.clip();
  const n=230;for(let i=0;i<n;i++){const a=TAU*i/n+.013,px=CX+Math.cos(a)*HX*1.02,py=HCY+Math.sin(a)*HY*1.02;
    const G=Gs.length>1?(px<CX?Gs[0]:Gs[1]):Gs[0],r=rnd(i),mx=lerp(px,G[0],.5),my=lerp(py,G[1],.5),ox=(mx-CX)*.35,oy=(my-HCY)*.12;
    const sx=Gs.length>1&&Math.abs(px-CX)<1?px:px;const p=bez([sx,py],[lerp(px,G[0],.3)+ox,lerp(py,G[1],.3)+oy],[lerp(px,G[0],.7)+ox*.6,lerp(py,G[1],.7)+oy*.5],G);
    for(let j=0;j<p.length-1;j++){const t=j/(p.length-1),hl=Math.exp(-Math.pow((t-.42)/.16,2))*.5;line([p[j],p[j+1]],lerp(9,3.5,t),rgb(HAIR,.68+r*.42+hl))}}
  if(Gs.length>1){for(let i=0;i<120;i++){const y=lerp(HCY-HY,HCY+HY,i/119),s=i%2?1:-1,G=s<0?Gs[0]:Gs[1],p=bez([CX+s*3,y],[CX+s*50,y-6],[lerp(CX,G[0],.7),lerp(y,G[1],.6)],G,12);for(let j=0;j<12;j++)line([p[j],p[j+1]],6,rgb(HAIR,.7+rnd(i+9)*.4+Math.exp(-Math.pow((j/12-.5)/.2,2))*.4))}
    g.strokeStyle='#e7b695';g.lineWidth=7*part;if(part>0){g.beginPath();g.moveTo(CX,HCY-HY);g.lineTo(CX,lerp(HCY-HY,HCY+HY,part));g.stroke()}}
  const V=g.createRadialGradient(CX-40,HCY-90,60,CX,HCY,250);V.addColorStop(0,'rgba(255,220,190,.10)');V.addColorStop(.6,'rgba(0,0,0,0)');V.addColorStop(1,'rgba(30,10,5,.45)');g.fillStyle=V;g.fillRect(CX-HX,HCY-HY,HX*2,HY*2);g.restore()}
// Tóc xoã gom dần về điểm buộc; q=0 xoã, q=1 đã gom
function gather(Gs,q,len=560){const n=210;const o=[];for(let i=0;i<n;i++)o.push(i);o.sort((a,b)=>rnd(a+3)-rnd(b+3));
  cap(Gs);
  for(const i of o){const u=(i+.5)/n*2-1,r=rnd(i),G=Gs.length>1?(u<0?Gs[0]:Gs[1]):Gs[0],v=Gs.length>1?(u<0?u*2+1:u*2-1):u;
    const top=[CX+u*30,HCY-HY+6+Math.abs(u)*8],loose=bez(top,[CX+u*245,HCY-HY+8],[CX+u*268,HCY-20],[CX+u*(225+r*18),1235+r*50],26);
    const a=bez([CX+u*40,HCY-HY+4],[CX+u*235,HCY-HY+20],[lerp(CX+u*200,G[0],.35),lerp(HCY+40,G[1],.5)],[G[0]+v*16,G[1]],14),b=bez([G[0]+v*16,G[1]],[G[0]+v*50,G[1]+80],[G[0]+v*46,G[1]+len*.6],[G[0]+v*(20+r*8),G[1]+len*(.93+r*.07)],12),tied=a.concat(b.slice(1));
    const p=loose.map((c,j)=>[lerp(c[0],tied[j][0],q),lerp(c[1],tied[j][1],q)]);
    for(let j=0;j<26;j++){const t=j/26;line([p[j],p[j+1]],lerp(8.5,5,q*t),rgb(HAIR,.62+r*.5+.42*Math.exp(-Math.pow((t-.24)/.07,2))-Math.abs(u)*.12))}}}
const tie=(x,y,w=44,col='#e8455f',h=20)=>{g.save();g.translate(x,y);g.fillStyle=col;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h/2);g.fill();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2.5;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*w/6-3,-h/2+4);g.lineTo(i*w/6+3,h/2-4);g.stroke()}g.restore()};
function arrow(p,q=1,a=1){if(q<=.03||a<=0)return;const m=Math.max(2,Math.ceil(p.length*q)),s=p.slice(0,m),e=s[s.length-1],b=s[Math.max(0,s.length-4)],an=Math.atan2(e[1]-b[1],e[0]-b[0]);g.save();g.globalAlpha=a;g.lineCap='round';g.lineJoin='round';
  for(const[w,c]of[[24,'#fff'],[13,ACC]]){line(s,w,c);g.beginPath();for(const d of[-2.5,2.5]){g.moveTo(e[0],e[1]);g.lineTo(e[0]+Math.cos(an+d)*36,e[1]+Math.sin(an+d)*36)}g.lineWidth=w;g.strokeStyle=c;g.stroke()}g.restore()}
function pin(x,y,an,q){if(q<=0)return;g.save();g.translate(x+Math.cos(an)*(1-q)*150,y+Math.sin(an)*(1-q)*150);g.rotate(an);g.globalAlpha=cl(q*3);g.lineCap='round';for(const[w,c]of[[13,'#fff'],[7,'#2b2b33']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-34,-6);g.lineTo(38,-6);g.arc(38,0,6,-Math.PI/2,Math.PI/2);g.lineTo(-34,6);g.stroke()}g.restore()}
function num(x,y,n,c,a=1){g.save();g.globalAlpha=a;g.fillStyle='#fff';g.beginPath();g.arc(x,y,31,0,TAU);g.fill();g.fillStyle=rgb(c);g.beginPath();g.arc(x,y,26,0,TAU);g.fill();g.fillStyle='#fff';g.font='800 32px Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,x,y+2);g.restore()}
const down=(x,y,L)=>[[x,y],[x,y+L]];
const pulse=t=>.5+.5*Math.sin(t*TAU*1.2);

// --- Tết ba lọn theo đường tâm bất kỳ. ph = pha đã tết (mỗi PI/3 là một lần vắt)
const OM=TAU/178;
function braid3(center,ph,{A=33,w=25,S=128,L=600,tint=1,end=1e9}={}){const p=ph/OM,cs=[C2,C1,C3];
  locks(center,cs.map((c,k)=>{const f=TAU*k/3;return{col:mix(HAIR,c,tint),off:s=>{const z=s>L-120?lerp(1,.5,(s-L+120)/120):1;if(s<=p)return A*z*Math.sin(OM*s+f)*Math.min(1,.35+s/60);const v=Math.sin(ph+f);return v*lerp(A*Math.min(1,.35+p/60),lerp(A,S,1),E((s-p)/170))*(s>L-200?lerp(1,.86,(s-L+200)/200):1)},z:s=>-Math.sin(2*(OM*Math.min(s,p)+f)),hw:s=>s>L?0:w*(s>L-120?lerp(1,.28,(s-L+120)/120):1)*(s<40?lerp(.6,1,s/40):1),gl:s=>s<=p?.16*-Math.sin(2*(OM*s+f)):0,order:0}}),9)}

function sBraid(st,t){const G=[CX,745],L=590,T=G[1];
  if(st==0){const q=seg(t,.08,.45);if(q<1){gather([G],q,L);return}cap([G]);const k=seg(t,.5,.8);braid3(down(CX,T,L),0,{L,S:lerp(24,128,k),A:lerp(14,33,k),w:lerp(20,25,k),tint:k});if(k>.9){const a=seg(t,.8,.9);[[1,'1',C3,-.87],[0,'2',C2,0],[2,'3',C1,.87]].forEach(([k,n,c,v])=>num(CX+v*128,T+430,n,c,a))}return}
  cap([G]);let ph=0;if(st==1)ph=seg(t,.3,.75)*Math.PI/3;if(st==2)ph=Math.PI/3*(1+seg(t,.3,.75));if(st==3)ph=lerp(2*Math.PI/3,OM*(L-70),cl((t-.05)/.68));
  braid3(down(CX,T,L),ph,{L});
  if(st==1)arrow(bez([CX+140,T+215],[CX+110,T+120],[CX+50,T+110],[CX-4,T+190]),seg(t,.08,.35),1-seg(t,.75,.85));
  if(st==2)arrow(bez([CX-140,T+235],[CX-110,T+140],[CX-50,T+130],[CX+4,T+210]),seg(t,.08,.35),1-seg(t,.75,.85));
  if(st==3&&t>.75)tie(CX,T+L-72,lerp(110,48,seg(t,.75,.85)))}

// --- Đuôi cá
function sFish(st,t){const G=[CX,745],L=590,T=G[1],d=21,nMax=22;cap([G]);let n=0,k=1;
  if(st==0){const q=seg(t,.08,.45);if(q<1){gather([G],q,L);return}k=seg(t,.5,.8)}
  if(st==1)n=seg(t,.35,.8);if(st==2)n=1+seg(t,.35,.8);if(st==3)n=lerp(2,nMax,cl((t-.04)/.7));
  const p=n*d,A=46,cs=[C1,C3];
  locks(down(CX,T,L),[-1,1].map((s,i)=>({col:mix(HAIR,cs[i],k),order:0,off:y=>y<p-16?s*18:s*lerp(20,lerp(22,95,k),E((y-p+16)/150))*(y>L-200?lerp(1,.75,(y-L+200)/200):1),hw:y=>y>L?0:lerp(24,y<p?26:44,cl((y-p+40)/160))*(y>L-120?lerp(1,.4,(y-L+120)/120):1)})),10);
  const piece=(i,f)=>{const s=i%2?-1:1,y=T+i*d-6,c=cs[s<0?0:1],a=[CX+s*A,y-8],e0=[CX+s*150,y+190],e1=[CX-s*(f<1?62:24),y+(f<1?120:52)],e=[lerp(e0[0],e1[0],f),lerp(e0[1],e1[1],f)];const pa=f<1?bez(a,[CX+s*(A+lerp(44,4,f)),y+30],[lerp(e[0],CX+s*20,.35),lerp(y+40,e[1],.5)],e):bez(a,[CX+s*(A+3),y+16],[CX+s*18,y+34],e,10);
    const len=f<1?200:80;locks(pa,[{col:c,hw:z=>lerp(6,12.5,cl(z/22))*(z>len-30?lerp(1,.6,cl((z-len+30)/30)):1),gl:z=>.18*Math.exp(-Math.pow((z-28)/18,2))}],7)};
  for(let i=0;i<Math.floor(n);i++)piece(i,1);const f=n-Math.floor(n);if(st<3&&st>0&&f>0)piece(Math.floor(n),f);
  if(st==1&&t<.35)piece(0,.02);if(st==2&&t<.35)piece(1,.02);
  if(st==1)arrow(bez([CX+165,T+150],[CX+130,T+60],[CX+20,T+70],[CX-70,T+140]),seg(t,.08,.4),1-seg(t,.8,.9));
  if(st==2)arrow(bez([CX-165,T+170],[CX-130,T+80],[CX-20,T+90],[CX+70,T+160]),seg(t,.08,.4),1-seg(t,.8,.9));
  if(st==3&&t>.76)tie(CX,T+nMax*d+26,lerp(110,50,seg(t,.76,.86)))}

// --- Bím thừng: xoắn từng lọn sang phải rồi quấn hai lọn sang trái
function sRope(st,t){const G=[CX,745],L=590,T=G[1];cap([G]);let k=1,tw=0,ph=0;
  if(st==0){const q=seg(t,.08,.45);if(q<1){gather([G],q,L);return}k=seg(t,.5,.8)}
  if(st==1)tw=seg(t,.15,.9);if(st>1)tw=1;const om=TAU/200;
  if(st==2)ph=lerp(0,om*(L*.5),cl((t-.15)/.75));if(st==3)ph=lerp(om*L*.5,om*(L-70),cl((t-.03)/.55));const p=ph/om,A=27;
  locks(down(CX,T,L),[0,1].map(i=>{const f=Math.PI*i+Math.PI/2;return{col:mix(HAIR,[C1,C3][i],k),order:0,off:s=>{const r=s>L-120?lerp(1,.6,(s-L+120)/120):1;return s<=p?-A*r*Math.sin(om*s+f):-Math.sin(ph+f)*lerp(A,lerp(24,105,k),E((s-p)/170))},z:s=>Math.cos(om*Math.min(s,p)+f),hw:s=>s>L?0:lerp(lerp(24,38,k),29,tw)*(s>L-120?lerp(1,.45,(s-L+120)/120):1),tw:tw>0?s=>s*.045*tw+tw*7:null}}),9);
  if(st==1)for(const s of[-1,1])arrow(bez([CX+s*105-62,T+330],[CX+s*105-50,T+390],[CX+s*105+50,T+390],[CX+s*105+66,T+318]),seg(t,.05,.3),1-seg(t,.88,1));
  if(st==2)arrow(bez([CX+120,T+lerp(260,430,cl(t))],[CX+70,T+lerp(330,500,t)],[CX-70,T+lerp(330,500,t)],[CX-125,T+lerp(250,420,t)]),seg(t,.03,.2),1-seg(t,.88,1));
  if(st==3&&t>.58)tie(CX,T+L-72,lerp(110,48,seg(t,.58,.7)))}

// --- Búi: đuôi tóc xoắn hoặc tết rồi quấn quanh gốc
function coil(B,q,L,dir=1,r0=15,k=8.6){const pts=[],turns=q*2.55*TAU;let len=0,a0=Math.PI/2,prev=null;for(let a=0;a<=turns+.001;a+=.09){const r=r0+k*a*.62,p=[B[0]+dir*Math.cos(a0-a)*r,B[1]+Math.sin(a0-a)*r*.92];if(prev)len+=Math.hypot(p[0]-prev[0],p[1]-prev[1]);pts.push(p);prev=p}
  const e=pts[pts.length-1],a=a0-turns,rem=Math.max(0,L-len),tx=dir*Math.sin(a),ty=-Math.cos(a)*1;if(rem>8){const c=[e[0]+tx*Math.min(150,rem*.4),e[1]+ty*Math.min(150,rem*.4)],f=[e[0]+tx*Math.min(170,rem*.5),e[1]+Math.max(rem*.72,ty*60)];if(q<.02)return down(B[0],B[1],L);pts.push(...bez(e,c,[f[0],lerp(c[1],f[1],.5)],f,24).slice(1))}return pts}
function shade(x,y,a,b){g.save();g.beginPath();g.ellipse(CX,HCY,HX,HY,0,0,TAU);g.clip();g.fillStyle='rgba(20,8,4,.35)';g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill();g.restore()}
const twl=(L,w,tw,col=HAIR)=>({col,hw:s=>s>L?0:w*(s<30?lerp(.7,1,s/30):1)*(s>L-110?lerp(1,.1,(s-L+110)/110):1),tw:tw>0?s=>s*.05*tw+tw*5:null,gl:()=>.08});
function sBun(st,t){const B=[CX,455],L=700;
  if(st==0){const q=seg(t,.08,.6);if(q<1)gather([B],q,L);else{cap([B]);locks(down(CX,B[1],L),[twl(L,42,0)],10)}if(t>.62)tie(CX,B[1]+8,lerp(130,72,seg(t,.62,.75)),undefined,24);return}
  cap([B]);const tw=st==1?seg(t,.12,.9):1,q=st==2?cl((t-.08)/.86):st==3?1:0,L2=q>0?lerp(L,880,q):L;
  if(q>0){shade(CX,B[1]+8,34+96*q,32+90*q)}
  locks(coil(B,q,L2),[twl(L2,lerp(42,31,tw),tw)],8);if(q<.3)tie(CX,B[1]+8,64,undefined,24);
  if(st==1)arrow(bez([CX-85,B[1]+390],[CX-60,B[1]+470],[CX+60,B[1]+470],[CX+92,B[1]+375]),seg(t,.05,.3),1-seg(t,.88,1));
  if(st==2)arrow(Array.from({length:26},(_,i)=>{const a=Math.PI*.35-i/25*Math.PI*1.45;return[B[0]+Math.cos(a)*178,B[1]+Math.sin(a)*160]}),seg(t,.03,.25),1-seg(t,.85,.97));
  if(st==3)[[-150,40,Math.PI*.95],[150,40,.05],[-80,-105,-Math.PI*.7],[82,-105,-Math.PI*.3]].forEach(([x,y,a],i)=>pin(B[0]+x*.76,B[1]+y*.8,a,seg(t,.08+i*.13,.28+i*.13)))}
function sBraidBun(st,t){const B=[CX,735],L=640;
  if(st==0){const q=seg(t,.08,.6);if(q<1)gather([B],q,L);else{cap([B]);locks(down(CX,B[1],L),[twl(L,42,0)],10)}if(t>.62)tie(CX,B[1]+8,lerp(130,72,seg(t,.62,.75)),undefined,24);return}
  cap([B]);const ph=st==1?OM*(L-60)*cl((t-.08)/.78):OM*(L-60),q=st==2?cl((t-.08)/.86):st==3?1:0;
  if(q>0){shade(CX,B[1]+10,36+94*q,34+88*q)}
  const L3=lerp(L,860,q),c=coil(B,q,L3,1,17,8.6);
  if(q<=0)braid3(c,ph,{L,S:110,A:30,w:23});else{locks(c,[C2,C1,C3].map((cc,k)=>{const f=TAU*k/3,A=lerp(30,21,q),w=lerp(23,17,q);return{col:cc,off:s=>A*Math.sin(OM*1.25*s+f)*(s>L3-110?lerp(1,.4,(s-L3+110)/110):1),z:s=>-Math.sin(2*(OM*1.25*s+f)),hw:s=>s>L3?0:w*(s>L3-110?lerp(1,.35,(s-L3+110)/110):1),gl:s=>-.14*Math.sin(2*(OM*1.25*s+f)),order:1}}),7)}
  if(q<.3)tie(CX,B[1]+4,64,undefined,24);if(st==1&&t>.87)tie(CX,B[1]+L-66,40);
  if(st==2)arrow(Array.from({length:26},(_,i)=>{const a=Math.PI*.35-i/25*Math.PI*1.45;return[B[0]+Math.cos(a)*225,B[1]+Math.sin(a)*210]}),seg(t,.03,.25),1-seg(t,.85,.97));
  if(st==3)[[-150,40,Math.PI*.95],[150,40,.05],[-85,-105,-Math.PI*.7],[85,-105,-Math.PI*.3]].forEach(([x,y,a],i)=>pin(B[0]+x*.8,B[1]+y*.85,a,seg(t,.08+i*.13,.28+i*.13)))}
function sSpace(st,t){const B=[[412,420],[668,420]],L=520;
  if(st==0){const q=seg(t,.45,.95);gather(B,q*0,L);g.strokeStyle='#e7b695';g.lineWidth=9;const k=seg(t,.1,.6);g.beginPath();g.moveTo(CX,HCY-HY+2);g.lineTo(CX,lerp(HCY-HY,HCY+HY-30,k));g.stroke();arrow([[CX+60,400],[CX+60,480],[CX+60,560],[CX+60,640],[CX+60,700],[CX+60,740]],k,1-seg(t,.85,1));return}
  if(st==1){const q=seg(t,.05,.6);if(q<1){gather(B,q,L);return}}cap(B,1);
  const tw=st==1?0:st==2?seg(t,.02,.35):1,q=st==2?cl((t-.36)/.6):st==3?1:0,L2=lerp(L,600,q);
  B.forEach((b,i)=>{const d=i?-1:1;if(q>0){shade(b[0],b[1]+8,28+66*q,26+62*q)}
    locks(coil(b,q,L2,d,12,6.7),[twl(L2,lerp(34,23,tw),tw)],7);if(q<.3)tie(b[0],b[1]+6,lerp(st==1?120:54,54,st==1?seg(t,.62,.75):1),undefined,22)});
  if(st==2)B.forEach((b,i)=>{const d=i?-1:1;arrow(Array.from({length:22},(_,j)=>{const a=Math.PI*.35-j/21*Math.PI*1.2;return[b[0]+d*Math.cos(a)*122,b[1]+Math.sin(a)*122]}),seg(t,.3,.5),1-seg(t,.86,.97))});
  if(st==3)B.forEach((b,i)=>{const s=i?1:-1;pin(b[0]+s*88,b[1]+16,i?.05:Math.PI*.95,seg(t,.1,.35));pin(b[0]+s*30,b[1]-82,-Math.PI/2+s*.3,seg(t,.3,.55))})}

// --- Cột
const tail=(L,w,col=HAIR)=>({col,hw:s=>s>L?0:(s<120?lerp(w*.55,w,E(s/120)):w)*(s>L-170?lerp(1,.07,Math.pow(cl((s-L+170)/170),1.4)):1),gl:s=>.35*Math.exp(-Math.pow((s-130)/45,2))});
function sTopsy(st,t){const G=[CX,690],T=[CX,815],L=520;
  if(st==0){const q=seg(t,.08,.6);if(q<1)gather([T],q,L);else{cap([T]);locks(down(...T,L),[tail(L,58)],10)}if(t>.62)tie(...T,lerp(140,66,seg(t,.62,.75)),undefined,24);return}
  cap([[CX,800]]);const o=st==1?seg(t,.15,.6):1,up=st==2?seg(t,.04,.42):st==3?1:0,thru=st==2?seg(t,.45,.95):st==3?1:0,tight=st==3?seg(t,.15,.6):0,H0=[CX,738],gap=lerp(46,14,tight)*o;
  if(thru>0)locks(down(CX,H0[1]+20,(L+60)*thru),[{...tail((L+60)*thru,60),hw:s=>{const Q=(L+60)*thru;return s>Q?0:60*(s>Q-Math.min(170,Q*.6)?lerp(1,.25,E((s-Q+Math.min(170,Q*.6))/Math.min(170,Q*.6))):1)}}],10);
  if(o>0){g.fillStyle='#1d0e09';g.beginPath();g.ellipse(H0[0],H0[1],gap,gap*1.25+6,0,0,TAU);g.fill()}
  const sides=()=>[-1,1].forEach(s=>locks(bez([CX+s*lerp(70,96,tight),640],[CX+s*(gap+lerp(40,62,tight)),700],[CX+s*(gap+34),760],[CX+s*12,T[1]-4]),[{col:HAIR,hw:z=>lerp(18,25,Math.sin(cl(z/190)*Math.PI)),tw:tight>0?z=>-s*z*.04*tight:null,gl:()=>.14}],7));
  if(o>0)sides();
  if(thru<1){const an=up*Math.PI*.97,Lv=(L*lerp(1,.62,up))*(1-thru),p=[];const n=26;if(up<=0)p.push(...down(...T,L));else for(let i=0;i<=n;i++){const s=i/n*Lv,b=Math.min(1,s/110),a=an*b;const x=T[0]+Math.sin(a)*s*.55*Math.sin(an)+0,y=T[1]+Math.cos(a)*s*(up<1?1:1);p.push([x,y])}
    const w=lerp(58,46,up);if(Lv>14)locks(p,[{...tail(Math.max(Lv,20),w),hw:s=>s>Lv?0:lerp(w*.6,w,cl(s/90))*(s>Lv*.7?lerp(1,.3,(s-Lv*.7)/(Lv*.3)):1)}],9)}
  tie(...T,lerp(66,58,tight),undefined,24);
  if(st==1){const q=seg(t,.1,.35),a=1-seg(t,.8,.95);arrow([[CX-20,738],[CX-50,738],[CX-80,738],[CX-105,738],[CX-125,738]],q,a);arrow([[CX+20,738],[CX+50,738],[CX+80,738],[CX+105,738],[CX+125,738]],q,a)}
  if(st==2)arrow(bez([CX+130,1010],[CX+230,800],[CX+190,560],[CX+45,700]),seg(t,.03,.3),1-seg(t,.85,1));
  if(st==3){const a=1-seg(t,.7,.85);for(const s of[-1,1])arrow([[CX+s*70,980],[CX+s*100,1000],[CX+s*130,1020],[CX+s*160,1040]],seg(t,.08,.3),a)}}
function sBubble(st,t){const G=[CX,520],L=800,tw=[150,300,450,600];
  if(st==0){const q=seg(t,.08,.6);if(q<1)gather([G],q,L);else{cap([G]);locks(down(...G,L),[tail(L,56)],10)}if(t>.62)tie(...G,lerp(140,66,seg(t,.62,.75)),undefined,24);return}
  cap([G]);const nT=st==1?cl((t-.1)/.25):4,tq=st==1?i=>i==0?seg(t,.15,.5):0:st==2?i=>i==0?1:seg(t,.02+(i-1)*.27,.2+(i-1)*.27):()=>1,pf=st==3?i=>seg(t,.05+i*.17,.25+i*.17):()=>0;
  const w=s=>{if(s>L)return 0;let v=56*(s<110?lerp(.55,1,E(s/110)):1)*(s>L-120?lerp(1,.08,cl((s-L+120)/120)):1);tw.forEach((p,i)=>{const d=Math.abs(s-p);if(d<62)v=lerp(v,lerp(v,21,tq(i)),1-E(d/62))});const i=Math.floor(s/150);if(i<4){const u=(s-i*150)/150;v+=34*pf(i)*Math.pow(Math.sin(Math.PI*cl(u)),.8)}return v};
  locks(down(...G,L),[{col:HAIR,hw:w,gl:s=>{const u=(s%150)/150;return .3*Math.exp(-Math.pow((u-.4)/.16,2))}}],8);
  tie(...G,66,undefined,24);tw.forEach((p,i)=>{const q=tq(i);if(q>0)tie(CX,G[1]+p,lerp(130,50,q))});
  if(st==1){g.save();g.globalAlpha=seg(t,.5,.65);g.strokeStyle='#fff';g.lineWidth=16;g.beginPath();g.moveTo(CX+110,G[1]+12);g.lineTo(CX+110,G[1]+148);g.stroke();g.strokeStyle=ACC;g.lineWidth=8;g.stroke();g.fillStyle='#3a2620';g.font='800 40px Inter,sans-serif';g.textAlign='left';g.textBaseline='middle';g.lineWidth=10;g.strokeStyle='#fff';g.strokeText('6–7 cm',CX+136,G[1]+80);g.fillText('6–7 cm',CX+136,G[1]+80);g.restore()}
  if(st==3){const i=Math.min(3,Math.floor(cl((t-.03)/.7)*4)),y=G[1]+75+i*150,a=1-seg(t,.74,.82);for(const s of[-1,1])arrow([0,1,2,3,4].map(j=>[CX+s*(60+j*20),y]),1,a)}}
function sWrap(st,t){const G=[CX,640],L=690;
  if(st==0){const q=seg(t,.08,.6);if(q<1)gather([G],q,L);else{cap([G]);locks(down(...G,L),[tail(L,60)],10)}if(t>.62)tie(...G,lerp(140,72,seg(t,.62,.75)),undefined,26);return}
  cap([G]);const pull=st==1?seg(t,.15,.7):1,q=st==2?cl((t-.05)/.9):st==3?1:0,tot=2.5*TAU,ph=q*tot,Lr=lerp(430,40,q);
  const side=Math.cos(ph);// phía của lọn tự do
  const fx=x=>G[0]+x*44;
  const free=()=>{if(q>=1)return;const y=G[1]-12+q*30,x0=fx(side),dir=side,p=bez([x0,y],[x0+dir*70*pull,y+10],[x0+dir*lerp(20,lerp(135,120,q),pull),y+Lr*.45],[x0+dir*lerp(-10,lerp(120,130,q),pull),y+Lr],24);locks(p,[{col:mix(HAIR,C1,pull),hw:s=>s>Lr*1.25?0:15*(s>Lr*.75?lerp(1,.4,cl((s-Lr*.75)/(Lr*.4))):1),gl:()=>.1}],8)};
  const front=Math.sin(ph)>=0;if(!front&&q>0)free();
  locks(down(...G,L),[tail(L,60)],10);tie(...G,72,undefined,26);
  for(let k=0;k<3;k++){const a0=k*TAU,a1=a0+Math.PI;if(ph>a0){const e=Math.min(ph,a1),y=G[1]-13+k*12,p=[];for(let a=a0;a<=e+.001;a+=.12)p.push([fx(Math.cos(a)),y+Math.sin(a)*9]);if(p.length>1)locks(p,[{col:C1,hw:()=>9.5,gl:()=>.12}],6)}}
  if(front||q==0)free();
  if(st==1)arrow(bez([CX+40,1010],[CX+110,960],[CX+190,960],[CX+260,1010]),seg(t,.05,.3),1-seg(t,.8,.95));
  if(st==2)arrow(Array.from({length:24},(_,i)=>{const a=-.2+i/23*Math.PI*1.1;return[CX+Math.cos(a)*165,G[1]+20+Math.sin(a)*70]}),seg(t,.03,.25),1-seg(t,.85,.97));
  if(st==3){pin(CX+30,G[1]+34,Math.PI*.42,seg(t,.12,.5)*(1))}}

const V=[
 [['TẾT','Bím ba lọn',sBraid,['Chải mượt, chia tóc thành 3 lọn đều nhau','Vắt lọn phải (3) lên trên lọn giữa','Vắt lọn trái (1) lên trên lọn giữa','Lặp lại phải, trái đến đuôi rồi buộc chun']],
  ['BÚI','Búi củ tỏi',sBun,['Gom tóc lên cao, buộc đuôi ngựa thật chặt','Xoắn cả đuôi tóc theo một chiều','Quấn đuôi xoắn vòng quanh gốc chun','Giấu ngọn tóc vào trong, ghim 4 phía']],
  ['CỘT','Đuôi ngựa lộn',sTopsy,['Buộc đuôi ngựa thấp, nới chun xuống một chút','Tách một khe ngay phía trên dây chun','Lật đuôi tóc lên, luồn qua khe xuống dưới','Chia đuôi làm hai, kéo nhẹ sang hai bên cho chặt']]],
 [['TẾT','Bím đuôi cá',sFish,['Chải mượt, chia tóc thành 2 phần bằng nhau','Tách lọn mảnh mép ngoài bên phải, vắt sang trái','Tách lọn mảnh mép ngoài bên trái, vắt sang phải','Lặp lại đều tay đến gần đuôi rồi buộc chun']],
  ['BÚI','Búi bím tóc',sBraidBun,['Buộc đuôi ngựa thấp sát gáy','Tết đuôi tóc thành bím ba, buộc ngọn','Quấn bím vòng quanh gốc chun','Giấu ngọn xuống dưới búi, ghim 4 phía']],
  ['CỘT','Đuôi ngựa bong bóng',sBubble,['Buộc đuôi ngựa cao vừa phải','Cách gốc 6–7 cm, buộc thêm một chun','Buộc tiếp các chun cách đều nhau đến đuôi','Kéo nhẹ hai bên từng đoạn cho phồng tròn']]],
 [['TẾT','Bím thừng hai lọn',sRope,['Chải mượt, chia tóc thành 2 lọn đều nhau','Xoắn riêng từng lọn, cả hai cùng một chiều','Quấn hai lọn vào nhau theo chiều ngược lại','Quấn đến gần đuôi rồi buộc chun']],
  ['BÚI','Búi đôi hai bên',sSpace,['Rẽ ngôi thẳng từ trán xuống gáy','Buộc hai đuôi ngựa cao, cân hai bên','Xoắn từng đuôi rồi quấn quanh gốc chun','Giấu ngọn tóc, ghim chắc từng búi']],
  ['CỘT','Đuôi ngựa giấu chun',sWrap,['Buộc đuôi ngựa ngang tai','Tách một lọn nhỏ ở mép đuôi tóc','Quấn lọn đó quanh dây chun 2–3 vòng','Ghim ngọn tóc vào mặt dưới chỗ buộc']]]];
const INTRO=1.5,STEP=4.0,DONE=1.3,SD=INTRO+4*STEP+DONE;window.total=SD*3;
function wrap(s,max,font){g.font=font;const o=[];let l='';for(const w of s.split(' ')){if(l&&g.measureText(l+' '+w).width>max){o.push(l);l=w}else l=l?l+' '+w:w}o.push(l);return o}
function draw(v,T){const i=Math.min(2,Math.floor(T/SD)),t=T-i*SD,[kind,name,fn,steps]=V[v][i];g.globalAlpha=1;g.lineCap='butt';g.lineJoin='round';bg(i);body(i);
  const intro=t<INTRO,done=t>=INTRO+4*STEP,st=intro||done?3:Math.min(3,Math.floor((t-INTRO)/STEP)),lt=intro||done?1:(t-INTRO-st*STEP)/STEP;fn(st,lt);g.globalAlpha=1;
  g.textBaseline='middle';g.textAlign='center';
  g.fillStyle=ACC;g.beginPath();g.roundRect(CX-150,112,300,58,29);g.fill();g.fillStyle='#fff';g.font='800 32px Inter,sans-serif';g.fillText(`${kind}  ·  KIỂU ${i+1}/3`,CX,142);
  g.fillStyle='#3a2620';g.font='900 78px Inter,sans-serif';g.fillText(name,CX,232);
  g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.roundRect(60,1405,960,258,40);g.fill();
  if(intro||done){g.fillStyle='#3a2620';g.font='800 58px Inter,sans-serif';g.fillText(intro?'Làm được trong 4 bước':'Xong! Lưu lại để làm theo',CX,1534)}
  else{g.fillStyle=ACC;g.font='900 40px Inter,sans-serif';g.textAlign='left';g.fillText(`BƯỚC ${st+1}/4`,110,1458);
    for(let k=0;k<4;k++){g.fillStyle='#f0dcd6';g.beginPath();g.roundRect(560+k*106,1452,94,12,6);g.fill();const f=k<st?1:k==st?lt:0;if(f>0){g.fillStyle=ACC;g.beginPath();g.roundRect(560+k*106,1452,Math.max(12,94*f),12,6);g.fill()}}
    g.fillStyle='#3a2620';const F='700 50px Inter,sans-serif',n0=wrap(steps[st],850,F).length;let mw=850;while(mw>300&&wrap(steps[st],mw-20,F).length==n0)mw-=20;const ls=wrap(steps[st],mw,F);g.font=F;ls.forEach((l,k)=>g.fillText(l,110,1562+(k-(ls.length-1)/2)*66))}
  const f=Math.max(0,1-t/.25);if(f>0&&T>.3){g.fillStyle=`rgba(255,255,255,${f})`;g.fillRect(0,0,W,H)}}
window.shot=(v,T,q=.93)=>{draw(v,T);return cv.toDataURL('image/jpeg',q).slice(23)};
window.names=V.map(v=>v.map(s=>s[1]));window.SD=SD;window.stepT=(i,s,f)=>i*SD+INTRO+(s+f)*STEP;
