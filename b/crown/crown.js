// 칠판 특강 「천마총 금관은 왜 도둑맞지 않았을까」 그림. draw(시각)이 그 순간의 그림을 그린다.
// 무덤 짜임새: 한국민족문화대백과 「돌무지덧널무덤」
window.BOARD_CROWN=(()=>{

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
// ── 천마총 금관 편. V=세로 배치, J(가로값, 세로값)
let V=false;const J=(a,b)=>V?b:a;
const YEL='#F5D76E',W0='#F4F1E8';
const box=(X,Y,w,h,r,fill,col,lw)=>{x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(col){x.strokeStyle=col;x.lineWidth=lw;x.stroke()}};
const mw=(s,size)=>{x.save();x.font=`${size}px Pen,PenL`;const w=x.measureText(s).width;x.restore();return w};
const pop=(p,X,Y,f)=>{if(p<=0)return;const s=.6+.4*ez(p);G(Math.min(1,p*2),()=>{x.save();x.translate(X,Y);x.scale(s,s);x.translate(-X,-Y);f();x.restore()})};
const dot=(X,Y,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};
const halo=(s,X,Y,size,col,w,p)=>{if(p<=0)return;write(s,X,Y,size,'#fff',size*.13,p);write(s,X,Y,size,col,w,p)};
const rd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const SUNC='#F4B63F',GRS='#CFE0B4',GRS2='#A9C587',SKN='#F6D3B8',SKY='#E3F0F7',MND='#A8C880',MND2='#7FA35A',SOIL='#C79A6B',SOIL2='#A97F54',CLAY='#8A5A3C',STN='#C3C6C9',WOOD='#C58F56',GOLD='#F2B92E',GOLD2='#B97F12',JADE='#3E9A6B';
const card=(X,Y,w,h,col='#E0D6C2',fill='#FFFDF6',lw=6)=>box(X,Y,w,h,28,fill,col,lw);
const foot=(s,p)=>{const z=J(38,40);write(s,J(1900,1066)-mw(s,z),J(956,1028),z,'#7A8090',.7,p,'left')};
const arr=(x0,y0,x1,y1,col,w,p)=>{if(p<=0)return;const a=Math.atan2(y1-y0,x1-x0),X=x0+(x1-x0)*ez(p),Y=y0+(y1-y0)*ez(p),h=w*2.1,q=(b)=>`${X-Math.cos(a+b)*h} ${Y-Math.sin(a+b)*h}`,d=`M${x0} ${y0}L${X} ${Y}M${q(.68)}L${X} ${Y}L${q(-.68)}`;line(d,'#fff',w+12,1);line(d,col,w,1)};
const poly=(a,fill,col,lw)=>{x.beginPath();a.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(col){x.strokeStyle=col;x.lineWidth=lw;x.lineJoin='round';x.stroke()}};
const pl=(a,col,w)=>{if(a.length<2)return;x.save();x.strokeStyle=col;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();a.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();x.restore()};
const cut=(a,p)=>p>=1?a:a.slice(0,Math.max(0,Math.ceil(a.length*p)));
const mixn=(a,b,p)=>a+(b-a)*cl(p);
const sun=(X,Y,r,t,p=1)=>{if(p<=0)return;G(p,()=>{for(let i=0;i<12;i++){const a=i*Math.PI/6+t*.15;line(`M${X+Math.cos(a)*r*1.3} ${Y+Math.sin(a)*r*1.3}L${X+Math.cos(a)*r*1.62} ${Y+Math.sin(a)*r*1.62}`,SUNC,r*.16,1)}dot(X,Y,r+3,INK);dot(X,Y,r-3,SUNC)})};
const tree=(X,Y,s)=>at(X,Y,s,()=>{line('M-16 0C-10 -60 -12 -90 -18 -130L18 -130C14 -90 14 -60 20 0Z',INK,7,1,'#9A6B42');line('M-100 -150C-150 -190 -120 -270 -66 -262C-60 -330 60 -336 72 -266C128 -270 146 -190 98 -152C60 -110 -60 -110 -100 -150Z',INK,8,1,'#86B06A');line('M-50 -200C-40 -216 -20 -216 -10 -204M30 -236C44 -248 62 -244 68 -230','#6A9450',6,1)});
const Tt=(t,q,p0,p1,c)=>write(q,J(960,540),J(118,102),J(118,104),c,2.9,P(t,p0,1.3)*(1-P(t,p1,.25)));

// ── 무덤 자른 모습. 실제 비율(지름 47, 높이 12.7미터)대로 폭 1200, 높이 325. 돌무지와 나무 방은 알아보기 쉽게 조금 키움
const MH=x0=>{const v=Math.abs(x0)/600;return v>=1?0:-325*Math.pow(Math.cos(v*Math.PI/2),1.15)};
const SW=330,SH=212,SM=x0=>{const v=Math.abs(x0)/SW;return v>=1?0:-SH*Math.pow(1-Math.pow(v,2.7),.8)};
const CW=125,CH=92;
const ST=(()=>{const a=[],R=15;for(let j=0;j<9;j++)for(let i=-12;i<=12;i++){const X=i*27+(j%2)*13.5+(rd(i*31+j*7)-.5)*5,Y=-15-j*23.5+(rd(i*17+j*5)-.5)*4;if(Y-13<SM(X)||Math.abs(X)>SW-12)continue;if(Math.abs(X)<CW+12&&Y>-CH-20)continue;a.push([X,Y,R*(.86+rd(i+j*50)*.24),['#C3C6C9','#B3B8BC','#D0CDC4','#BDB6AA'][Math.floor(rd(i*3+j*11)*4)],j])}return a.sort((p,q)=>q[1]-p[1])})();
// 나무 방이 내려앉으면 위의 돌이 내려감
const drop=(X,Y)=>{const u=Math.abs(X)/(CW+62);return u>=1||Y>-CH-10?0:(CH-16)*(1-u*u)*(Y<-CH?1:0)};
const curve=(f,x0,x1)=>{const a=[];for(let i=0;i<=60;i++){const X=x0+(x1-x0)*i/60;a.push([X,f(X)])}return a};
const stone=(X,Y,r,c)=>{dot(X,Y,r+2.5,INK);dot(X,Y,r-1,c);x.save();x.globalAlpha*=.5;dot(X-r*.3,Y-r*.35,r*.25,'#fff');x.restore()};
const crown=(X,Y,s,o={})=>at(X,Y,s,()=>{const{glow=0,t=0,p=1,nd=0}=o;if(p<=0)return;x.globalAlpha*=Math.min(1,p);
 if(glow>0){const g=x.createRadialGradient(0,-90,20,0,-90,250);g.addColorStop(0,`rgba(255,226,120,${.75*glow})`);g.addColorStop(1,'rgba(255,226,120,0)');x.fillStyle=g;x.fillRect(-260,-350,520,520)}
 const gl=(d,w)=>{line(d,INK,w+8,1);line(d,GOLD,w,1)},D=[];
 // 사슴뿔 모양 장식 둘
 for(const f of[-1,1]){gl(`M${f*112} 18L${f*116} -6C${f*126} -70 ${f*142} -130 ${f*136} -204M${f*129} -78C${f*150} -92 ${f*164} -108 ${f*168} -132M${f*139} -132C${f*158} -146 ${f*168} -162 ${f*172} -186`,9);D.push([f*136,-206],[f*169,-134],[f*173,-188],[f*130,-60])}
 // 나뭇가지 모양 장식 셋
 for(const a of[-76,76,0]){gl(`M${a} 26V-222`,10);for(let i=0;i<4;i++){const y=-52-i*44,w=24-i*1.5;gl(`M${a-w} ${y-19}V${y}H${a+w}V${y-19}`,6);D.push([a-w,y-23],[a+w,y-23])}dot(a,-232,13,INK);dot(a,-232,8,GOLD)}
 line('M-134 4C-70 26 70 26 134 4L134 36C70 58 -70 58 -134 36Z',INK,7,1,GOLD);for(let i=-6;i<=6;i++){const y=36-i*i*.5;dot(i*19,y,6,GOLD2);dot(i*19,y,4,'#FFE48A')}
 D.forEach(([a,b],i)=>{const w=Math.sin(t*3+i)*2;dot(a+w,b+9,7.5,GOLD2);dot(a+w,b+9,5,'#FFE48A')});
 for(const[a,b]of[[0,-74],[-76,-74],[76,-74],[0,-162],[-76,-162],[76,-162]]){line(`M${a-1} ${b-9}C${a+13} ${b-8} ${a+10} ${b+12} ${a-7} ${b+11}`,INK,13,1);line(`M${a-1} ${b-9}C${a+13} ${b-8} ${a+10} ${b+12} ${a-7} ${b+11}`,JADE,7,1)}
 if(!nd)for(const f of[-1,1]){line(`M${f*88} 46V150`,INK,8,1);line(`M${f*88} 46V150`,GOLD,3.5,1);for(let i=0;i<5;i++){const w=Math.sin(t*2.4+i*.5)*3;dot(f*88+w,62+i*20,8.5,INK);dot(f*88+w,62+i*20,6,'#FFE48A')}dot(f*88+Math.sin(t*2.4+3)*3,164,12,INK);dot(f*88+Math.sin(t*2.4+3)*3,164,8.5,JADE)}
 if(glow>0)for(let i=0;i<4;i++){const u=(t*.7+i*.27)%1,a=[-130,120,-40,90][i],b=[-150,-90,-262,-250][i],r=16*Math.sin(u*Math.PI)*glow;line(`M${a-r} ${b}H${a+r}M${a} ${b-r}V${b+r}`,'#fff',5,1)}});
// tomb: cut 1이면 자른 모습. room 나무 방, stn 돌이 쌓인 정도, clay 진흙, soil 흙, fall 내려앉은 정도, peel 위에서부터 걷힌 정도
const tomb=(X,Y,s,o={})=>at(X,Y,s,()=>{const{cut=1,room=1,stn=1,clay=1,soil=1,fall=0,peel=0,peelS=0,cr=1,t=0,hole=0,out=-1,ghost=0,glow=0,cap=1}=o;
 if(cut<1)G(1-cut,()=>{poly(curve(MH,-600,600),MND,null);pl(curve(MH,-600,600),INK,9);for(let i=0;i<16;i++){const a=-460+i*62,b=MH(a)*(.25+rd(i)*.5);line(`M${a-12} ${b}l8 -16M${a+4} ${b}l4 -18M${a+16} ${b}l-2 -14`,MND2,5,1)}});
 if(cut>0)G(cut,()=>{
  if(ghost>0)G(ghost,()=>{x.save();x.setLineDash([18,16]);pl(curve(MH,-600,600),'#8E9A80',6);x.restore()});
  if(soil>0){x.save();x.beginPath();const top=-325*soil;x.rect(-620,peel>0?-345+345*peel:top-20,1240,400);x.clip();const f=a=>Math.max(MH(a)*1,-325)*(soil<1?soil:1);poly(curve(f,-600,600),SOIL,null);x.save();x.globalAlpha*=.6;for(let i=1;i<5;i++)pl(curve(a=>f(a)*(1-i*.2),-600+i*22,600-i*22),SOIL2,4);x.restore();if(cap&&soil>=1){pl(curve(a=>f(a)+9,-590,590),MND,20)}pl(curve(f,-600,600),INK,8);x.restore();if(peel>0&&peel<1){const y=-345+345*peel;let a=0;for(let q=0;q<600;q+=4)if(MH(q)<y)a=q;line(`M${-a} ${y}H${a}`,INK,7,1)}}
  const sag=a=>SM(a)+drop(a,-CH-30)*fall*.8;
  if(clay>0){x.save();x.beginPath();x.rect(-SW-40,peelS>0?-260+260*peelS:-260,(SW*2+80)*clay,300);x.clip();poly(curve(a=>sag(a*SW/(SW+22))-20*(Math.abs(a)<SW+10?1:.2),-SW-22,SW+22),CLAY,INK,5);x.restore()}
  // 속이 빈 곳(돌 사이 그늘)
  if(stn>.98&&peelS<=0)poly(curve(sag,-SW,SW),'#77706A',null);
  // 나무 방
  if(room>0){const h=CH*(1-.82*fall),q=1-fall;x.fillStyle='#4B4038';x.fillRect(-CW,-h,CW*2,h);if(fall<1)G(1-fall*.6,()=>{for(let i=0;i<Math.ceil(5*Math.min(1,room*1.6));i++){box(-CW,-9-i*18*q,20,17*q+1,3,WOOD,INK,4);box(CW,-9-i*18*q,20,17*q+1,3,WOOD,INK,4)}if(room>.6)G((room-.6)/.4,()=>{x.save();x.translate(0,-h-9);if(fall>0)x.rotate(-.06*fall);box(0,0,CW*2+34,20,4,WOOD,INK,5);line(`M${-CW+10} 0H${CW-30}`,'#9A6A3A',3,1);x.restore()})});box(0,-3,CW*2+10,10,2,WOOD,INK,4)}
  if(cr>0){G(cr,()=>{const S=.27;crown(-34,-20,S,{t,glow,nd:1});at(52,-8,1,()=>{line('M-14 -30C-22 -10 -16 0 0 0C16 0 22 -10 14 -30Z',INK,4,1,'#7FB4DC');line('M-17 -30H17',INK,6,1)});at(88,-8,1,()=>{line('M-12 0H12L8 -26H-8Z',INK,4,1,GOLD);dot(0,-32,8,INK);dot(0,-32,5,GOLD)})})}
  if(stn>0)ST.forEach(([a,b,r,c],i)=>{const n=ST.length,k=cl(stn*(n+14)-i>0?(stn*(n+14)-i)/14:0);if(k<=0)return;const y=b+drop(a,b)*ez(cl(fall*1.7-((-b-CH)/160)*.5))+(k<1?-(1-ez(k))*230:0);if(peelS>0&&y<-232+232*peelS)return;if(i===out)return;G(Math.min(1,k*2),()=>stone(a,y,r,c))});
  // 내려앉은 뒤 방을 메운 돌
  if(fall>.25&&peelS<.9)for(let i=0;i<26;i++){const k=cl((fall-.25)/.75*30-i);if(k<=0)continue;const a=-CW+22+(i%9)*28+(i/9|0)%2*12,b=-14-(i/9|0)*23;if(a>CW-8)continue;const y=b-(1-ez(cl(k)))*70;if(peelS>0&&y<-232+232*peelS)continue;if(Math.abs(a+28)<40&&i>=0&&glow>0)continue;G(Math.min(1,k*2),()=>stone(a,y,14,['#C3C6C9','#B3B8BC','#D0CDC4'][i%3]))}
 })});
// 요즘 사람과 도둑
const pp=(X,Y,s,top,bot,o={})=>at(X,Y,s,()=>{const{f=1,up=0,t=0,hair='#3F4350',thief=0,lamp=0,shovel=0,walk=0}=o;x.scale(f,1);const w=Math.sin(t*7)*14*walk;line(`M-14 78L${-16-w} 148M14 78L${16+w} 148`,INK,30,1);line(`M-14 78L${-16-w} 146M14 78L${16+w} 146`,bot,20,1);line(`M${-26-w} 152H${-4-w}M${10+w} 152H${34+w}`,INK,15,1);line('M-34 -34C-42 10 -42 50 -40 84H40C42 50 42 10 34 -34Z',INK,7,1,top);
 const arm=(a,b)=>{x.save();x.translate(a,-20);x.rotate(b);line('M0 0C10 22 14 40 14 62',INK,27,1);line('M0 0C10 22 14 40 14 58',top,16,1);dot(14,64,10,INK);dot(14,64,7,SKN);x.restore()};
 if(up>0)arm(-26,2.6*up);arm(26,up>0?-2.6*up:lamp?-1.1:0);
 if(lamp){const lx=94,ly=22;const g=x.createRadialGradient(lx,ly,6,lx,ly,150);g.addColorStop(0,'rgba(255,220,120,.75)');g.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=g;x.fillRect(lx-150,ly-150,300,300);line(`M${lx} ${ly-26}V${ly-8}`,INK,5,1);box(lx,ly+10,32,38,6,'#FFE48A',INK,6)}
 if(shovel){line('M-44 -64L-20 70',INK,14,1);line('M-44 -64L-20 70','#A8693A',6,1);line('M-60 -64C-64 -104 -46 -122 -48 -122C-30 -112 -26 -84 -32 -58Z',INK,6,1,'#AEB5BD')}
 dot(0,-74,41,INK);dot(0,-74,35,SKN);line('M-38 -70C-46 -126 46 -126 38 -72C28 -100 -16 -100 -38 -70Z',INK,6,1,hair);if(o.long)line('M-37 -78C-44 -50 -40 -36 -30 -34',INK,16,1),line('M-37 -78C-44 -50 -40 -36 -30 -34',hair,9,1);
 if(thief){line('M-40 -74C-30 -110 34 -110 40 -78L40 -90C30 -130 -36 -130 -44 -84Z',INK,5,1,'#4A5068');line('M-36 -66C-30 -28 30 -28 38 -64C20 -56 -14 -56 -36 -66Z',INK,5,1,'#5B627C');line('M-40 -70L-62 -58M-40 -66L-58 -44',INK,8,1)}
 dot(12,-76,4.5,INK);dot(28,-76,4.5,INK);if(!thief)line('M12 -58C18 -51 24 -51 28 -58',INK,4,1)});
const mound=(X,Y,s,c=MND)=>at(X,Y,s,()=>{poly(curve(MH,-600,600),c,null);pl(curve(MH,-600,600),INK,6/Math.max(s,.4));for(let i=0;i<9;i++){const a=-380+i*95,b=MH(a)*(.3+rd(i+3)*.4);line(`M${a-16} ${b}l10 -24M${a+8} ${b}l6 -26`,MND2,8,1)}});
const land=(gy,sky=SKY,g=GRS,y1=J(890,960))=>{const gx=J(40,14),gw=J(1840,1052),y0=160;x.fillStyle=sky;x.fillRect(gx,y0,gw,gy-y0);x.fillStyle=g;x.fillRect(gx,gy,gw,y1-gy)};
const clip=(f,y1=J(890,960))=>{x.save();x.beginPath();x.rect(J(40,14),160,J(1840,1052),y1-160);x.clip();f();x.restore()};
const hn=(s,X,Y,z,col,w,p)=>{if(p<=0)return;write(s,X,Y,z,'#26324C',z*.16,p);write(s,X,Y,z,col,w,p)};
const lab=(s,X,Y,tx,ty,col,p)=>{if(p<=0)return;const z=J(88,78);G(cl(p*3),()=>{line(`M${X} ${Y+(ty>Y?12:-z*.3)}L${tx} ${ty}`,'#fff',13,1);line(`M${X} ${Y+(ty>Y?12:-z*.3)}L${tx} ${ty}`,INK,5,1);dot(tx,ty,9,INK)});halo(s,X,Y,z,col,2.4,p)};
const S0={
1(t,k){const a=k('천마총금관');
 if(!V){x.fillStyle='#7A4A26';x.fillRect(150,70,1620,860);x.fillStyle='#8C5830';x.fillRect(158,78,1604,844);x.fillStyle='#2F5D4A';x.fillRect(190,110,1540,780);x.fillStyle=W0;x.fillRect(1300,886,120,14);x.fillStyle='#F2C94C';x.fillRect(1440,886,70,14);
  write('모두 대학교 칠판 특강',960,225,104,YEL,2.2,P(t,-.2,1.6));line('M650 259C820 251 1100 253 1274 257',YEL,5,P(t,1.4,.4));write('천마총 금관은 왜 도둑맞지 않았을까?',960,415,134,'#fff',3.6,P(t,a-.2,2.6));crown(960,752,.8,{t,glow:.8*P(t,a+1.4,.8),p:P(t,a+.7,.7)})}
 else{x.fillStyle='#7A4A26';x.fillRect(20,30,1040,960);x.fillStyle='#8C5830';x.fillRect(28,38,1024,944);x.fillStyle='#2F5D4A';x.fillRect(56,66,968,888);x.fillStyle=W0;x.fillRect(660,950,130,16);x.fillStyle='#F2C94C';x.fillRect(810,950,76,16);
  write('모두 대학교 칠판 특강',540,185,108,YEL,2.2,P(t,-.2,1.6));line('M220 221C400 213 680 215 864 219',YEL,5,P(t,1.4,.4));write('천마총 금관은',540,350,142,'#fff',3.8,P(t,a-.2,1));write('왜 도둑맞지 않았을까?',540,492,134,'#fff',3.6,P(t,k('왜도둑')-.2,1.5));crown(540,790,.95,{t,glow:.8*P(t,a+1.4,.8),p:P(t,a+.7,.7)})}},
2(t,k){const c=k('천마총도'),h=k('높이가'),a=k('아파트'),y=k('천구백'),g=k('금관이그대로'),n=k('천오백'),m=ez(P(t,c-.5,1)),q=P(t,y-.4,.7),gy=J(740,700);
 Tt(t,'경주에는 동산만 한 무덤이 많지요',.1,c-.4,NAVY);Tt(t,'천마총',c-.1,y-.4,BRICK);Tt(t,'1973년, 무덤을 열어 보니',y-.1,n-.4,NAVY);Tt(t,'1,500년 가까이 그대로',n-.1,1e9,RED);
 G(P(t,-.4,.5),()=>clip(()=>{land(gy);sun(J(230,130),J(290,270),J(48,42),t);
  // 뒤쪽 무덤들
  G(1-.0*m,()=>{const z=1-m;for(const[a1,b1,s1]of[[250,5,.5],[1680,5,.56],[1180,5,.4]])mound(V?a1*.56+20-m*(a1<600?160:-160):a1-m*(a1<900?380:-420),gy+b1,s1*J(1,.72),'#BBD49B')});
  const X=J(mixn(880,820,m),mixn(540,440,m)),s=mixn(J(.72,.52),J(1.1,.7),m),Y=gy+J(40,40);
  x.fillStyle=GRS;x.fillRect(0,gy+4,1920,400);G(1-m,()=>{tree(J(1380,870),gy+70,J(1.05,.8));tree(J(420,170),gy+90,J(1.1,.8))});
  tomb(X,Y,s,{cut:q,t,fall:q>0?1:0,glow:P(t,g-.1,.7)});
  // 높이 견주기
  const hh=325*s,bx=J(1660,950),e=1-P(t,y-.6,.4);G(P(t,h-.1,.5)*e,()=>{x.save();x.setLineDash([14,14]);line(`M${X} ${Y-hh}H${J(1530,850)}`,INK,5,P(t,h,.8));x.restore();arr(J(1480,800),Y-6,J(1480,800),Y-hh+8,RED,J(12,10),P(t,h+.2,.7));halo('12미터 넘게',J(1290,560),Y-hh-J(34,30),J(100,86),RED,2.8,P(t,h+.2,.9))});
  G(P(t,a-.2,.5)*e,()=>{const w=J(200,150),f=hh/4;box(bx,Y-hh/2,w,hh,4,'#F4EDE0',INK,7);for(let i=0;i<4;i++){for(const d of[-1,1]){x.fillStyle='#9CC6E0';x.fillRect(bx+d*w*.24-w*.15,Y-hh+f*i+f*.22,w*.3,f*.5);x.strokeStyle=INK;x.lineWidth=5;x.strokeRect(bx+d*w*.24-w*.15,Y-hh+f*i+f*.22,w*.3,f*.5)}line(`M${bx-w/2} ${Y-hh+f*(i+1)}H${bx+w/2}`,INK,5,1)}halo('아파트 4층',bx-J(20,30),Y-hh-J(34,30)-J(0,86)*(V?1:0),J(88,78),INK,2.4,1)});
  G(P(t,g-.2,.5),()=>{const cx=J(1600,850),cy=J(420,330);card(cx,cy,J(420,330),J(430,320),GOLD2,'#FFFBEA',8);crown(cx,cy+J(27,20),J(.78,.6),{t,glow:.6})});
 }));foot('무덤 속은 알아보기 쉽게 조금 크게 그렸어요',P(t,y+.6,1))},
3(t,k){const v=k('값진'),n=k('그래서밤에'),d=k('도둑이'),g=k('이런짓'),r=k('들어가는길'),r2=k('길만'),r3=k('털리기'),c=k('그런데천마총'),c1=k('들어가는문도'),c2=k('길도없'),nt=P(t,n-.3,.8),f=P(t,c-.5,.5),gy=J(610,560);
 Tt(t,'값진 물건을 함께 묻었지요',.1,n-.4,NAVY);Tt(t,'밤에 몰래 파 가는 도둑',n-.1,g-.4,BRICK);Tt(t,'이런 짓을 도굴이라고 해요',g-.1,r-.4,RED);Tt(t,'길을 내 둔 무덤은 털리기 십상',r-.1,c-.45,BRICK);Tt(t,'천마총에는 문도 길도 없어요',c-.1,1e9,TEAL);
 const night=()=>G(nt,()=>{const gx=J(40,14),gw=J(1840,1052);x.fillStyle='#33415F';x.fillRect(gx,160,gw,gy-160);for(let i=0;i<20;i++)dot(gx+30+rd(i)*(gw-60),185+rd(i+30)*J(240,190),3.2,'#F4F1E8');dot(J(1640,900),J(290,260),J(56,48),'#F6DC7E');dot(J(1664,920),J(276,248),J(48,41),'#33415F')});
 G(P(t,-.4,.5)*(1-f),()=>clip(()=>{land(gy,SKY,SOIL);night();
  // 길이 있는 무덤: 돌로 쌓은 방과 옆으로 난 길
  const X=J(700,390),s=J(.95,.62);at(X,gy,s,()=>{poly(curve(MH,-600,600),SOIL,null);pl(curve(a=>MH(a)+9,-592,592),MND,20);pl(curve(MH,-600,600),INK,6)});
  const RW=J(330,250),RH=J(190,150),fy=gy+J(165,135),rx=X,ry=fy-RH,pH=J(120,96),ex=J(1346,862);
  x.fillStyle='#EADFC8';x.fillRect(rx-RW/2,ry,RW,RH);x.fillRect(rx+RW/2-2,fy-pH,ex-rx-RW/2,pH);
  const wl=(d)=>{line(d,INK,30,1);line(d,'#B9BDC2',19,1)};wl(`M${rx-RW/2} ${fy}V${ry}H${rx+RW/2}V${fy-pH}H${J(1330,846)}`);wl(`M${rx-RW/2} ${fy}H${J(1500,930)}`);
  // 바깥으로 이어진 비탈길
  poly([[J(1330,846)+16,gy-6],[J(1760,1064),gy-6],[J(1500,930),fy+4],[J(1330,846)+16,fy+4]],nt>.5?'#33415F':SKY,null);line(`M${J(1500,930)} ${fy}L${J(1760,1064)} ${gy}`,INK,8,1);line(`M${J(1346,862)} ${fy-pH}V${gy}`,INK,8,1);
  const st=P(t,r3-.1,.7),tx=[-.24,.06,.33];G(P(t,v-.2,.6),()=>{[[()=>crown(0,-14,J(.4,.32),{t,glow:.6*(1-st),nd:1})],[()=>{line('M-30 0C-52 -30 -40 -56 -22 -62H22C40 -56 52 -30 30 0Z',INK,6,1,GOLD);line('M-24 -66H24',INK,9,1)}],[()=>{for(let i=0;i<5;i++){dot(-24+i*12,-12-(i%2)*10,11,INK);dot(-24+i*12,-12-(i%2)*10,8,['#7FB4DC',JADE,'#E9B9A6',GOLD,'#7FB4DC'][i])}}]].forEach(([h],i)=>G(1-cl(st*3-i),()=>at(rx+tx[i]*RW,fy-16,J(1.05,.86),h)))});
  const w0=ez(P(t,d-.3,1.2)),w1=ez(P(t,r-.2,2.2)),w2=ez(P(t,r2+.2,1)),ps=J(.66,.54),oY=152*ps;if(t>d-.3){let px=mixn(J(1900,1130),J(1690,1010),w0),py=gy-oY-6;const A=J(1470,912);if(w1>0){px=mixn(J(1690,1010),A,cl(w1*2));py=mixn(gy-oY-6,fy-oY-12,cl(w1*2.2));if(w1>.5)px=mixn(A,J(1080,680),(w1-.5)*2)}if(w2>0)px=mixn(J(1080,680),rx+RW*J(.36,.36),w2);pp(px,py,ps,'#4A5068','#3B3F52',{f:-1,t,thief:1,lamp:1,shovel:1,walk:(w0<1&&w0>0)||(w1>0&&w1<1)||(w2>0&&w2<1)?1:0})}
  lab('들어가는 길',J(1120,700),gy+J(256,250),J(1120,700),fy+16,INK,P(t,r-.1,.6));
  G(P(t,g-.1,.4)*(1-P(t,r-.4,.3)),()=>halo('도굴',J(330,180),J(340,280),J(170,140),RED,4.4,P(t,g,.6)));
 }));
 G(f,()=>clip(()=>{const Y=J(800,800);land(J(700,700),SKY,GRS);x.fillStyle='#33415F';x.fillRect(J(40,14),160,J(1840,1052),J(540,540));for(let i=0;i<24;i++)dot(60+rd(i)*J(1800,960),185+rd(i+30)*J(230,300),3.2,'#F4F1E8');dot(J(1640,900),J(270,280),J(52,48),'#F6DC7E');dot(J(1662,920),J(258,268),J(44,41),'#33415F');x.fillStyle='#8FAE74';x.fillRect(J(40,14),J(700,700),J(1840,1052),300);
  mound(J(960,540),Y-J(40,60),J(1.24,1.08),'#86A868');const u=(t-c)*.8,px=J(960,540)+Math.sin(u)*J(560,350),fd=Math.cos(u)>0?1:-1;pp(px,Y-J(90,90),J(.86,.8),'#4A5068','#3B3F52',{f:fd,t,thief:1,lamp:1,shovel:1,walk:1});
  hn('문도 없고',J(690,540),J(420,300),J(130,120),'#F6E3A8',3.4,P(t,c1+.6,.6));hn('길도 없고',J(1250,540),J(420,430),J(130,120),'#F6E3A8',3.4,P(t,c2-.1,.6))}));
 foot('무덤 모양과 길은 단순하게 그렸어요',P(t,.8,1))},
4(t,k){const w=k('먼저나무'),j=k('금관과귀한'),s=k('그위에'),s2=k('산더미'),m=k('물이새지'),h=k('흙을높'),X=J(960,540),Y=J(800,800),z=J(1.4,1.18);
 Tt(t,'어떻게 만들었을까?',.1,w-.4,NAVY);Tt(t,'나무 방에 금관을 넣고',w-.1,s-.4,BRICK);Tt(t,'냇가의 둥근 돌을 산더미처럼',s-.1,m-.4,BRICK);Tt(t,'진흙을 바르고',m-.1,h-.35,BRICK);Tt(t,'흙을 높다랗게',h-.1,1e9,TEAL);
 G(P(t,-.4,.5),()=>clip(()=>{land(Y);x.fillStyle=GRS;x.fillRect(0,Y,1920,300);line(`M0 ${Y}H1920`,GRS2,6,1);const u=P(t,.3,.8)*(1-P(t,h+.8,.5));
  tomb(X,Y,z,{t,ghost:u,room:P(t,w,1.6),cr:P(t,j-.1,.6),glow:.5*P(t,j,.6)*(1-P(t,s,.6)),stn:P(t,s+.1,m-s-.5),clay:P(t,m-.1,1.5),soil:ez(P(t,h-.1,1.5))});
  lab('나무 방',X+J(520,300),Y-J(330,330),X+J(120,100)*z*.9,Y-J(80,70)*z*.9,INK,P(t,w+.5,.6)*(1-P(t,s-.3,.3)));
  lab('둥근 돌',X-J(640,330),Y-J(330,360),X-J(230,200)*z,Y-J(110,110)*z,INK,P(t,s+1.4,.6)*(1-P(t,h-.2,.3)));lab('진흙',X+J(640,370),Y-J(370,400),X+J(236,215)*z,Y-J(182,186)*z,CLAY,P(t,m+.6,.6)*(1-P(t,h-.2,.3)));
  if(t>h){lab('흙',X+J(690,380),Y-J(420,470),X+J(330,240)*z,Y-J(180,236)*z,SOIL2,P(t,h+1,.5));lab('진흙',X+J(380,150),Y-J(540,560),X+J(150,110)*z,Y-J(226,226)*z,CLAY,P(t,h+1.2,.5));lab('돌',X-J(420,270),Y-J(530,530),X-J(170,160)*z,Y-J(150,150)*z,INK,P(t,h+1.4,.4))}}));foot('무덤 속은 알아보기 쉽게 조금 크게 그렸어요',P(t,.8,1))},
5(t,k){const a=k('나무방이'),b=k('그러면'),w=k('와르르'),c=k('방을꽉'),d=k('도둑이흙'),e=k('나오느니'),o=k('돌하나'),o2=k('위에서또'),z0=k('웬만한'),h=k('손들고'),X=J(960,540),Y=J(800,800),z=J(1.4,1.18);
 Tt(t,'나무 방이 썩어 내려앉으면',.1,b-.35,NAVY);Tt(t,'돌이 와르르 쏟아져요',b-.1,d-.4,BRICK);Tt(t,'파고 들어가도 돌뿐',d-.1,o-.4,BRICK);Tt(t,'빼면 또 굴러 내려오고',o-.1,z0-.4,BRICK);Tt(t,'손들고 돌아갔겠지요',z0-.1,1e9,TEAL);
 const fall=.28*ez(P(t,a+.2,1.2))+.72*Math.pow(P(t,w-.5,1.7),1.4),nt=P(t,d-.5,.6);
 G(P(t,-.4,.5),()=>clip(()=>{land(Y,SKY,GRS);G(nt,()=>{x.fillStyle='#33415F';x.fillRect(0,160,1920,Y-160);for(let i=0;i<20;i++)dot(60+rd(i)*J(1800,960),185+rd(i+30)*J(180,220),3.2,'#F4F1E8')});x.fillStyle=GRS;x.fillRect(0,Y,1920,300);line(`M0 ${Y}H1920`,GRS2,6,1);
  const sk=t>w-.2&&t<c+.8?Math.sin(t*60)*3:0;tomb(X+sk,Y,z,{t,fall});
  if(t>w&&t<c+1.4)for(let i=0;i<9;i++){const u=cl((t-w-.2-i*.08)/1);G(Math.sin(u*Math.PI)*.5,()=>dot(X+(rd(i)-.5)*330*z,Y-(40+rd(i+9)*120+u*60)*z,(18+rd(i+4)*22)*z,'#E5DCC8'))}
  // 도둑이 판 굴
  if(nt>0){const p=ez(P(t,d+.1,e-d+.2)),hx=470,hy=MH(470),ex=302,ey=-96,gx=mixn(hx,ex,p),g2=mixn(hy-6,ey,p);at(X,Y,z,()=>{if(p>0){x.beginPath();curve(MH,-600,600).forEach((q,i)=>i?x.lineTo(q[0],q[1]-4):x.moveTo(q[0],q[1]-4));x.closePath();x.clip();const tw=118;line(`M${hx+34} ${hy-44}L${gx} ${g2}`,INK,tw+12,1);line(`M${hx+34} ${hy-44}L${gx} ${g2}`,'#5E4632',tw,1)}});
   const hands=P(t,h-.2,.4),bk=ez(P(t,h+.9,1.2)),lx=gx+18+bk*215,qx=X+lx*z,qy=Y+mixn(g2+55,MH(lx)+6,Math.min(1,bk*1.6))*z-152*z*.52,on=P(t,d-.4,.4);G(on,()=>pp(qx,qy,z*.52,'#4A5068','#3B3F52',{f:bk>0?1:-1,t,thief:1,lamp:hands>0?0:1,up:hands*(1-P(t,h+.9,.3)),walk:p>0&&p<1||bk>0&&bk<1?.6:0}));
   // 굴로 굴러 내려오는 돌
   at(X,Y,z,()=>{for(let i=0;i<9;i++){const u=P(t,(i===0?o+.2:o2-.3+i*.17),.75);if(u<=0)continue;const a0=262-i*5,b0=-108-(i%3)*18,a1=290+(i%4)*17,b1=-70-(i>>2)*22+((i%4)*-4);stone(mixn(a0,a1,ez(u)),mixn(b0,b1,ez(u))-26*Math.sin(u*Math.PI),14,['#C3C6C9','#B3B8BC','#D0CDC4'][i%3])}})}
  halo('와르르!',X-J(620,280),Y-J(420,440),J(150,130),RED,4,P(t,w-.1,.5)*(1-0)*(t<d-.4?1:0));hn('돌뿐이네!',X+J(620,250),Y-J(520,500),J(120,108),'#F6E3A8',3.2,P(t,e-.1,.6)*(t<o-.2?1:0));hn('또 굴러오네!',X+J(610,220),Y-J(520,500),J(120,108),'#F6E3A8',3.2,P(t,o2-.1,.7)*(t<z0-.2?1:0));hn('에이, 못 하겠다',X+J(590,190),Y-J(520,500),J(112,100),'#F6E3A8',3,P(t,h-.1,.7))}));foot('무덤 속은 알아보기 쉽게 조금 크게 그렸어요',P(t,.8,1))},
6(t,k){const h=k('꼭대기'),s=k('돌을하나'),b=k('봄에'),w=k('겨울에야'),g=k('금관에'),m=k('천마도까지'),n=k('유물이'),X=J(960,540),Y=J(800,800),z=J(1.4,1.18),q=P(t,g-.5,.5),pe=ez(P(t,h+.1,s-h+.2)),ps=ez(P(t,s,b-s+.6));
 Tt(t,'금관을 어떻게 꺼냈을까?',.1,h-.4,NAVY);Tt(t,'꼭대기부터 흙을 걷고',h-.1,s-.4,BRICK);Tt(t,'돌을 하나하나 들어내고',s-.1,b-.4,BRICK);Tt(t,'봄부터 겨울까지 걸렸어요',b-.1,g-.4,TEAL);Tt(t,'유물이 만 점 넘게 나왔어요',g-.1,1e9,RED);
 G(P(t,-.4,.5)*(1-q),()=>clip(()=>{const se=P(t,b-.2,.4)*(P(t,b-.1,w-b+1.3))*3.99,si=Math.floor(se);land(Y,t<b-.2?SKY:['#FBEFF2','#DDF0EA','#FBEEDC','#E6ECF3'][si]);x.fillStyle=t>b&&si===3?'#F4F6F8':GRS;x.fillRect(0,Y,1920,300);line(`M0 ${Y}H1920`,GRS2,6,1);
  tomb(X,Y,z,{t,fall:1,ghost:P(t,h+.2,.5),peel:pe,soil:pe>=1?0:1,peelS:ps,clay:ps>=1?0:1,cap:1,glow:P(t,b-.3,.6),stn:1,room:1});
  // 일하는 사람들
  const wk=(a,b1,f,i)=>pp(a,b1,z*.5,['#E9B9A6','#8FB3D9','#F3D27A'][i],'#6B7080',{f,t:t+i,hair:'#3F4350',up:.35+.25*Math.sin(t*3+i),walk:0});
  G(P(t,.3,.6),()=>{const yy=pe<1?Math.min(-60,-345+345*pe):0;const wx=J(mixn(850,480,ps),mixn(800,285,ps));wk(X-wx,Y-78*z+(1-ps)*J(40,0),1,0);wk(X+wx,Y-78*z+(1-ps)*J(40,0),-1,1)});
  // 철 따라
  const cols=['#F6C1CF','#8FBF72','#E08A3C','#EEF3F7'];G(P(t,b-.2,.5),()=>{at(J(230,104),Y+30,J(1.5,.68),()=>{line('M-16 0C-10 -60 -12 -90 -18 -130L18 -130C14 -90 14 -60 20 0Z',INK,7,1,'#9A6B42');line('M-100 -150C-150 -190 -120 -270 -66 -262C-60 -330 60 -336 72 -266C128 -270 146 -190 98 -152C60 -110 -60 -110 -100 -150Z',INK,8,1,cols[si])});for(let i=0;i<22;i++){const u=(t*.22+rd(i))%1;if(si===1)continue;dot(60+rd(i+7)*J(1800,960)+Math.sin(t+i)*18,170+u*(Y-190),si===3?8:7,si===3?'#fff':cols[si])}halo(['봄','여름','가을','겨울'][si],J(230,120),J(330,430),J(150,120),['#D9566B',TEAL,'#C4672A',BLU][si],3.8,1)});
 }));
 G(q,()=>{const cw=J(720,1000),ch=J(560,370),A=J([530,520],[540,360]),B=J([1390,520],[540,760]);
  pop(P(t,g-.2,.5),A[0],A[1],()=>{card(A[0],A[1],cw,ch,GOLD2,'#FFFBEA',8);crown(J(A[0],330),A[1]+J(92,26),J(.98,.76),{t,glow:.8});write('금관',J(A[0],760),A[1]+J(-182,50),J(110,130),GOLD2,3.2,1)});
  pop(P(t,m-.2,.5),B[0],B[1],()=>{card(B[0],B[1],cw,ch,BRICK,'#FFFDF6',8);const X1=J(B[0],330),Y1=B[1]+J(48,0),w1=J(480,430),h1=J(362,290);box(X1,Y1,w1,h1,10,'#8E6238',INK,7);box(X1,Y1,w1-44,h1-44,6,'#A9794B','#F0D9A8',5);for(let i=0;i<18;i++){const a=i/18*Math.PI*2;dot(X1+Math.cos(a)*(w1/2-12),Y1+Math.sin(a)*(h1/2-12)*1,4,'#F0D9A8')}horse(X1,Y1+J(14,10),J(1.12,.86));write('천마도',J(B[0],760),B[1]+J(-182,50),J(110,130),BRICK,3.2,1)});
  if(!V)halo('만 점 넘게!',J(960,540),J(922,582),J(140,130),RED,5.4,P(t,n+.3,.8))});foot(q>.5?'금관과 천마도는 단순하게 그렸어요':'무덤 속은 알아보기 쉽게 조금 크게 그렸어요',P(t,.8,1))},
7(t,k){const a=k('들어가는길이'),b=k('돌이산더미'),c=k('나무방이'),d=k('금관이돌'),e=k('훔쳐'),n=k('지금은'),g=k('경주에'),f=P(t,n-.5,.5),X=J(960,540),Y=J(820,820),z=J(1.4,1.18);
 Tt(t,'정리해 볼까요?',.1,c-.4,NAVY);Tt(t,'돌 더미에 파묻힌 금관',c-.1,n-.6,RED);
 G(P(t,-.4,.5)*(1-f),()=>clip(()=>{land(Y);x.fillStyle=GRS;x.fillRect(0,Y,1920,300);line(`M0 ${Y}H1920`,GRS2,6,1);tomb(X,Y,z,{t,fall:Math.pow(P(t,c+.3,1.5),1.3),glow:P(t,d,.7)});
  halo('길이 없다',X-J(560,250),J(290,250),J(120,96),BRICK,3.2,P(t,a-.1,.9));halo('돌이 산더미',X+J(540,250),J(290,250),J(120,96),BRICK,3.2,P(t,b-.1,.9));}));
 if(f>0)G(f,()=>{const gw=J(1920,1080),gy=J(640,640),r=x.createLinearGradient(0,0,0,gy);r.addColorStop(0,'#CFE8F7');r.addColorStop(1,'#FFF8E6');x.fillStyle=r;x.fillRect(0,0,gw,gy);x.fillStyle=GRS;x.fillRect(0,gy,gw,520);line(`M0 ${gy}H${gw}`,GRS2,6,1);mound(J(260,120),gy+4,J(.5,.36),'#BBD49B');mound(J(1700,980),gy+4,J(.46,.34),'#BBD49B');
  const mx=J(1060,600),my=gy+J(60,60),ms=J(1.02,.78);mound(mx,my,ms);
  // 지금 들어가는 문
  const dw=J(150,130),dh=J(170,150);box(mx,my-dh/2,dw+70,dh+30,6,'#C9CCD0',INK,8);x.fillStyle='#3B3A40';x.fillRect(mx-dw/2,my-dh,dw,dh);const gl=x.createLinearGradient(0,my-dh,0,my);gl.addColorStop(0,'rgba(255,220,130,.75)');gl.addColorStop(1,'rgba(255,220,130,.15)');x.fillStyle=gl;x.fillRect(mx-dw/2,my-dh,dw,dh);x.strokeStyle=INK;x.lineWidth=7;x.strokeRect(mx-dw/2,my-dh,dw,dh);poly([[mx-dw/2,my],[mx+dw/2,my],[mx+dw*1.1,J(970,1040)],[mx-dw*1.1,J(970,1040)]],'#EBDDBE',null);box(mx,my-dh-J(62,58),J(250,220),J(84,76),12,'#A8693A',INK,7);write('천마총',mx,my-dh-J(36,34),J(80,72),'#fff',2.4,1);
  tree(J(420,1010),gy+J(90,110),J(1.3,.8));tree(J(1690,90),gy+J(110,130),J(1.2,.8));const w=ez(P(t,g-.6,2.6)),py=J(796,850)-w*J(70,60),s=J(1.0,.92)*(1-.14*w);pp(mx-J(340,300)+w*J(150,130),py,s,'#8FB3D9','#4A5068',{t,walk:w<1&&w>0?.8:0,hair:'#9A9DA6'});pp(mx-J(210,170)+w*J(110,86),py+20,s,'#E9B9A6','#7A5C8A',{t:t+.4,walk:w<1&&w>0?.8:0,hair:'#9A9DA6',long:1});pp(mx-J(470,430)+w*J(170,150),py+34,s*.72,'#F3D27A','#4E78B0',{t:t+.8,walk:w<1&&w>0?.8:0});
  write('경주 천마총, 안에도 들어가 보세요',J(960,540),J(130,110),J(126,82),NAVY,J(3,2.2),P(t,n+.1,2))})}};
// 하늘을 달리는 흰 말(천마도를 떠올리게 새로 그림)
const horse=(X,Y,s)=>at(X,Y,s,()=>{const L=(d,w,f)=>line(d,INK,w,1,f);L('M-92 -14C-128 -30 -142 -66 -122 -92C-134 -60 -112 -44 -84 -38Z',6,'#FBF8F0');for(const d of['M-66 20C-92 36 -112 40 -132 62','M-48 24C-52 52 -74 66 -78 90','M50 18C82 24 92 44 120 42','M36 24C48 52 74 58 76 84']){line(d,INK,24,1);line(d,'#FBF8F0',14,1)}L('M-88 -8C-88 -40 -30 -44 10 -38C40 -34 56 -60 76 -84L108 -100L134 -76C138 -66 130 -58 118 -62L104 -60C92 -36 84 6 56 24C20 40 -50 40 -76 24C-88 14 -88 2 -88 -8Z',7,'#FBF8F0');L('M96 -98L98 -120L112 -100Z',5,'#FBF8F0');for(let i=0;i<5;i++)line(`M${84-i*13} ${-92+i*13}C${68-i*13} ${-104+i*11} ${58-i*13} ${-96+i*12} ${50-i*13} ${-84+i*11}`,INK,7,1);dot(112,-82,4.5,INK);for(const[a,b]of[[-150,-10],[150,0],[-20,-86],[20,92]])line(`M${a-16} ${b}C${a-8} ${b-14} ${a+4} ${b-10} ${a+4} ${b}C${a+12} ${b-8} ${a+22} ${b-2} ${a+16} ${b+6}`,'#F0D9A8',6,1)});
const TL={"1":{"base":0.985,"text":"칠판특강오늘의질문입니다천마총금관은왜도둑맞지않았을까요","ct":[1.385,1.545,1.865,2.145,2.665,2.799,2.932,3.225,3.425,3.625,3.825,4.025,4.945,5.312,5.499,5.765,5.979,6.192,6.645,6.885,7.005,7.125,7.245,7.445,7.589,7.733,7.877,8.021],"caps":[[1.305,4.865,"칠판 특강, 오늘의 질문입니다."],[4.865,6.565,"천마총 금관은"],[6.565,9.435,"왜 도둑맞지 않았을까요?"]],"in1":0,"in0":0,"out1":9.565,"out0":8.715},"2":{"base":9.115,"text":"경주에가면동산만한옛무덤이여기저기솟아있습니다천마총도그런무덤입니다높이가십이미터가넘으니아파트사층쯤되지요천구백칠십삼년에이무덤을열어보니금관이그대로있었습니다천오백년가까이아무도손을못댔지요","ct":[9.515,9.882,9.989,10.175,10.415,10.815,10.975,11.135,11.375,11.615,11.775,11.935,12.095,12.415,12.515,12.615,12.715,12.975,13.055,13.215,13.395,13.575,13.755,14.525,15.015,15.235,15.455,15.755,15.875,16.075,16.251,16.427,16.603,16.779,17.555,17.949,18.082,18.375,18.475,18.695,18.775,18.855,19.095,19.255,19.415,19.585,19.895,20.055,20.375,20.615,20.735,20.935,21.175,21.415,22.165,22.589,22.742,22.895,23.049,23.202,23.475,23.595,23.795,23.955,24.062,24.169,24.355,24.435,24.595,24.875,25.065,25.449,25.582,25.875,25.955,26.035,26.195,26.363,26.531,26.699,26.867,27.585,28.149,28.282,28.495,28.735,28.922,29.109,29.185,29.562,29.669,29.855,29.935,30.175,30.415,30.575,30.735],"caps":[[9.435,12.335,"경주에 가면 동산만 한 옛 무덤이"],[12.335,14.445,"여기저기 솟아 있습니다."],[14.445,17.475,"천마총도 그런 무덤입니다."],[17.475,19.505,"높이가 12미터가 넘으니,"],[19.505,22.085,"아파트 4층쯤 되지요."],[22.085,24.985,"1973년에 이 무덤을 열어 보니,"],[24.985,27.505,"금관이 그대로 있었습니다."],[27.505,29.105,"1,500년 가까이"],[29.105,31.799,"아무도 손을 못 댔지요."]],"in1":9.565,"in0":8.715,"out1":31.929,"out0":31.079},"3":{"base":31.479,"text":"옛무덤에는값진물건을함께묻었습니다그래서밤에몰래파가는도둑이많았지요이런짓을도굴이라고합니다들어가는길을내둔무덤은길만찾으면털리기십상이었지요그런데천마총에는들어가는문도길도없습니다","ct":[31.879,32.119,32.319,32.519,32.719,33.169,33.279,33.479,33.612,33.746,34.119,34.199,34.359,34.535,34.711,34.887,35.063,35.909,36.179,36.419,36.819,36.939,37.299,37.419,37.619,37.699,37.819,38.019,38.126,38.232,38.499,38.699,38.899,39.099,39.909,40.119,40.399,40.639,41.039,41.135,41.231,41.327,41.423,41.679,41.892,42.106,42.969,43.199,43.299,43.399,43.579,43.659,43.819,43.979,44.139,44.379,44.619,44.829,45.179,45.419,45.579,45.739,46.059,46.166,46.272,46.459,46.619,46.779,46.939,47.099,47.259,48.019,48.359,48.599,48.999,49.191,49.383,49.575,49.767,49.899,50.159,50.279,50.399,50.759,51.039,51.559,51.759,52.119,52.299,52.479,52.659],"caps":[[31.799,33.089,"옛 무덤에는"],[33.089,35.829,"값진 물건을 함께 묻었습니다."],[35.829,37.939,"그래서 밤에 몰래 파 가는"],[37.939,39.829,"도둑이 많았지요."],[39.829,42.889,"이런 짓을 도굴이라고 합니다."],[42.889,44.749,"들어가는 길을 내 둔 무덤은,"],[44.749,47.939,"길만 찾으면 털리기 십상이었지요."],[47.939,49.819,"그런데 천마총에는"],[49.819,53.694,"들어가는 문도, 길도 없습니다."]],"in1":31.929,"in0":31.079,"out1":53.824,"out0":52.974},"4":{"base":53.374,"text":"어떻게만들었는지볼까요먼저나무로방을짜고금관과귀한물건을넣었습니다그위에냇가의둥근돌을산더미처럼쌓았습니다물이새지않게진흙을바르고흙을높다랗게덮었지요","ct":[53.774,53.88,53.987,54.254,54.414,54.574,54.734,54.894,55.214,55.467,55.72,56.664,57.154,57.594,57.7,57.807,58.074,58.194,58.394,58.727,59.084,59.514,59.754,60.154,60.274,60.554,60.647,60.74,60.874,61.05,61.226,61.402,61.578,62.324,62.694,62.934,63.414,63.547,63.68,63.974,64.094,64.374,64.534,64.854,64.982,65.11,65.238,65.366,65.574,65.742,65.91,66.078,66.246,66.944,67.234,67.394,67.534,67.794,67.954,68.274,68.354,68.434,68.594,68.807,69.02,69.204,69.594,69.954,70.074,70.194,70.314,70.594,70.774,70.954,71.134],"caps":[[53.694,56.584,"어떻게 만들었는지 볼까요?"],[56.584,59.004,"먼저 나무로 방을 짜고,"],[59.004,62.244,"금관과 귀한 물건을 넣었습니다."],[62.244,64.774,"그 위에 냇가의 둥근 돌을"],[64.774,66.864,"산더미처럼 쌓았습니다."],[66.864,69.124,"물이 새지 않게 진흙을 바르고,"],[69.124,72.159,"흙을 높다랗게 덮었지요."]],"in1":53.824,"in0":52.974,"out1":72.289,"out0":71.439},"5":{"base":71.839,"text":"세월이가면나무방이썩어내려앉습니다그러면위에있던돌이와르르쏟아져방을꽉메워버립니다도둑이흙을파고들어가도나오느니돌뿐입니다돌하나를빼면위에서또굴러내려오지요웬만한도둑은손들고돌아갔을것입니다","ct":[72.239,72.346,72.453,72.639,72.999,73.429,73.599,73.839,73.959,74.239,74.319,74.479,74.666,74.853,75.039,75.226,75.413,76.259,76.539,76.779,77.179,77.259,77.419,77.539,77.819,77.939,78.219,78.326,78.433,78.699,78.939,79.179,79.359,79.779,80.139,80.299,80.419,80.619,80.799,80.979,81.159,81.959,82.226,82.333,82.599,82.719,82.919,82.999,83.159,83.379,83.599,83.819,83.979,84.359,84.519,84.679,85.079,85.247,85.415,85.583,85.751,86.439,86.819,86.953,87.086,87.299,87.579,87.849,88.153,88.286,88.579,88.899,88.979,89.139,89.291,89.443,89.595,89.747,90.469,90.853,90.986,91.199,91.413,91.626,91.719,92.106,92.213,92.479,92.579,92.679,92.779,92.959,93.159,93.359,93.559],"caps":[[72.159,73.349,"세월이 가면"],[73.349,76.179,"나무 방이 썩어 내려앉습니다."],[76.179,78.139,"그러면 위에 있던 돌이"],[78.139,79.279,"와르르 쏟아져,"],[79.279,81.879,"방을 꽉 메워 버립니다."],[81.879,83.899,"도둑이 흙을 파고 들어가도,"],[83.899,86.359,"나오느니 돌뿐입니다."],[86.359,87.769,"돌 하나를 빼면,"],[87.769,90.389,"위에서 또 굴러 내려오지요."],[90.389,91.639,"웬만한 도둑은"],[91.639,94.537,"손들고 돌아갔을 것입니다."]],"in1":72.289,"in0":71.439,"out1":94.667,"out0":93.817},"6":{"base":94.217,"text":"그럼조사하는사람들은금관을어떻게꺼냈을까요꼭대기부터흙을걷어내고돌을하나하나들어냈습니다봄에시작한일이겨울에야끝났지요금관에천마도까지유물이만점넘게나왔습니다","ct":[94.617,94.977,95.497,95.597,95.697,95.797,95.977,96.157,96.337,96.517,96.937,97.071,97.204,97.577,97.684,97.791,97.977,98.129,98.281,98.433,98.585,99.767,100.117,100.277,100.437,100.597,100.917,100.997,101.237,101.317,101.477,101.811,102.157,102.517,102.837,102.997,103.157,103.317,103.637,103.811,103.984,104.157,104.331,104.504,105.287,105.617,105.777,105.911,106.044,106.337,106.537,106.697,106.997,107.097,107.197,107.457,107.657,107.857,108.057,108.857,109.277,109.437,109.837,110.061,110.285,110.509,110.733,110.907,111.197,111.357,111.757,111.917,112.157,112.237,112.397,112.557,112.717,112.877,113.037],"caps":[[94.537,96.857,"그럼 조사하는 사람들은"],[96.857,99.687,"금관을 어떻게 꺼냈을까요?"],[99.687,102.077,"꼭대기부터 흙을 걷어 내고,"],[102.077,105.207,"돌을 하나하나 들어냈습니다."],[105.207,106.617,"봄에 시작한 일이"],[106.617,108.777,"겨울에야 끝났지요."],[108.777,110.827,"금관에 천마도까지,"],[110.827,114.154,"유물이 만 점 넘게 나왔습니다."]],"in1":94.667,"in0":93.817,"out1":114.284,"out0":113.434},"7":{"base":113.834,"text":"정리해볼까요천마총에는들어가는길이없고돌이산더미처럼쌓여있었습니다나무방이무너지면서금관이돌더미에파묻혔으니훔쳐갈수가없었지요지금은안을볼수있게꾸며놓았으니경주에가시거든한번들어가보세요","ct":[114.234,114.34,114.447,114.634,114.874,115.114,116.034,116.374,116.534,116.694,116.854,117.174,117.274,117.374,117.474,117.654,117.754,117.974,118.294,118.604,118.854,119.174,119.302,119.43,119.558,119.686,119.894,119.974,120.134,120.334,120.534,120.734,120.934,121.774,122.034,122.194,122.274,122.434,122.626,122.818,123.01,123.202,123.554,123.66,123.767,124.034,124.194,124.274,124.354,124.594,124.786,124.978,125.17,125.362,125.544,125.794,125.954,126.114,126.154,126.354,126.554,126.754,126.954,127.734,128.12,128.307,128.654,128.734,128.974,129.054,129.214,129.334,129.534,129.614,129.774,129.974,130.174,130.374,130.544,130.84,130.947,131.134,131.294,131.454,131.614,131.734,131.974,132.174,132.254,132.334,132.494,132.627,132.76],"caps":[[114.154,115.954,"정리해 볼까요?"],[115.954,118.524,"천마총에는 들어가는 길이 없고,"],[118.524,121.694,"돌이 산더미처럼 쌓여 있었습니다."],[121.694,123.474,"나무 방이 무너지면서"],[123.474,125.464,"금관이 돌 더미에 파묻혔으니,"],[125.464,127.654,"훔쳐 갈 수가 없었지요."],[127.654,130.464,"지금은 안을 볼 수 있게 꾸며 놓았으니,"],[130.464,131.654,"경주에 가시거든"],[131.654,133.478,"한번 들어가 보세요."]],"in1":114.284,"in0":113.434,"out1":1000000000.0,"out0":999999999.15}},END=138.36666666666667,VE=133.878;
function draw(T){x.setTransform(SC,0,0,SC,0,0);x.globalAlpha=1;x.fillStyle='#fff';x.fillRect(0,0,1920,1080);
 const one=(n,dx)=>{const s=TL[n],k=(w,m=1)=>{let i=s.text.indexOf(w);while(--m>0)i=s.text.indexOf(w,i+1);if(i<0)throw Error('no key '+n+w);return s.ct[i]-s.base},t=T-s.base;x.save();x.translate(dx,0);S0[n](t,k);x.restore()};
 for(let n=1;n<=7;n++){const s=TL[n];if(SK&&T>=TL[SK].base-.02&&T<TL[SK].in1){if(n===SK)one(n,0);continue}if(T<s.in0||T>=s.out1)continue;const a=ez(pr(T,s.in0,s.in1)),b=ez(pr(T,s.out0,s.out1));one(n,(V?1080:1920)*(1-a-b))}
 if(CAP)for(let n=1;n<=7;n++)for(const[p,q,m]of TL[n].caps)if(T>=p&&T<q){x.font='700 60px "Noto Sans KR","Noto Sans CJK KR",sans-serif';x.textAlign='center';x.textBaseline='alphabetic';x.lineWidth=14;x.lineJoin='round';x.strokeStyle='#fff';x.strokeText(m,960,1038);x.fillStyle='#1F2329';x.fillText(m,960,1038)}
 const e=pr(T,VE-.1,VE+.5);G(e,()=>{x.fillStyle='#2F5D4A';x.fillRect(0,0,1920,1080)});const q=T-VE;
 if(q>0){write('함께 보면 좋은 강의',960,430,104,'#F5D76E',2.2,P(q,.4,.8));write('삼국 통일 이야기 1주차',960,600,140,'#fff',3.4,P(q,.9,1))}}

let SK=0;// 단추로 건너뛴 장면은 옆으로 미는 움직임 없이 바로 보임
const caps=Object.keys(TL).flatMap(n=>TL[n].caps),scenes=Object.keys(TL).map(n=>TL[n].base);
return{title:'천마총 금관은 왜 도둑맞지 않았을까',caps,scenes,end:VE+.4,set(canvas,scale,cap,tall){V=!!tall;c=canvas;x=c.getContext('2d');SC=scale;CAP=cap},draw,skip(t){SK=0;for(const n in TL)if(Math.abs(TL[n].base-t)<.02&&n>1)SK=+n}};
})();
