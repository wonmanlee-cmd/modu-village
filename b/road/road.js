// 칠판 특강 「그림 속 길은 왜 멀어 보일까」 그림. draw(시각)이 그 순간의 그림을 그린다.
// 두 배 멀면 절반 크기(닮은 삼각형). 최후의 만찬: 위키미디어 PD-Art
window.BOARD_ROAD=(()=>{

let c,x,SC=1,CAP=false;
const RED='#D5443A',BLU='#3E78B8',NAVY='#27408B',ORG='#D9782B',TEAL='#1F8A8A',BRICK='#B5452F',SOFT='#5B6FA8',INK='#3B3F4A',ROSE='#D9566B',GRY='#A9AEBB';
const cl=(v)=>Math.max(0,Math.min(1,v)),pr=(t,a,b)=>cl((t-a)/(b-a)),ez=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const svg=document.createElementNS('http://www.w3.org/2000/svg','path'),L={};
const len=d=>L[d]??(svg.setAttribute('d',d),L[d]=svg.getTotalLength());
function line(d,col,w,p,fill){if(p<=0)return;x.save();x.lineCap=x.lineJoin='round';const P=new Path2D(d);
 if(fill&&p>=1){x.fillStyle=fill;x.fill(P)}
 x.strokeStyle=col;x.lineWidth=w;if(p<1){const n=len(d);if(n*p<8){x.restore();return}x.setLineDash([n*p,n+50])}x.stroke(P);x.restore()}
function seq(ds,col,w,p){const T=ds.reduce((a,d)=>a+len(d),0);let s=0;for(const d of ds){const n=len(d);line(d,col,w,cl((p*T-s)/n));s+=n}}
// 글자를 한 자씩 왼쪽부터 드러냄
function write(s,cx,y,size,col,w,p,al='center'){if(p<=0)return;x.save();x.font=`${size}px Pen,PenL`;x.textBaseline='alphabetic';x.textAlign='left';
 const W=x.measureText(s).width,X=al=='center'?cx-W/2:cx,e=X-20+(W+60)*p,h=size;
 x.beginPath();x.moveTo(X-40,y-h*1.1);x.lineTo(e+h*.12,y-h*1.1);x.lineTo(e-h*.12,y+h*.45);x.lineTo(X-40,y+h*.45);x.clip();
 x.fillStyle=x.strokeStyle=col;x.lineWidth=w;x.lineJoin='round';x.fillText(s,X,y);if(w)x.strokeText(s,X,y);x.restore()}
function arrow(x1,y1,cx,cy,x2,y2,col,w,p){const a=Math.atan2(y2-cy,x2-cx),h=w*4.2,q=k=>`${x2-h*Math.cos(a+k)} ${y2-h*Math.sin(a+k)}`;
 line(`M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`,col,w,cl(p/.75));line(`M${q(.55)}L${x2} ${y2}L${q(-.55)}`,col,w,cl((p-.75)/.25))}
const G=(a,f)=>{if(a<=0)return;x.save();x.globalAlpha*=a;f();x.restore()};
const at=(X,Y,s,f)=>{x.save();x.translate(X,Y);x.scale(s,s);f();x.restore()};
const P=(t,a,d=.8)=>pr(t,a,a+d);
const circ=(X,Y,r)=>`M${X} ${Y-r}A${r} ${r} 0 1 1 ${X-.1} ${Y-r}`;
function dash(d,col,w,a=[4,18]){x.save();x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.setLineDash(a);x.stroke(new Path2D(d));x.restore()}

const tint=(d,col,a)=>{if(a<=0)return;x.save();x.globalAlpha*=a;x.fillStyle=col;x.fill(new Path2D(d));x.restore()};
const erase=(d)=>{x.save();x.fillStyle='#fff';x.fill(new Path2D(d));x.restore()};
const BODY='M0 -128C-24 -128 -34 -108 -33 -90C-32 -72 -22 -56 -12 -52L-13 -38C-40 -32 -66 -30 -72 -4L-92 92C-96 108 -78 112 -74 98L-52 16L-46 96L-52 236C-52 250 -24 250 -23 236L-4 110L4 110L23 236C24 250 52 250 52 236L46 96L52 16L74 98C78 112 96 108 92 92L72 -4C66 -30 40 -32 13 -38L12 -52C22 -56 32 -72 33 -90C34 -108 24 -128 0 -128Z';
// ── 그림 속 길 편. V=세로 배치, J(가로값, 세로값)
let V=false;const J=(a,b)=>V?b:a;
const YEL='#F5D76E',W0='#F4F1E8';
const box=(X,Y,w,h,r,fill,col,lw)=>{x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(col){x.strokeStyle=col;x.lineWidth=lw;x.stroke()}};
const mw=(s,size)=>{x.save();x.font=`${size}px Pen,PenL`;const w=x.measureText(s).width;x.restore();return w};
const pop=(p,X,Y,f)=>{if(p<=0)return;const s=.6+.4*ez(p);G(Math.min(1,p*2),()=>{x.save();x.translate(X,Y);x.scale(s,s);x.translate(-X,-Y);f();x.restore()})};
const dot=(X,Y,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};
const star=(X,Y,r,col='#fff',p=1,gl='190,215,255')=>{if(p<=0)return;G(Math.min(1,p*2),()=>{const g=x.createRadialGradient(X,Y,0,X,Y,r*2.2);g.addColorStop(0,`rgba(${gl},.5)`);g.addColorStop(1,`rgba(${gl},0)`);x.fillStyle=g;x.beginPath();x.arc(X,Y,r*2.2,0,7);x.fill();x.save();x.translate(X,Y);x.scale(ez(p),ez(p));x.fillStyle=col;x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,q=i%2?r*.3:r*1.25;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.closePath();x.fill();dot(0,0,r*.46,col);x.restore()})};
const tip=(x1,y1,x2,y2,w,p,col=LT)=>{if(p<=0)return;const a=Math.atan2(y2-y1,x2-x1),h=w*2.7,q=k=>`${x2-h*Math.cos(a+k)} ${y2-h*Math.sin(a+k)}`;G(p,()=>line(`M${q(.65)}L${x2} ${y2}L${q(-.65)}`,col,w,1))};
const span=(x1,x2,Y,col,w,p,h=22)=>{if(p<=0)return;const c=(x1+x2)/2;line(`M${c} ${Y}L${x1} ${Y}`,col,w,p);line(`M${c} ${Y}L${x2} ${Y}`,col,w,p);const q=cl(p*4-3);line(`M${x1} ${Y-h}L${x1} ${Y+h}`,col,w,q);line(`M${x2} ${Y-h}L${x2} ${Y+h}`,col,w,q)};
const limb=(d,w,fill,col=INK)=>{line(d,col,w,1);line(d,fill,w-9,1)};
// 옆에서 본 걷는 사람. 발바닥이 (X,Y)
const walker=(X,Y,s,u,go)=>at(X,Y,s,()=>{const a=go?Math.sin(u):.35,leg=(k,f)=>{const h=k*26,ky=-46,kx=h*.62+(k>0?7:9),fx=h*1.25-(k<0?6:0),fy=-7-(go?Math.max(0,f)*12:0);limb(`M0 -92L${kx} ${ky}L${fx} ${fy}`,25,'#7C8AA8');line(`M${fx-3} ${fy+2}L${fx+15} ${fy+2}`,INK,13,1)},arm=k=>limb(`M2 -150L${-k*17} -122L${-k*26+13} -98`,19,'#F0B77B');
 leg(-a,go?-Math.cos(u):0);arm(-a);line('M-16 -152C-18 -120 -17 -100 -15 -88L17 -88C19 -108 20 -130 17 -152C10 -164 -10 -164 -16 -152Z',INK,7,1,'#F0B77B');leg(a,go?Math.cos(u):0);arm(a);
 line('M-4 -164L-3 -174',INK,13,1);dot(4,-194,25,'#FBE6D2');x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.arc(4,-194,25,0,7);x.stroke();line('M23 -212C8 -232 -24 -226 -24 -194C-24 -184 -20 -178 -15 -176C-10 -188 -8 -198 2 -204C12 -206 20 -206 23 -212Z',INK,5,1,'#5A5148');dot(18,-194,3,INK);line('M17 -182Q21 -180 24 -183',INK,3.5,1)});
const strike=(cx,Y,s,size,col,p)=>{const w=mw(s,size)/2+18;line(`M${cx-w} ${Y-size*.28}L${cx+w} ${Y-size*.36}`,col,13,p)};
const IM=new Image();IM.src=window.IMSRC||'last.jpg';
const GRN='#4E8F57',WOOD='#8A6544';
// 미루나무. 밑동 (X,Y), 키 h
const tree=(X,Y,h,p=1,al=1)=>{if(p<=0||h<3)return;G(al*Math.min(1,p*2),()=>{const k=.4+.6*ez(p),H=h*k,w=Math.max(1.6,Math.min(8,h*.014));x.lineJoin=x.lineCap='round';x.fillStyle=WOOD;x.strokeStyle='#5E4530';x.lineWidth=w*.8;x.beginPath();x.rect(X-H*.022,Y-H*.24,H*.044,H*.24);x.fill();x.stroke();x.beginPath();x.moveTo(X,Y-H);x.bezierCurveTo(X+H*.1,Y-H*.86,X+H*.155,Y-H*.5,X+H*.1,Y-H*.24);x.bezierCurveTo(X+H*.06,Y-H*.14,X-H*.06,Y-H*.14,X-H*.1,Y-H*.24);x.bezierCurveTo(X-H*.155,Y-H*.5,X-H*.1,Y-H*.86,X,Y-H);x.fillStyle='#9CCB8C';x.fill();x.strokeStyle=GRN;x.lineWidth=w;x.stroke();if(h>90){line(`M${X} ${Y-H*.24}L${X} ${Y-H*.8}`,GRN,w*.7,1);for(const[b,q]of[[.32,1],[.42,-1],[.52,1],[.62,-1],[.7,1]])line(`M${X} ${Y-H*b}L${X+q*H*.055} ${Y-H*(b+.09)}`,GRN,w*.65,1)}})};
// 눈에 보이는 길: 거리 z에 있는 것은 1/z 크기. 땅 y = H + D/z
const geo=()=>({C:J(960,540),H:J(420,440),D:J(560,590),rw:J(430,330),tx:J(960,640),th:J(1000,940),Z:[2,2.8,3.8,5.1,6.9,9.4,13]});
const pj=(g,X,z)=>[g.C+X/z,g.H+g.D/z];
const panel=(f)=>{x.save();x.beginPath();x.roundRect(J(20,12),J(18,14),J(1880,1056),J(934,1012),30);x.clip();f();x.restore()};
const land=(g,o={})=>{const p=o.p??1;G(p,()=>{const a=x.createLinearGradient(0,0,0,g.H);a.addColorStop(0,'#CFE6F8');a.addColorStop(1,'#F4FAFE');x.fillStyle=a;x.fillRect(0,0,1920,g.H);x.fillStyle='#BFD8C2';x.beginPath();x.moveTo(-10,g.H);x.quadraticCurveTo(J(260,150),g.H-J(95,80),J(560,320),g.H-J(26,22));x.quadraticCurveTo(J(760,430),g.H-J(60,46),J(960,540),g.H-8);x.quadraticCurveTo(J(1240,700),g.H-J(74,56),J(1480,840),g.H-J(20,18));x.quadraticCurveTo(J(1700,960),g.H-J(90,76),1930,g.H);x.fill();x.fillStyle='#D3E8BF';x.fillRect(0,g.H,1920,900);
 for(const u of[2.6,4.4,7.5,13])for(const s of[-1,1]){const[a1,b1]=pj(g,s*g.rw*u,1);line(`M${g.C} ${g.H}L${a1} ${b1}`,'#C2DBAA',4,1)}
 x.fillStyle='#EBDAB4';x.beginPath();x.moveTo(g.C,g.H);x.lineTo(...pj(g,g.rw,.9));x.lineTo(...pj(g,-g.rw,.9));x.fill()})};
const edges=(g,p,col='#A98B5A',w=8,up=false)=>{for(const s of[-1,1]){const[a,b]=pj(g,s*g.rw,.9);line(up?`M${a} ${b}L${g.C} ${g.H}`:`M${g.C} ${g.H}L${a} ${b}`,col,w,p)}};
const trees=(g,t,a=-9,al=1)=>{[...g.Z].reverse().forEach((z,i)=>{for(const s of[-1,1]){const[X,Y]=pj(g,s*g.tx,z);tree(X,Y,g.th/z,P(t,a+(g.Z.length-1-i)*.38,.5),al)}})};
const vp=(g,t,r,col=RED)=>{const q=(t*.8)%1;G(1-q,()=>{x.strokeStyle=col;x.lineWidth=5;x.beginPath();x.arc(g.C,g.H,r*(1+q*1.4),0,7);x.stroke()});dot(g.C,g.H,r,col);x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.arc(g.C,g.H,r,0,7);x.stroke()};
const halo=(s,X,Y,size,col,w,p)=>{if(p<=0)return;write(s,X,Y,size,'#fff',size*.13,p);write(s,X,Y,size,col,w,p)};
const pencil=(X,Y,s,a)=>G(a,()=>at(X,Y,s,()=>{x.rotate(-.75);line('M0 0L26 -13L26 13Z',INK,5,1,'#F3DDB8');line('M26 -13L170 -13L170 13L26 13Z',INK,5,1,'#F2B632');line('M170 -13L196 -13L196 13L170 13Z',INK,5,1,'#E79A8F');x.fillStyle=INK;x.beginPath();x.moveTo(0,0);x.lineTo(10,-5);x.lineTo(10,5);x.fill()}));
// 피렌체 세례당: 여덟 면 가운데 앞에서 보이는 세 면. 옆면 가로선은 눈높이의 한 점 쪽으로 기움
const bapt=(X,Y,s,p)=>at(X,Y,s,()=>{const a=150,o=a*1.207,e=-34,k=.8,yy=(v,m)=>m?e+(v-e)*k:v,F='#FBF8F0';const face=(m)=>{const x0=m?a/2*m:-a/2,x1=m?o*m:a/2,L=(u,v)=>[x0+(x1-x0)*u,m?yy(v,0)+(yy(v,1)-yy(v,0))*u:v],pl=(q)=>'M'+q.map(b=>L(...b).map(n=>n.toFixed(1)).join(' ')).join('L');
  line(pl([[0,0],[0,-250],[1,-250],[1,0]])+'Z',INK,5,cl(p*1.6),m?'#EFEBDD':F);const q=cl(p*2-.7);if(q<=0)return;for(const v of[-112,-206])line(pl([[0,v],[1,v]]),GRN,6,q);
  for(let i=0;i<3;i++){const u=(i+.5)/3,d=.115;line(pl([[u-d,-122],[u-d,-172]]),GRN,4,q);line(pl([[u+d,-122],[u+d,-172]]),GRN,4,q);const A=L(u-d,-172),M=L(u,-203),B=L(u+d,-172);line(`M${A.join(' ')}Q${M.join(' ')} ${B.join(' ')}`,GRN,4,q);line(pl([[u-d,-214],[u-d,-242],[u+d,-242],[u+d,-214]])+'Z',GRN,3.5,q)}
  if(!m){line('M-24 0L-24 -78L24 -78L24 0',INK,5,q,'#B98A4E');line('M0 0L0 -78',INK,4,q);line('M-34 -78L34 -78L34 -90L-34 -90Z',INK,4,q,F)}else line(pl([[.32,-14],[.32,-84],[.68,-84],[.68,-14]])+'Z',GRN,4,q)};
 face(-1);face(1);face(0);const r=cl(p*2-.8),T=-352;line(`M${-o} ${yy(-250,1)}L-12 ${T}L12 ${T}L${o} ${yy(-250,1)}L${a/2} -250L${-a/2} -250Z`,INK,5,r,'#E9E4D6');line(`M${-a/2} -250L-5 ${T}M${a/2} -250L5 ${T}`,INK,4,r);line(`M-13 ${T}L-13 ${T-34}L13 ${T-34}L13 ${T}ZM-17 ${T-34}L0 ${T-60}L17 ${T-34}`,INK,4,r,F)});
const S0={
1(t,k){const a=k('그림속');const ch=(C,H,D,w,bot)=>{x.save();x.beginPath();x.rect(J(190,56),0,J(1540,968),bot);x.clip();const q=P(t,2.2,1.4),e=(bot-H)/D;line(`M${C} ${H}L${C-J(620,430)} ${H}M${C} ${H}L${C+J(620,430)} ${H}`,W0,6,q);for(const s of[-1,1])line(`M${C+s*w*e} ${bot}L${C} ${H}`,YEL,9,P(t,a+.3,1.5));
  [1.35,1.9,2.7,3.9,6].forEach((z,i)=>{for(const s of[-1,1]){const X=C+s*w*2.1/z,Y=H+D/z,h=J(330,300)/z,pp=P(t,a+1.3+i*.25,.4);line(`M${X} ${Y}L${X} ${Y-h*.3}M${X-h*.13} ${Y-h*.3}Q${X-h*.13} ${Y-h*.8} ${X} ${Y-h}Q${X+h*.13} ${Y-h*.8} ${X+h*.13} ${Y-h*.3}Z`,'#CFE6B8',Math.max(3,7/z+1.5),pp)}});x.restore()};
 if(!V){x.fillStyle='#7A4A26';x.fillRect(150,70,1620,860);x.fillStyle='#8C5830';x.fillRect(158,78,1604,844);x.fillStyle='#2F5D4A';x.fillRect(190,110,1540,780);ch(960,690,230,210,888);x.fillStyle=W0;x.fillRect(1300,886,120,14);x.fillStyle='#F2C94C';x.fillRect(1440,886,70,14);
  write('모두 대학교 칠판 특강',960,255,104,YEL,2.2,P(t,-.2,1.6));line('M650 289C820 281 1100 283 1274 287',YEL,5,P(t,1.4,.4));write('그림 속 길은 왜 멀어 보일까?',960,480,160,'#fff',4,P(t,a-.2,2.2))}
 else{x.fillStyle='#7A4A26';x.fillRect(20,30,1040,960);x.fillStyle='#8C5830';x.fillRect(28,38,1024,944);x.fillStyle='#2F5D4A';x.fillRect(56,66,968,888);ch(540,750,240,200,952);x.fillStyle=W0;x.fillRect(660,950,130,16);x.fillStyle='#F2C94C';x.fillRect(810,950,76,16);
  write('모두 대학교 칠판 특강',540,195,104,YEL,2.2,P(t,-.2,1.6));line('M224 229C400 221 680 223 860 227',YEL,5,P(t,1.4,.4));write('그림 속 길은',540,390,166,'#fff',4,P(t,a-.2,1.1));write('왜 멀어 보일까?',540,565,166,'#fff',4,P(t,a+.8,1.1))}},
2(t,k){const w=k('길의폭은'),tr=k('길가에선'),b=k('그런데'),n=k('길은좁'),sm=k('나무는작'),g=geo(),m=P(t,w-.6,.5)*(1-P(t,b-.4,.5));
 panel(()=>{land(g);edges(g,1);trees(g,t);if(t>b){for(const[z,q]of[[1.25,0],[2.1,.45],[4,.9]]){const[a,y]=pj(g,-g.rw,z),[c]=pj(g,g.rw,z),p=P(t,n-.1+q,.45);if(p>0){const M=(a+c)/2,h=Math.max(8,26/z);line(`M${M} ${y}L${a} ${y}M${M} ${y}L${c} ${y}`,BRICK,Math.max(6,13/Math.sqrt(z)),p>.99?1:p*.5);if(p>.9)line(`M${a} ${y-h}L${a} ${y+h}M${c} ${y-h}L${c} ${y+h}`,BRICK,Math.max(5,11/Math.sqrt(z)),1)}}
   halo('길은 좁아지고',J(600,540),J(140,130),J(118,104),BRICK,2.8,P(t,n-.1,.8)*1);if(!V)halo('나무는 작아 보여요',1330,140,118,'#2F7A45',2.8,P(t,sm-.1,1));else halo('나무는 작아 보여요',540,240,104,'#2F7A45',2.6,P(t,sm-.1,1))}});
 if(m<=0)return;G(m,()=>{x.fillStyle='#fff';x.fillRect(0,0,1920,1080);const Y=J(330,330),R=J(76,70),x0=J(70,30),x1=J(1850,1050);write('위에서 내려다본 길',J(960,540),J(120,120),J(108,96),INK,2.6,P(t,w-.2,.9));
  x.fillStyle='#D3E8BF';x.beginPath();x.roundRect(x0,Y-J(160,150),x1-x0,J(320,300),22);x.fill();x.fillStyle='#EBDAB4';x.fillRect(x0,Y-R,x1-x0,R*2);line(`M${x0} ${Y-R}L${x1} ${Y-R}M${x0} ${Y+R}L${x1} ${Y+R}`,'#A98B5A',8,1);
  const n2=J(9,6);for(let i=0;i<n2;i++)for(const s of[-1,1]){const X=x0+(x1-x0)*(i+.5)/n2,yy=Y+s*J(118,110);dot(X,yy,J(32,30),'#9CCB8C');x.strokeStyle=GRN;x.lineWidth=5;x.beginPath();x.arc(X,yy,J(32,30),0,7);x.stroke();dot(X,yy,6,WOOD)}
  [0.115,.5,.885].forEach((u,i)=>{const X=x0+(x1-x0)*u,p=P(t,w+.5+i*.4,.4);if(p<=0)return;line(`M${X} ${Y}L${X} ${Y-R+12}M${X} ${Y}L${X} ${Y+R-12}`,BRICK,10,p);if(p>.95)line(`M${X-15} ${Y-R+26}L${X} ${Y-R+10}L${X+15} ${Y-R+26}M${X-15} ${Y+R-26}L${X} ${Y+R-10}L${X+15} ${Y+R-26}`,BRICK,9,1)});
  write('폭이 똑같아요',J(690,320),Y+J(26,24),J(84,74),BRICK,2.4,P(t,w+1.4,.7));
  const B=J(915,930),h=J(280,310),q=P(t,tr-.2,.6);line(`M${x0} ${B}L${x1} ${B}`,INK,9,q);const n3=J(8,5);for(let i=0;i<n3;i++)tree(x0+(x1-x0)*(i+.5)/n3,B,h,P(t,tr+.15+i*J(.14,.2),.4));
  const p2=P(t,k('키가')-.1,.8);if(p2>0){x.save();x.setLineDash([26,18]);x.strokeStyle='#2F7A45';x.lineWidth=7;x.beginPath();x.moveTo(x0,B-h-12);x.lineTo(x0+(x1-x0)*p2,B-h-12);x.stroke();x.restore()}halo('키가 똑같아요',J(960,540),B-h-J(32,30),J(84,84),'#2F7A45',2.4,P(t,k('키가')+.2,.8))})},
3(t,k){const a=k('나무의꼭대기'),l=k('눈까지'),n=k('나무가가까'),wi=k('넓게벌어지고'),f=k('멀면'),bg=k('넓게벌어질수록'),sm=k('좁을수록'),tw=k('같은나무'),h2=k('절반');
 const B=J(790,780),s=J(1.12,.94),px=J(170,86),ex=px+20*s,ey=B-194*s,d=J(560,400),X1=ex+d,X2=ex+2*d,H=J(500,430);
 line(`M${J(40,16)} ${B}L${J(1880,1064)} ${B}`,INK,10,ez(P(t,-.3,1)));
 const fan=(X,p,col,al)=>{if(p<=0)return;const e=ez(p),tx=X+(ex-X)*e,ty=B-H+(ey-B+H)*e,by=B-6+(ey-B+6)*e;if(p>=1)G(al,()=>{x.fillStyle=col;x.beginPath();x.moveTo(ex,ey);x.lineTo(X,B-H);x.lineTo(X,B-6);x.fill()});line(`M${X} ${B-H}L${tx} ${ty}M${X} ${B-6}L${tx} ${by}`,col,9,1)};
 tree(X2,B,H,P(t,f-.9,.6));tree(X1,B,H,P(t,a-1.4,.6));
 G(1-.6*P(t,f-.2,.5)*(1-P(t,bg-.2,.4))-.75*P(t,sm-.2,.4),()=>fan(X1,P(t,l-.3,1.6),ORG,.2));fan(X2,P(t,f-.2,1.2),BLU,.24);
 walker(px,B,s,0,false);
 if(t>a-.2&&t<n){for(const y of[B-H,B-6]){const p=P(t,a+(y>B-20?.9:.2),.3);G(p,()=>{dot(X1,y,16,ORG)})}}
 write('넓으면 크게 보여요',J(560,540),J(120,120),J(118,104),ORG,3,P(t,bg-.1,1.1));write('좁으면 작게 보여요',J(1400,540),J(120,240),J(118,104),BLU,3,P(t,sm-.1,1.1));
 const q=P(t,tw+.3,.7);span(ex,X1,B+J(56,56),ORG,8,q,18);write('가까이',(ex+X1)/2,B+J(140,130),J(84,72),ORG,2.2,q);
 const q2=P(t,tw+1.2,.8);span(ex,X2,B+J(56,56)+J(0,0),BLU,8,q2,18);G(q2,()=>{x.fillStyle='#fff';x.fillRect(ex-20,B+66,d+40,J(100,90))});write('두 배 멀리',ex+d,B+J(142,134),J(92,80),BLU,2.4,q2);
 // 먼 나무로 가는 두 선은 가까운 나무 자리에서 꼭 절반 높이
 const y1=ey+(B-H-ey)/2,y2=ey+(B-6-ey)/2,z=P(t,h2-.2,.6);if(z>0){const M=(y1+y2)/2;line(`M${X1} ${M}L${X1} ${y1}M${X1} ${M}L${X1} ${y2}`,RED,20,z);G(cl(z*2-1),()=>{line(`M${X1-26} ${y1}L${X1+26} ${y1}M${X1-26} ${y2}L${X1+26} ${y2}`,RED,11,1);halo('절반',X1+J(170,128),M+J(40,34),J(130,108),RED,4,1)})}},
4(t,k){const f=k('멀어질수록'),m=k('마침내'),v=k('이점을'),n=k('소실점'),d=k('길이멀어'),e=k('사라지'),g=geo();
 panel(()=>{land(g);edges(g,1);[1.12,1.4,1.8,2.45,3.5,5.4,9].forEach((z,i)=>{const[a,y]=pj(g,-g.rw,z),[c]=pj(g,g.rw,z),p=P(t,f-.1+i*.36,.35),M=(a+c)/2;if(p>0)G(1-.82*P(t,v-.4,.5),()=>line(`M${a+(M-a)*(1-p)} ${y}L${c-(c-M)*(1-p)} ${y}`,BRICK,Math.max(4,14/Math.sqrt(z)),1))});
  edges(g,P(t,m-.2,1.3),RED,11,true);if(t>m+1)vp(g,t,J(17,15));
  const p=P(t,v-.1,.6);if(p>0){const r=J(58,52);line(circ(g.C,g.H,r),RED,10,p)}
  halo('소실점',g.C,J(225,230),J(220,190),RED,7,P(t,n-.15,.8));line(`M${g.C} ${J(262,266)}L${g.C} ${g.H-J(72,66)}`,RED,9,P(t,n+.4,.4));
  const D=P(t,d-.1,1.4);if(D>0)halo('길이 사라지는 것처럼',J(395,540),J(690,790),J(92,88),INK,2.6,D*0+P(t,d-.1,1.2));if(D>0)halo('보이는 점',J(1470,540),J(690,895),J(92,88),INK,2.6,P(t,e+.6,.6))})},
5(t,k){const a=k('점하나'),b=k('두줄'),r=k('길이되고'),n=k('나무도'),c=k('그러면'),o=k('이렇게'),w=k('원근법'),g0=geo(),X0=J(110,20),Y0=J(26,20),W=J(1700,1040),Hh=J(918,1000);
 G(P(t,-.3,.5),()=>{x.save();x.shadowColor='rgba(40,50,70,.28)';x.shadowBlur=26;x.shadowOffsetY=10;x.fillStyle='#FFFDF6';x.fillRect(X0,Y0,W,Hh);x.restore();x.strokeStyle='#DAD3C2';x.lineWidth=4;x.strokeRect(X0,Y0,W,Hh)});
 x.save();x.beginPath();x.rect(X0+4,Y0+4,W-8,Hh-8);x.clip();const g={...g0,Z:[2,2.8,3.8,5.1,6.9,9.4]};land(g,{p:P(t,c-.1,1.6)});
 const q=P(t,b-.9,1.7);edges(g,q,t>c?mixc('#D5443A','#A98B5A',P(t,c,1)):RED,10);
 // 나무 꼭대기와 밑동을 잇는 안내선
 G(1-P(t,c+.2,.8),()=>{const p=P(t,n-.1,1);if(p>0)for(const s of[-1,1])for(const top of[0,1]){const z=1.75,[A,B]=pj(g,s*g.tx,z),yy=B-(top?g.th/z:0);x.save();x.setLineDash([20,16]);x.strokeStyle='#8FA3CF';x.lineWidth=6;x.beginPath();x.moveTo(g.C,g.H);x.lineTo(g.C+(A-g.C)*p,g.H+(yy-g.H)*p);x.stroke();x.restore()}});
 [...g.Z].reverse().forEach((z,i)=>{for(const s of[-1,1]){const[X,Y]=pj(g,s*g.tx,z);tree(X,Y,g.th/z,P(t,n+.8+(g.Z.length-1-i)*.42,.45))}});
 if(t>a-.1&&t<c+.5)G(1-P(t,c-.2,.5),()=>{const p=P(t,a,.25);dot(g.C,g.H,J(19,17)*p,RED)});
 {const p1=P(t,a-.7,.7),e=ez(p1);if(t<b-.9)pencil(g.C+(1-e)*J(420,260),g.H-(1-e)*J(160,120),J(1.25,1.05),Math.min(1,p1*3));else if(t<n-.1){const[A,B]=pj(g,g.rw,.9);pencil(g.C+(A-g.C)*q,g.H+(B-g.H)*q,J(1.25,1.05),1-P(t,r+.6,.4))}}
 halo('점 하나',g.C-J(250,220),g.H-J(40,44),J(110,92),RED,2.8,P(t,a+.1,.5)*(1-P(t,n-.4,.3)));
 halo('원근법',g.C,J(220,215),J(200,172),NAVY,6,P(t,w-.1,.8));x.restore()},
6(t,k){const b=k('브루넬'),bd=k('건물을'),le=k('레오나르도'),ln=k('벽과천장'),hd=k('바로가운데'),ey=k('그래서우리'),f=P(t,le-.6,.6);
 G(1-f,()=>{const X=J(600,540),Y=J(860,960),s=J(1.72,1.42);G(P(t,.2,.5),()=>{x.save();x.shadowColor='rgba(40,50,70,.25)';x.shadowBlur=22;x.shadowOffsetY=10;box(X,Y-J(385,300),J(860,740),J(830,660),14,'#B98A4E');x.restore();box(X,Y-J(385,300),J(800,684),J(770,604),6,'#E6F1FA');x.fillStyle='#E9E1CF';x.fillRect(X-J(400,342),Y-J(74,52),J(800,684),J(74,54))});
  bapt(X,Y-J(42,28),s*J(1,.93),P(t,bd-2.2,2.4));
  if(!V){write('약 600년 전',1460,230,140,BRICK,3.8,P(t,0,.8));write('이탈리아 피렌체',1460,390,100,INK,2.6,P(t,1.3,.8));write('브루넬레스키',1460,590,140,NAVY,3.8,P(t,b-.1,.8));write('건축가',1460,730,100,NAVY,2.4,P(t,b+.5,.5))}
  else{write('약 600년 전',270,120,100,BRICK,3,P(t,0,.8));write('이탈리아 피렌체',790,120,82,INK,2,P(t,1.3,.8));write('건축가 브루넬레스키',540,255,112,NAVY,3,P(t,b-.4,1.1))}});
 if(f<=0)return;G(f,()=>{const w=J(1640,1056),h=w*833/1600,X0=J(960,540)-w/2,Y0=J(22,166),q=w/1920;x.fillStyle='#ddd';x.fillRect(X0,Y0,w,h);if(IM.complete&&IM.naturalWidth)x.drawImage(IM,X0,Y0,w,h);const VX=X0+950*q,VY=Y0+462*q;
  G(.55*P(t,ey-.1,1),()=>{const g=x.createRadialGradient(VX,VY,h*.2,VX,VY,h*.75);g.addColorStop(0,'rgba(15,15,25,0)');g.addColorStop(1,'rgba(15,15,25,1)');x.fillStyle=g;x.fillRect(X0,Y0,w,h)});
  x.save();x.beginPath();x.rect(X0,Y0,w,h);x.clip();[[12,8],[1888,5],[440,0],[1437,0],[634,0],[1262,0],[780,0],[1097,0]].forEach(([a,b2],i)=>{const p=P(t,ln-.1+i*.4,1);line(`M${X0+a*q} ${Y0+b2*q}L${VX} ${VY}`,'rgba(30,25,10,.55)',J(13,9),p);line(`M${X0+a*q} ${Y0+b2*q}L${VX} ${VY}`,'#FFE14D',J(8,6),p)});x.restore();
  if(t>hd-.2){const p=P(t,hd-.1,.6);line(circ(VX+6*q,VY+8*q,J(92,66)),'#fff',J(15,11),p);line(circ(VX+6*q,VY+8*q,J(92,66)),RED,J(9,7),p);dot(VX,VY,J(13,10),RED)}
  write('레오나르도 다빈치, 최후의 만찬',J(960,540),J(936,118),J(60,86),INK,J(1.4,2),P(t,le,1.2));if(V)write('선이 모두 한 점에서 만나요',540,850,98,BRICK,2.6,P(t,ln+2.6,1.1));
  // 사진 출처는 화면 맨 아래 오른쪽 구석에 작게
  {const c='사진: 위키미디어 · 퍼블릭 도메인',z=J(36,38);write(c,J(1904,1066)-mw(c,z),J(960,1028),z,'#7A8090',.7,P(t,le+.4,.8),'left')}})},
7(t,k){const a=k('같은크기'),b=k('그래서나란'),pt=k('한점으로'),c=k('그림을보실'),d=k('끝까지'),e=k('화가가'),g=geo(),f=P(t,a-.5,.5);
 G(1-P(t,a-.45,.3),()=>write('정리해 볼까요?',J(960,540),J(520,540),J(190,150),NAVY,5.4,P(t,-.1,1)));if(f<=0)return;
 G(f,()=>panel(()=>{land(g);edges(g,1);trees(g,t);edges(g,P(t,b,2.6),RED,11,true);
  const T=(s,p,col,w=2.8)=>halo(s,g.C,J(140,135),J(124,98),col,w,p);G(1-P(t,b-.4,.3),()=>T('멀리 있을수록 작게 보여요',P(t,a,1.4),'#2F7A45'));G(1-P(t,c-.4,.3),()=>T('나란한 길도 한 점으로',P(t,b,1.4),RED));G(1-P(t,e-.4,.3),()=>T('선을 하나 골라 끝까지',P(t,c+.4,1.6),NAVY));T('화가가 찍어 둔 점',P(t,e-.1,1),RED,3.2);
  const z=1.55,[A,B]=pj(g,g.tx,z),y0=B-g.th/z,p=P(t,d-1.2,2.6),q=ez(p);if(p>0){const X=A+(g.C-A)*q,Y=y0+(g.H-y0)*q;line(`M${A} ${y0}L${g.C} ${g.H}`,NAVY,11,q);if(p<1){dot(X,Y,J(24,20),'#fff');dot(X,Y,J(17,14),NAVY)}}
  if(t>pt)vp(g,t,J(17,15));const s=P(t,e-.2,.6);if(s>0)star(g.C,g.H,J(64,54)*(1+.08*Math.sin(t*4)),'#FFF3B8',s,'255,215,90')}))}};
const mixc=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k))})`};
const TL={"1":{"base":0.97,"text":"칠판특강오늘의질문입니다그림속길은왜멀어보일까요","ct":[1.37,1.53,1.93,2.25,2.73,2.864,2.997,3.29,3.49,3.69,3.89,4.09,4.98,5.29,5.59,5.75,6.03,6.55,6.87,6.95,7.11,7.43,7.75,8.07],"caps":[[1.29,4.9,"칠판 특강, 오늘의 질문입니다."],[4.9,9.0,"그림 속 길은 왜 멀어 보일까요?"]],"in1":0,"in0":0,"out1":9.13,"out0":8.28},"2":{"base":8.68,"text":"곧게뻗은길에서서앞을바라봅니다길의폭은어디서나똑같습니다길가에선나무들도키가모두같습니다그런데우리눈에는멀리갈수록길은좁아지고나무는작아보입니다","ct":[9.08,9.48,9.76,9.88,10.08,10.16,10.4,10.68,11.2,11.32,11.52,11.728,11.936,12.144,12.352,13.18,13.54,13.82,14.06,14.46,14.62,14.78,14.94,15.26,15.452,15.644,15.836,16.028,16.8,17.187,17.294,17.56,17.72,17.94,18.16,18.38,18.76,18.88,19.16,19.28,19.56,19.77,19.98,20.19,20.94,21.407,21.674,22.02,22.1,22.34,22.58,22.82,23.3,23.38,23.7,23.847,23.994,24.26,24.4,24.66,24.88,25.1,25.32,25.7,25.887,26.074,26.42,26.5,26.66,26.86,27.06,27.26],"caps":[[9.0,13.1,"곧게 뻗은 길에 서서 앞을 바라봅니다."],[13.1,16.72,"길의 폭은 어디서나 똑같습니다."],[16.72,20.86,"길가에 선 나무들도 키가 모두 같습니다."],[20.86,24.18,"그런데 우리 눈에는 멀리 갈수록"],[24.18,28.279,"길은 좁아지고, 나무는 작아 보입니다."]],"in1":9.13,"in0":8.28,"out1":28.409,"out0":27.559},"3":{"base":27.959,"text":"까닭은우리눈에있습니다나무의꼭대기와밑동에서눈까지선을하나씩그어봅니다나무가가까우면두선사이가넓게벌어지고멀면좁아집니다넓게벌어질수록크게보이고좁을수록작게보입니다같은나무라도두배멀리있으면절반크기로보입니다","ct":[28.359,28.652,28.945,29.399,29.519,29.799,29.879,30.039,30.299,30.559,30.819,31.829,32.072,32.205,32.499,32.679,32.859,33.039,33.379,33.619,33.859,34.099,34.329,34.792,35.005,35.379,35.499,35.699,35.885,36.072,36.339,36.419,36.579,36.872,37.165,38.229,38.519,38.639,38.879,39.079,39.279,39.479,39.839,39.999,40.239,40.345,40.452,40.879,40.999,41.199,41.419,41.639,41.859,42.319,42.559,42.959,43.159,43.359,43.559,43.759,44.679,45.139,45.339,45.499,45.659,45.819,45.979,46.299,46.379,46.619,46.859,47.099,47.299,47.679,47.859,48.039,48.459,48.539,48.699,48.919,49.139,49.359,50.289,50.599,50.759,50.959,51.159,51.359,51.719,51.879,52.119,52.199,52.439,52.679,52.919,53.049,53.479,53.719,53.799,53.879,54.039,54.239,54.439,54.639],"caps":[[28.279,31.749,"까닭은 우리 눈에 있습니다."],[31.749,34.249,"나무의 꼭대기와 밑동에서"],[34.249,38.149,"눈까지 선을 하나씩 그어 봅니다."],[38.149,40.799,"나무가 가까우면 두 선 사이가"],[40.799,44.599,"넓게 벌어지고, 멀면 좁아집니다."],[44.599,47.219,"넓게 벌어질수록 크게 보이고,"],[47.219,50.209,"좁을수록 작게 보입니다."],[50.209,52.969,"같은 나무라도 두 배 멀리 있으면,"],[52.969,55.771,"절반 크기로 보입니다."]],"in1":28.409,"in0":27.559,"out1":55.901,"out0":55.051},"4":{"base":55.451,"text":"길의폭도마찬가지입니다멀어질수록점점좁아보이다가마침내한점에서만나는것처럼보입니다이점을소실점이라고합니다길이멀어지다가사라지는것처럼보이는점입니다","ct":[55.851,55.971,56.331,56.531,56.971,57.171,57.371,57.571,57.771,57.971,58.171,59.051,59.447,59.623,59.799,59.975,60.391,60.551,60.871,60.951,61.111,61.371,61.631,61.891,62.141,62.498,62.684,63.031,63.191,63.298,63.404,63.671,63.778,63.884,64.071,64.178,64.284,64.471,64.681,64.891,65.101,65.931,66.371,66.611,67.011,67.131,67.251,67.371,67.491,67.611,67.891,68.118,68.344,69.201,69.511,69.791,69.951,70.111,70.271,70.431,70.751,70.831,70.911,70.991,71.311,71.418,71.524,71.711,71.818,71.924,72.191,72.391,72.591,72.791],"caps":[[55.771,58.971,"길의 폭도 마찬가지입니다."],[58.971,62.061,"멀어질수록 점점 좁아 보이다가,"],[62.061,65.851,"마침내 한 점에서 만나는 것처럼 보입니다."],[65.851,69.121,"이 점을 소실점이라고 합니다."],[69.121,70.671,"길이 멀어지다가"],[70.671,73.809,"사라지는 것처럼 보이는 점입니다."]],"in1":55.901,"in0":55.051,"out1":73.939,"out0":73.089},"5":{"base":73.489,"text":"그래서화가는점하나를먼저찍습니다그점에서앞으로선을두줄그으면길이되고나무도그점을향해점점작게그립니다그러면평평한종이위에멀리뻗은길이나타납니다이렇게그리는방법을원근법이라고합니다","ct":[73.889,74.129,74.369,74.769,74.955,75.142,75.569,75.729,75.862,75.995,76.369,76.489,76.769,76.899,77.029,77.159,78.379,78.749,78.935,79.122,79.549,79.655,79.762,80.029,80.149,80.429,80.589,80.829,80.989,81.149,81.469,81.549,81.709,82.109,82.469,82.855,83.042,83.389,83.629,83.709,84.029,84.189,84.589,84.789,85.229,85.329,85.469,85.689,85.909,86.129,86.979,87.315,87.582,88.089,88.222,88.355,88.649,88.729,88.969,89.209,89.689,89.809,90.089,90.209,90.489,90.569,90.729,90.929,91.129,91.329,91.529,92.369,92.589,92.709,92.869,92.975,93.082,93.349,93.589,93.829,94.309,94.429,94.549,94.669,94.789,94.909,95.189,95.402,95.615],"caps":[[73.809,78.299,"그래서 화가는 점 하나를 먼저 찍습니다."],[78.299,82.389,"그 점에서 앞으로 선을 두 줄 그으면 길이 되고,"],[82.389,86.899,"나무도 그 점을 향해 점점 작게 그립니다."],[86.899,89.609,"그러면 평평한 종이 위에"],[89.609,92.289,"멀리 뻗은 길이 나타납니다."],[92.289,96.752,"이렇게 그리는 방법을 원근법이라고 합니다."]],"in1":73.939,"in0":73.089,"out1":96.882,"out0":96.032},"6":{"base":96.432,"text":"약육백년전이탈리아의건축가브루넬레스키가이방법으로건물을진짜처럼그려보였습니다레오나르도다빈치가그린최후의만찬에서도벽과천장의선을따라가면한점에서만납니다바로가운데에앉은예수의머리입니다그래서우리눈길이저절로그곳으로갑니다","ct":[96.832,97.232,97.372,97.632,97.872,98.512,98.608,98.704,98.8,98.896,99.232,99.419,99.605,99.872,100.043,100.215,100.386,100.558,100.729,100.9,101.082,101.392,101.572,101.752,101.932,102.272,102.405,102.539,102.912,103.072,103.232,103.392,103.632,103.732,103.872,104.064,104.256,104.448,104.64,105.412,105.644,105.756,105.868,105.98,106.252,106.372,106.492,106.612,106.812,107.012,107.372,107.479,107.585,107.852,108.076,108.3,108.524,108.748,108.952,109.372,109.692,109.799,109.905,110.172,110.252,110.412,110.592,110.772,110.952,111.372,111.532,111.612,111.692,111.932,112.122,112.312,112.502,113.252,113.592,113.912,114.032,114.152,114.272,114.632,114.832,115.192,115.299,115.405,115.672,115.832,115.992,116.152,116.312,117.022,117.332,117.572,117.892,117.972,118.292,118.479,118.665,119.012,119.172,119.332,119.652,119.752,119.852,119.952,120.212,120.425,120.639],"caps":[[96.752,101.002,"약 600년 전, 이탈리아의 건축가 브루넬레스키가"],[101.002,105.332,"이 방법으로 건물을 진짜처럼 그려 보였습니다."],[105.332,108.872,"레오나르도 다빈치가 그린 「최후의 만찬」에서도,"],[108.872,113.172,"벽과 천장의 선을 따라가면 한 점에서 만납니다."],[113.172,116.942,"바로 가운데에 앉은 예수의 머리입니다."],[116.942,121.804,"그래서 우리 눈길이 저절로 그곳으로 갑니다."]],"in1":96.882,"in0":96.032,"out1":121.934,"out0":121.084},"7":{"base":121.484,"text":"정리해볼까요같은크기라도멀리있을수록작게보입니다그래서나란한길도멀리서한점으로모입니다그림을보실때선을하나골라끝까지따라가보세요화가가찍어둔점을찾으실수있습니다","ct":[121.884,121.964,122.044,122.284,122.564,122.844,123.754,124.064,124.264,124.464,124.664,124.864,125.304,125.384,125.544,125.724,125.904,126.084,126.504,126.584,126.744,126.964,127.184,127.404,128.254,128.732,128.888,129.204,129.337,129.47,129.764,130.044,130.564,130.75,130.937,131.284,131.444,131.524,131.604,131.844,132.064,132.284,132.504,133.404,133.61,133.717,133.984,134.144,134.384,134.944,135.024,135.184,135.304,135.584,135.784,136.224,136.357,136.49,136.704,136.81,136.917,137.104,137.317,137.53,138.344,138.63,138.737,139.004,139.084,139.244,139.564,139.684,139.964,140.084,140.204,140.364,140.524,140.724,140.924,141.124],"caps":[[121.804,123.674,"정리해 볼까요?"],[123.674,128.174,"같은 크기라도 멀리 있을수록 작게 보입니다."],[128.174,133.324,"그래서 나란한 길도 멀리서 한 점으로 모입니다."],[133.324,136.144,"그림을 보실 때 선을 하나 골라"],[136.144,138.264,"끝까지 따라가 보세요."],[138.264,141.777,"화가가 찍어 둔 점을 찾으실 수 있습니다."]],"in1":121.934,"in0":121.084,"out1":1000000000.0,"out0":999999999.15}},END=146.66666666666666,VE=142.177;
function draw(T){x.setTransform(SC,0,0,SC,0,0);x.globalAlpha=1;x.fillStyle='#fff';x.fillRect(0,0,1920,1080);
 const one=(n,dx)=>{const s=TL[n],k=(w,m=1)=>{let i=s.text.indexOf(w);while(--m>0)i=s.text.indexOf(w,i+1);if(i<0)throw Error('no key '+n+w);return s.ct[i]-s.base},t=T-s.base;x.save();x.translate(dx,0);S0[n](t,k);x.restore()};
 for(let n=1;n<=7;n++){const s=TL[n];if(SK&&T>=TL[SK].base-.02&&T<TL[SK].in1){if(n===SK)one(n,0);continue}if(T<s.in0||T>=s.out1)continue;const a=ez(pr(T,s.in0,s.in1)),b=ez(pr(T,s.out0,s.out1));one(n,(V?1080:1920)*(1-a-b))}
 if(CAP)for(let n=1;n<=7;n++)for(const[p,q,m]of TL[n].caps)if(T>=p&&T<q){x.font='700 60px "Noto Sans KR","Noto Sans CJK KR",sans-serif';x.textAlign='center';x.textBaseline='alphabetic';x.lineWidth=14;x.lineJoin='round';x.strokeStyle='#fff';x.strokeText(m,960,1038);x.fillStyle='#1F2329';x.fillText(m,960,1038)}
 const e=pr(T,VE-.1,VE+.5);G(e,()=>{x.fillStyle='#2F5D4A';x.fillRect(0,0,1920,1080)});const q=T-VE;
 if(q>0){write('함께 보면 좋은 강의',960,430,104,'#F5D76E',2.2,P(q,.4,.8));write('미술사 첫걸음 4주차',960,600,140,'#fff',3.4,P(q,.9,1))}}

let SK=0;// 단추로 건너뛴 장면은 옆으로 미는 움직임 없이 바로 보임
const caps=Object.keys(TL).flatMap(n=>TL[n].caps),scenes=Object.keys(TL).map(n=>TL[n].base);
return{title:'그림 속 길은 왜 멀어 보일까',caps,scenes,end:VE+.4,set(canvas,scale,cap,tall){V=!!tall;c=canvas;x=c.getContext('2d');SC=scale;CAP=cap},draw,skip(t){SK=0;for(const n in TL)if(Math.abs(TL[n].base-t)<.02&&n>1)SK=+n}};
})();
