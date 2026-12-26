// 칠판 특강 「낡은 배를 다 고쳐도 그 배일까」 그림. draw(시각)이 그 순간의 그림을 그린다.
// 이야기: 플루타르코스 「테세우스전」, 두 번째 배 물음은 홉스
window.BOARD_SHIP=(()=>{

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
// ── 낡은 배 편. V=세로 배치, J(가로값, 세로값)
let V=false;const J=(a,b)=>V?b:a;
const YEL='#F5D76E',W0='#F4F1E8';
const box=(X,Y,w,h,r,fill,col,lw)=>{x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(col){x.strokeStyle=col;x.lineWidth=lw;x.stroke()}};
const mw=(s,size)=>{x.save();x.font=`${size}px Pen,PenL`;const w=x.measureText(s).width;x.restore();return w};
const pop=(p,X,Y,f)=>{if(p<=0)return;const s=.6+.4*ez(p);G(Math.min(1,p*2),()=>{x.save();x.translate(X,Y);x.scale(s,s);x.translate(-X,-Y);f();x.restore()})};
const dot=(X,Y,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};
const halo=(s,X,Y,size,col,w,p)=>{if(p<=0)return;write(s,X,Y,size,'#fff',size*.13,p);write(s,X,Y,size,col,w,p)};
const rd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const SUNC='#F4B63F',GRS='#CFE0B4',GRS2='#A9C587',SKN='#F6D3B8',SHD='#2E3340',OLD='#8E5E3A',NEW='#F2CF8B',SEA='#A9CFE6',SEA2='#6FA6CC',SKY='#E3F0F7';
const card=(X,Y,w,h,col='#E0D6C2',fill='#FFFDF6',lw=6)=>box(X,Y,w,h,28,fill,col,lw);
const foot=(s,p)=>{const z=J(38,40);write(s,J(1900,1066)-mw(s,z),J(956,1028),z,'#7A8090',.7,p,'left')};
const arr=(x0,y0,x1,y1,col,w,p)=>{if(p<=0)return;const a=Math.atan2(y1-y0,x1-x0),X=x0+(x1-x0)*ez(p),Y=y0+(y1-y0)*ez(p),h=w*2.1,q=(b)=>`${X-Math.cos(a+b)*h} ${Y-Math.sin(a+b)*h}`,d=`M${x0} ${y0}L${X} ${Y}M${q(.68)}L${X} ${Y}L${q(-.68)}`;line(d,'#fff',w+12,1);line(d,col,w,1)};
const poly=(a,fill,col,lw)=>{x.beginPath();a.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(col){x.strokeStyle=col;x.lineWidth=lw;x.lineJoin='round';x.stroke()}};
const pl=(a,col,w)=>{if(a.length<2)return;x.save();x.strokeStyle=col;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();a.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();x.restore()};
const cut=(a,p)=>p>=1?a:a.slice(0,Math.max(0,Math.ceil(a.length*p)));
const mixn=(a,b,p)=>a+(b-a)*cl(p);
const sun=(X,Y,r,t,p=1)=>{if(p<=0)return;G(p,()=>{for(let i=0;i<12;i++){const a=i*Math.PI/6+t*.15;line(`M${X+Math.cos(a)*r*1.3} ${Y+Math.sin(a)*r*1.3}L${X+Math.cos(a)*r*1.62} ${Y+Math.sin(a)*r*1.62}`,SUNC,r*.16,1)}dot(X,Y,r+3,INK);dot(X,Y,r-3,SUNC)})};
const man=(X,Y,s,col,o={})=>at(X,Y,s,()=>{const{hat=1,f=1,skirt=0,lean=0}=o;x.scale(f,1);x.rotate(lean);line('M-34 150V176M30 150V176',INK,22,1);line('M-34 150V174M30 150V174','#F4F1E8',12,1);if(skirt){line('M-30 40C-70 80 -84 130 -82 156C-40 172 40 172 82 156C84 130 70 80 30 40Z',INK,7,1,skirt);line('M-34 -34C-46 0 -46 30 -40 48L40 48C46 30 46 0 34 -34Z',INK,7,1,col)}else line('M-36 -36C-58 30 -66 110 -62 154C-30 164 30 164 62 154C66 110 58 30 36 -36Z',INK,7,1,col);line('M34 -20C58 10 70 34 78 56',INK,30,1);line('M34 -20C58 10 70 34 76 52',col,19,1);dot(80,60,11,SKN);line('M-6 -34L10 0L10 60',INK,4,1);dot(0,-74,41,INK);dot(0,-74,35,SKN);if(hat){line('M-74 -96H74',INK,15,1);line('M-32 -98L-26 -152H26L32 -98Z',INK,7,1,'#3F4350');line('M-70 -96H70','#3F4350',7,1)}else{line('M-37 -74C-42 -122 42 -122 37 -74C24 -98 -20 -100 -37 -74Z',INK,6,1,'#3F4350');dot(-30,-66,13,'#3F4350')}dot(12,-74,4.5,INK);dot(28,-74,4.5,INK);line('M12 -56C18 -51 24 -51 28 -56',INK,4,1)});
const house=(X,Y,s)=>at(X,Y,s,()=>{box(0,34,560,40,8,'#A9A59C',INK,7);box(0,-50,480,140,2,'#FBF5E6',INK,7);for(const a of[-236,-78,78,236])box(a,-50,22,140,2,'#A8693A',INK,6);for(const c of[-157,0,157]){x.fillStyle='#F1E8D4';x.fillRect(c-54,-106,108,122);line(`M${c-54} -106H${c+54}V16H${c-54}ZM${c} -106V16M${c-54} -66H${c+54}M${c-54} -26H${c+54}`,'#A8693A',6,1)}line('M-340 -106C-300 -180 -220 -232 -150 -240L150 -240C220 -232 300 -180 340 -106C300 -84 -300 -84 -340 -106Z',INK,8,1,'#D9B95E');for(let i=0;i<9;i++)line(`M${-230+i*58} ${-150+Math.abs(i-4)*4}l14 34`,'#B08F3C',5,1)});
const tree=(X,Y,s)=>at(X,Y,s,()=>{line('M-16 0C-10 -60 -12 -90 -18 -130L18 -130C14 -90 14 -60 20 0Z',INK,7,1,'#9A6B42');line('M-100 -150C-150 -190 -120 -270 -66 -262C-60 -330 60 -336 72 -266C128 -270 146 -190 98 -152C60 -110 -60 -110 -100 -150Z',INK,8,1,'#86B06A');line('M-50 -200C-40 -216 -20 -216 -10 -204M30 -236C44 -248 62 -244 68 -230','#6A9450',6,1)});
// ── 테세우스의 배: 널빤지 한 장 한 장을 따로 그림. 뱃머리가 오른쪽
const SX=u=>-420+840*u,ST=u=>-8-92*Math.pow(2*u-1,4),SB=u=>112-176*Math.pow(Math.abs(2*u-1),4);
const BD=[];for(let r=0;r<4;r++){const b=r%2?[0,1/12,3/12,5/12,7/12,9/12,11/12,1]:[0,1/6,2/6,3/6,4/6,5/6,1];for(let i=0;i+1<b.length;i++)BD.push([r,b[i],b[i+1]])}
const NB=BD.length;
const BC=BD.map(([r,a,b])=>{const u=(a+b)/2;return[SX(u),ST(u)+(SB(u)-ST(u))*(r+.5)/4]});
// 갈아 끼우는 차례: 눈에 잘 띄는 가운데 것부터
const FIRST=[9,16,22],ORD=[...FIRST,...[...Array(NB).keys()].filter(i=>!FIRST.includes(i)).sort((a,b)=>rd(a+5)-rd(b+5))],RANK=[];ORD.forEach((b,i)=>RANK[b]=i);
const hexm=(a,b,p)=>{const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=f(a),B=f(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*cl(p)))+')'};
const board=(i,col,o={})=>{const[r,a,b]=BD[i],{dx=0,dy=0,rot=0,al=1,rotn=0,edge=INK}=o;if(al<=0)return;const T=[],B=[];for(let q=0;q<=6;q++){const u=a+(b-a)*q/6,h=SB(u)-ST(u);T.push([SX(u),ST(u)+h*r/4]);B.unshift([SX(u),ST(u)+h*(r+1)/4])}
 x.save();x.globalAlpha*=al;x.translate(BC[i][0]+dx,BC[i][1]+dy);x.rotate(rot);x.translate(-BC[i][0],-BC[i][1]);poly([...T,...B],col,edge,5);const m=j=>[(T[j][0]),(T[j][1]*.55+B[6-j][1]*.45)];x.globalAlpha*=.3;pl([m(1),m(2),m(3)],INK,3);pl([[m(4)[0],m(4)[1]+4],[m(5)[0],m(5)[1]+4]],INK,3);x.globalAlpha/=.3;if(rotn>0){x.beginPath();[...T,...B].forEach((q,j)=>j?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.clip();x.globalAlpha*=rotn;const[c,d]=BC[i];for(const[e,f,g]of[[-38,-3,8],[-14,6,10],[14,-5,7],[36,4,9]])dot(c+e,d+f,g,'#4A4A2C')}x.restore()};
// c: 널빤지마다 [색, 옮긴 자리…]를 돌려주는 함수, trim: 뱃머리·돛대 색, keel: 바탕 뼈대
const ship=(X,Y,s,o={})=>at(X,Y,s,()=>{const{c=()=>[NEW],trim=NEW,sail=1,oar=0,t=0,crew=0,keel=1,body=1}=o;
 G(body,()=>{line('M0 0V-372',INK,24,1);line('M0 0V-370',trim,13,1);
  if(sail>0){line('M-190 -330H190',INK,18,1);line('M-190 -330H190',trim,8,1);const q=ez(sail),y=-330+ (252*q),w=26*q+Math.sin(t*1.3)*6*q;line(`M-178 -324C${-178+w} ${(y-330)/2} ${-178+w} ${(y-330)/2} -168 ${y}Q0 ${y+34*q} 168 ${y}C${178+w} ${(y-330)/2} ${178+w} ${(y-330)/2} 178 -324Z`,INK,7,1,'#FFF9EA');for(const a of[-90,0,90])line(`M${a} -322C${a+w*.8} ${(y-330)/2} ${a+w*.8} ${(y-330)/2} ${a*.95} ${y+(34-Math.abs(a)*.12)*q*.8}`,'#E2D3AE',5,1)}
  // 고물은 높이 말려 올라가고 뱃머리는 곧게
  line('M-404 -84C-452 -150 -440 -226 -372 -222',INK,30,1);line('M-404 -84C-452 -150 -440 -226 -372 -222',trim,18,1);line('M404 -84C432 -112 440 -140 440 -168',INK,30,1);line('M404 -84C432 -112 440 -140 440 -168',trim,18,1);
  if(crew>0)for(let i=0;i<7;i++){const a=-270+i*78+(i>2?70:0);if(i==6)continue;G(cl(crew*7-i),()=>{line(`M${a-20} 0C${a-22} -40 ${a+22} -40 ${a+20} 0Z`,INK,6,1,['#E9B9A6','#8FB3D9','#F3D27A','#B9D6A0','#E9B9A6','#C9B3DC'][i]);dot(a,-58,25,INK);dot(a,-58,20,SKN);line(`M${a-20} -60C${a-22} -90 ${a+22} -90 ${a+20} -60C${a+8} -74 ${a-8} -74 ${a-20} -60Z`,INK,4,1,'#4A3A30');dot(a+6,-57,3,INK);dot(a+15,-57,3,INK)})}});
 // 널빤지가 빠진 자리로 보이는 속
 if(keel>0)G(keel,()=>{const T=[],B=[];for(let q=0;q<=30;q++){const u=q/30;T.push([SX(u),ST(u)]);B.unshift([SX(u),SB(u)])}poly([...T,...B],'#4B4038',INK,9);for(let q=1;q<12;q++){const u=q/12;line(`M${SX(u)} ${ST(u)+6}V${SB(u)-6}`,'#7B6A58',7,1)}});
 const late=[];for(let i=0;i<NB;i++){const v=c(i);if(!v)continue;if(v[1]&&(v[1].dx||v[1].dy))late.push([i,v]);else board(i,v[0],v[1])}for(const[i,v]of late)board(i,v[0],v[1]);
 G(body,()=>{const e=BC[23];dot(338,-22,17,INK);dot(338,-22,13,'#fff');dot(341,-22,6,INK);
  if(oar>0)G(oar,()=>{for(let i=0;i<15;i++){const a=-300+i*40,b=Math.sin(t*2.2)*26;const ex=a-62+b,ey=86-Math.max(0,Math.cos(t*2.2))*26;line(`M${a} 6L${ex} ${ey}`,INK,11,1);line(`M${a} 6L${ex} ${ey}`,'#E3BC86',5,1);line(`M${ex+10} ${ey-14}L${ex} ${ey}`,INK,18,1);line(`M${ex+10} ${ey-14}L${ex} ${ey}`,'#E3BC86',10,1)}})})});
// 떼어 낸 널빤지 더미. n: 몇 장째까지 쌓였나
const PQ=k=>[(k%4-1.5)*128+(Math.floor(k/4)%2?22:0)+(rd(k)-.5)*12,-Math.floor(k/4)*24];
const pile=(X,Y,s,f)=>at(X,Y,s,()=>{for(let k=0;k<NB;k++){const a=typeof f==='number'?cl(f-k):f(k);if(a<=0)continue;G(a,()=>{const[p,q]=PQ(k);box(p,q,120,23,4,OLD,INK,5);line(`M${p-40} ${q-2}H${p-4}M${p+12} ${q+3}H${p+44}`,'#5F3C22',3,1);if(k%3===0){dot(p+30,q-3,5,'#4A4A2C');dot(p-22,q+3,4,'#4A4A2C')}})}});
const wave=(X0,X1,Y,t,col,w=7,h=9,d=60)=>{const a=[];for(let X=X0;X<=X1;X+=10)a.push([X,Y+Math.sin((X+t*46)/d)*h]);pl(a,col,w)};
const sea=(X0,X1,Y0,Y1,t,al=1)=>{G(al,()=>{const a=[[X0,Y1]];for(let X=X0;X<=X1;X+=10)a.push([X,Y0+Math.sin((X+t*46)/60)*9]);a.push([X1,Y1]);poly(a,SEA)});wave(X0,X1,Y0,t,SEA2)};
// 옛 그리스 사람. up: 팔을 든 정도
const gr=(X,Y,s,col,o={})=>at(X,Y,s,()=>{const{f=1,up=0,t=0,hair='#4A3A30',beard=0}=o;x.scale(f,1);line('M-20 84V150M20 84V150',INK,24,1);line('M-20 84V148M20 84V148',SKN,14,1);line('M-34 152H-10M8 152H34',INK,16,1);line('M-36 -36C-46 10 -54 60 -56 96C-20 108 20 108 56 96C54 60 46 10 36 -36Z',INK,7,1,col);line('M-46 26H46','#fff',7,1);line('M-30 -34C-10 0 10 20 44 40',INK,3.5,.9);const w=Math.sin(t*5)*.16*up;x.save();x.translate(34,-22);x.rotate(-1.8*up+w);line('M0 0C20 24 30 42 34 66',INK,27,1);line('M0 0C20 24 30 42 34 64',SKN,16,1);x.restore();dot(0,-74,41,INK);dot(0,-74,35,SKN);if(beard)line('M-30 -66C-28 -28 28 -28 32 -64C20 -52 -12 -50 -30 -66Z',INK,4,1,hair);line('M-38 -70C-46 -126 46 -126 38 -72C28 -98 -16 -98 -38 -70Z',INK,6,1,hair);for(const a of[-26,-8,10,26])dot(a,-106+Math.abs(a)*.25,11,hair);dot(12,-74,4.5,INK);dot(28,-74,4.5,INK);line(beard?'M14 -56H26':'M12 -57C18 -51 24 -51 28 -57',INK,4,1)});
// 기둥 있는 흰 집
const temple=(X,Y,s)=>at(X,Y,s,()=>{box(0,8,400,24,3,'#E7E2D6',INK,6);box(0,-14,370,22,3,'#F4F0E6',INK,6);for(let i=0;i<6;i++)box(-150+i*60,-92,26,136,3,'#FBF8F0',INK,6);box(0,-172,380,26,3,'#F4F0E6',INK,6);poly([[-204,-186],[204,-186],[0,-262]],'#FBF8F0',INK,7)});
const props=(X,Y,s)=>at(X,Y,s,()=>{for(const a of[-220,0,220]){line(`M${a-46} 190L${a} 104L${a+46} 190M${a-30} 160H${a+30}`,INK,24,1);line(`M${a-46} 188L${a} 106L${a+46} 188M${a-30} 160H${a+30}`,'#C9A06B',13,1)}});
// 호미. hc 자루 색, wear 날이 닳은 정도, nb 새 날
const homi=(X,Y,s,o={})=>at(X,Y,s,()=>{const{hd=1,hc=OLD,hx=0,hy=0,hr=0,crack=0,wear=0,nb=0,bd=1,by=0}=o;
 G(bd,()=>{x.save();x.translate(0,by);const k=1-wear*.42,col=nb?'#C9D1DA':'#8B8078';line('M60 -120C-20 -124 -96 -112 -110 -40',INK,27,1);line('M60 -120C-20 -124 -96 -112 -110 -40',nb?'#AEB7C2':'#7C726A',15,1);x.save();x.translate(-110,-40);x.scale(.55+.45*k,k);line('M-78 0C-30 -16 40 -16 82 4C70 80 20 170 -44 226C-72 150 -92 70 -78 0Z',INK,8/k,1,col);line('M-8 12C-10 80 -22 140 -38 186',nb?'#F2F6FA':'#6C625B',6,1);x.restore();if(!nb)for(const[a,b]of[[-140,20],[-100,50],[-130,70]])dot(a,b*k-20,7,'#A9714A');x.restore()});
 G(hd,()=>{x.save();x.translate(hx,hy);x.translate(210,-120);x.rotate(hr);x.translate(-210,120);line('M66 -120H356',INK,62,1);line('M66 -120H356',hc,48,1);line('M110 -128H190M220 -112H310M150 -106H180','#00000033',5,1);box(58,-120,22,56,5,'#8E949B',INK,6);if(crack>0)G(crack,()=>line('M196 -152L214 -130L202 -116L222 -88',INK,9,1));x.restore()})});
const bal=(X,Y,w,h,s,z,col,p,side)=>pop(p,X,Y,()=>{line(`M${X+side*w*.18} ${Y+h*.4}L${X+side*w*.3} ${Y+h*.5+46}L${X+side*w*.36} ${Y+h*.4}Z`,INK,7,1,'#fff');box(X,Y,w,h,34,'#fff',INK,7);x.fillStyle='#fff';x.fillRect(X+side*w*.18+(side<0?-w*.17:5),Y+h*.5-12,w*.17-4,9);write(s,X,Y+z*.32,z,col,z*.027,1)});
const Tt=(t,q,p0,p1,c)=>write(q,J(960,540),J(118,102),J(118,104),c,2.9,P(t,p0,1.3)*(1-P(t,p1,.25)));
const gnd=(gy,sky=SKY,g=GRS,gl=GRS2)=>{const gx=J(40,14),gw=J(1840,1052),y0=J(160,160),y1=J(890,960);x.fillStyle=sky;x.fillRect(gx,y0,gw,gy-y0);x.fillStyle=g;x.fillRect(gx,gy,gw,y1-gy);line(`M${gx} ${gy}H${gx+gw}`,gl,6,1)};
const S0={
1(t,k){const a=k('낡은배를');
 const sh=(X,Y,s)=>G(P(t,a+.6,.9),()=>ship(X,Y,s,{c:i=>[RANK[i]<13?NEW:OLD],trim:'#D9B077',t}));
 if(!V){x.fillStyle='#7A4A26';x.fillRect(150,70,1620,860);x.fillStyle='#8C5830';x.fillRect(158,78,1604,844);x.fillStyle='#2F5D4A';x.fillRect(190,110,1540,780);x.fillStyle=W0;x.fillRect(1300,886,120,14);x.fillStyle='#F2C94C';x.fillRect(1440,886,70,14);
  write('모두 대학교 칠판 특강',960,225,104,YEL,2.2,P(t,-.2,1.6));line('M650 259C820 251 1100 253 1274 257',YEL,5,P(t,1.4,.4));write('낡은 배를 다 고쳐도 그 배일까?',960,425,146,'#fff',3.8,P(t,a-.2,2.2));sh(960,760,.74)}
 else{x.fillStyle='#7A4A26';x.fillRect(20,30,1040,960);x.fillStyle='#8C5830';x.fillRect(28,38,1024,944);x.fillStyle='#2F5D4A';x.fillRect(56,66,968,888);x.fillStyle=W0;x.fillRect(660,950,130,16);x.fillStyle='#F2C94C';x.fillRect(810,950,76,16);
  write('모두 대학교 칠판 특강',540,185,108,YEL,2.2,P(t,-.2,1.6));line('M220 221C400 213 680 215 864 219',YEL,5,P(t,1.4,.4));write('낡은 배를 다 고쳐도',540,365,142,'#fff',3.8,P(t,a-.2,1.2));write('그 배일까?',540,515,150,'#fff',3.8,P(t,a+1.1,.9));sh(540,830,.72)}},
2(t,k){const h=k('영웅'),m=k('먼섬에'),b=k('배에태우고'),r=k('돌아왔다고'),a=k('아테네'),d=k('두고두고'),X0=J(40,14),X1=J(1880,1066),WY=J(640,650),s=J(.74,.56);
 Tt(t,'옛 그리스의 영웅 테세우스',.1,m-.4,NAVY);Tt(t,'먼 섬에서 젊은이들을 구해',m-.1,b+.6,BRICK);Tt(t,'배에 태우고 돌아왔지요',b+.9,a-.4,BRICK);Tt(t,'두고두고 아낀 배',a-.1,1e9,TEAL);
 G(P(t,-.4,.5),()=>{x.save();x.beginPath();x.rect(X0,J(160,160),X1-X0,J(730,800));x.clip();x.fillStyle=SKY;x.fillRect(X0,160,X1-X0,WY-150);sun(J(960,540),J(270,240),J(46,42),t);
  const go=ez(P(t,b-.3,a-b+.2)),cam=go;
  // 먼 섬
  at(J(250,150)-cam*J(420,330),WY+J(24,20),J(1.15,.82),()=>{line('M-260 20C-200 -90 -150 -190 -70 -170C-20 -250 70 -220 100 -140C170 -130 210 -60 260 20Z',INK,8,1,'#B9C48E');line('M-150 -90C-120 -120 -100 -120 -80 -96M20 -140C50 -160 70 -150 84 -124','#8FA065',7,1);box(20,-56,120,70,4,'#EFE4CC',INK,6);poly([[-52,-90],[92,-90],[20,-134]],'#D98E5F',INK,6)});
  // 아테네 항구
  const hx=J(1610,880)+(1-cam)*J(520,420);
  at(hx,WY,1,()=>{const q=J(1,.74);x.scale(q,q);line('M-230 60L-196 -30L420 -30L420 330L-230 330Z',INK,8,1,'#E8D9B5');temple(70,-46,.92)});
  const sx=mixn(J(720,560),J(1010,392),go),bob=Math.sin(t*1.4)*5,sy=WY-J(52,40)+bob;
  const cr=P(t,m+.6,1.6);ship(sx,sy,s,{c:()=>[OLD],trim:'#A9774A',t,oar:1-P(t,a-.6,.5),crew:Math.max(cr,.142),sail:1});
  sea(X0,X1,WY,J(890,960),t,.93);wave(X0,X1,WY+J(80,90),t*.8+3,'#8DBCDB',5,7,70);wave(X0,X1,WY+J(150,190),t*.7+8,'#8DBCDB',5,7,80);
  if(cam>.3)at(hx,WY,1,()=>{const q=J(1,.74);x.scale(q,q);line('M-230 60L-196 -26L420 -26L420 330L-230 330Z',INK,8,cam>.3?1:0,'#E8D9B5');line('M-150 40H-40M20 90H160M-120 150H20M120 200H260','#CDB98C',6,1);const w=P(t,a-1.2,.6);[[-96,'#F4F0E6',1],[24,'#8FB3D9',0],[140,'#E9B9A6',1]].forEach(([e,c,bd],i)=>gr(e,-150-(i%2)*6+20,.86,c,{f:-1,up:w,t:t+i*.7,beard:i==2}))});
  x.restore();
  halo('먼 섬',J(250,170)-cam*J(420,330),WY-J(262,206),J(92,82),INK,2.5,P(t,m,.6)*(cam<.5?1:0));halo('아테네',J(1680,900),WY-J(338,262),J(110,92),INK,2.8,P(t,a-.7,.7));
  if(t>d-.2)for(let i=0;i<3;i++)G(P(t,d-.1+i*.3,.5),()=>at(sx+J(-300,-230)+i*J(-40,-30),sy-J(200,170)-i*J(56,46),J(.9,.75)*(1-i*.18),()=>line('M0 20C-46 -14 -30 -52 0 -28C30 -52 46 -14 0 20Z',INK,7,1,'#E8697A')))});
 foot('배 모양은 옛 그리스 그림을 본떠 단순하게 그렸어요',P(t,h+.6,1))},
3(t,k){const r1=k('썩은널빤지'),n1=k('새널빤지'),y1=k('한해에'),y2=k('이듬해에'),l=k('그렇게오래'),e=k('한장도남지'),q=k('자이배는'),q2=k('테세우스가'),X=J(780,540),Y=J(570,520),s=J(1.02,.9),gy=J(720,672),PX=J(1590,540),PY=J(800,890),ps=J(.92,.9);
 const tm=i=>{const j=RANK[i];return j===0?[r1+.5,n1-.1]:j===1?[y1-.1,y1+.6]:j===2?[y2-.1,y2+.6]:(()=>{const a=l-.1+(j-3)*(e-l-.5)/(NB-4);return[a,a+.45]})()};
 Tt(t,'나무는 세월이 가면 썩지요',.1,r1-.4,NAVY);Tt(t,'썩은 것은 떼고, 새것을 대고',r1-.1,y1-.4,BRICK);Tt(t,'한 해에 한 장씩',y1-.1,l-.35,BRICK);Tt(t,'처음 널빤지는 한 장도 없어요',l,q-.4,RED);Tt(t,'이 배는 그 배일까?',q-.1,1e9,NAVY);
 G(P(t,-.4,.5),()=>{gnd(gy);props(X,Y,s);
  let n=0;for(let j=0;j<NB;j++){const a=tm(ORD[j])[0];n+=P(t,a+.35,.3)}pile(PX,PY,ps,n);
  ship(X,Y,s,{t,trim:hexm('#A9774A',NEW,P(t,l,e-l)),c:i=>{const[a,b]=tm(i),w=Math.max(.0,P(t,.8+rd(i)*1.6,.8)),first=RANK[i]<3;
   if(t<a)return[hexm(OLD,'#6B5034',first?w:w*.35),{rotn:first?w:RANK[i]<14?w*.7:0}];
   if(t<a+.62&&t<b){const p=ez(P(t,a,.6)),j=RANK[i],[px,py]=PQ(j);return['#6B5034',{rotn:1,dx:((PX+px*ps-X)/s-BC[i][0])*p,dy:((PY+py*ps-Y)/s-BC[i][1])*p-90*Math.sin(p*Math.PI),rot:.3*Math.sin(p*Math.PI),al:1-P(t,a+.45,.17)}]}
   if(t<b)return null;const p=ez(P(t,b,.4));return[NEW,{dy:-(1-p)*110,al:Math.min(1,p*2)}]}});
  const lg=P(t,r1+.2,.5),LY=J(262,232),L=(a,c,w,p)=>G(p,()=>{box(a,LY-J(18,18),J(96,76),J(36,32),4,c,INK,6);write(w,a+J(70,54),LY+J(4,0),J(76,68),INK,2,1,'left')});
  if(!V){L(1440,OLD,'처음 널빤지',lg);at(0,84,1,()=>L(1440,NEW,'새 널빤지',P(t,n1,.5)))}else{const f=1;L(86,OLD,'처음 것',lg);at(0,66,1,()=>L(86,NEW,'새것',P(t,n1,.5)))}
  halo('?',J(1590,975),J(620,345),J(330,200),RED,J(8,6),P(t,q2-.1,.7));halo('떼어 낸 널빤지',PX,PY+J(66,54),J(76,66),INK,2.1,P(t,l+.3,.6)*(V?0:1))})},
4(t,k){const a=k('맞다는'),a1=k('모양도'),a2=k('늘그'),a3=k('그배가아니면'),b=k('아니라는'),b1=k('테세우스가'),b2=k('한장도'),b3=k('어떻게'),c=k('2천년이'.replace('2천','이천')),d=k('결판'),gy=J(700,740),f=P(t,c-.5,.5);
 Tt(t,'사람들 말이 둘로 갈렸어요',.1,a-.4,NAVY);Tt(t,'"그 배가 맞지!"',a-.1,b-.4,BLU);Tt(t,'"그 배가 아니지!"',b-.1,c-.45,BRICK);Tt(t,'아직도 결판이 안 났어요',c,1e9,NAVY);
 G(P(t,-.4,.5)*(1-f),()=>{gnd(gy);const s=J(.82,.6),X=J(960,540),Y=J(520,560);props(X,Y,s);ship(X,Y,s,{t});
  const on=(z,o)=>t<a-.2||t>=c-.4?1:o?1:.38,L=t<b-.3,ya=J(668,790),z=J(1.18,.92);
  G(on(0,L),()=>{gr(J(190,120),ya,z,'#8FB3D9',{f:1,up:P(t,a3-.1,.3)*(1-P(t,b-.5,.3)),t});gr(J(350,266),ya+J(34,26),z,'#F4F0E6',{f:1,beard:1,hair:'#8E8E92'});halo('맞다',J(270,193),ya+J(-190,-160),J(130,108),BLU,3.6,P(t,.6,.6))});
  G(on(1,!L||t<a-.2),()=>{gr(J(1730,960),ya,z,'#E9B9A6',{f:-1,up:P(t,b3-.1,.3)*(1-P(t,c-.7,.3)),t});gr(J(1570,814),ya+J(34,26),z,'#F3D27A',{f:-1,hair:'#6B4A30',beard:1});halo('아니다',J(1650,887),ya+J(-190,-160),J(130,108),BRICK,3.6,P(t,1.1,.6))});
  bal(J(320,300),J(270,262),J(500,520),J(150,124),'모양도 그대로',J(112,96),BLU,P(t,a1-.1,.4)*(1-P(t,b-.4,.3)),-1);
  G(1-P(t,b-.4,.3),()=>halo('늘 그 자리에 있었다',J(1500,812),J(300,290),J(104,74),BLU,J(2.8,2.2),P(t,a2-.1,.8)));
  const bp=P(t,b1-.1,.4)*(1-P(t,c-.5,.3));if(V)bal(720,262,660,124,'밟던 널빤지가 한 장도 없다',72,BRICK,bp,1);else pop(bp,1520,270,()=>{bal(1520,270,620,220,'',10,BRICK,1,1);write('밟던 널빤지가',1520,258,104,BRICK,2.8,1);write('한 장도 없다',1520,352,104,BRICK,2.8,1)})});
 // 저울: 흔들리다 가운데에 멈춤
 G(f,()=>{const X=J(960,540),Y=J(300,300),W=J(520,340),an=Math.sin((t-c)*2.6)*.09*Math.exp(-(t-c)*.8),dy=J(300,300);line(`M${X} ${Y}V${J(800,850)}`,INK,34,1);line(`M${X} ${Y}V${J(800,850)}`,'#C9A06B',20,1);box(X,J(820,880),J(380,320),46,14,'#A8693A',INK,8);const ex=Math.cos(an)*W,ey=Math.sin(an)*W;line(`M${X-ex} ${Y-ey}L${X+ex} ${Y+ey}`,INK,32,1);line(`M${X-ex} ${Y-ey}L${X+ex} ${Y+ey}`,'#C9A06B',18,1);dot(X,Y,26,INK);dot(X,Y,18,YEL);
  for(const[g,w,col]of[[-1,'맞다',BLU],[1,'아니다',BRICK]]){const px=X+g*ex,py=Y+g*ey,r=J(230,180);line(`M${px} ${py}L${px-r} ${py+dy}M${px} ${py}L${px+r} ${py+dy}`,INK,6,1);line(`M${px-r-14} ${py+dy}H${px+r+14}C${px+r-30} ${py+dy+80} ${px-r+30} ${py+dy+80} ${px-r-14} ${py+dy}Z`,INK,8,1,'#EBD9B2');write(w,px,py+dy-J(24,22),J(150,124),col,4,1)}
  halo('2천 년',X,J(262,262),J(130,116),RED,3.8,P(t,c,.7))})},
5(t,k){const w=k('한술'),o=k('떼어낸'),h=k('버리지'),g=k('다시배'),e=k('어떻게'),a=k('고쳐가며'),b=k('헌널빤지로'),q=k('둘가운데'),q2=k('진짜'),s=J(.96,.58),A=J([500,560],[680,400]),B=J([1420,560],[680,798]);
 Tt(t,'영국 철학자 홉스',.1,o-.4,NAVY);Tt(t,'헌 널빤지를 모았다가',o-.1,g-.4,BRICK);Tt(t,'다시 배를 짜 맞추면?',g-.1,a-.4,BRICK);Tt(t,'배가 두 척이 됐어요',a-.1,q-.4,TEAL);Tt(t,'어느 쪽이 진짜일까?',q-.1,1e9,RED);
 G(P(t,-.4,.5),()=>{if(!V)gnd(724);else{gnd(500);x.fillStyle=SKY;x.fillRect(14,560,1052,340);x.fillStyle=GRS;x.fillRect(14,906,1052,54);line('M14 906H1066',GRS2,6,1);x.fillStyle='#fff';x.fillRect(14,548,1052,14)}
  props(A[0],A[1],s);ship(A[0],A[1],s,{t});
  const nt=P(t,g-.1,.5),px=B[0],py=J(868,944),ps=J(1.02,.74),D=Math.max(1.6,a-g-1),tt=j=>g+j*(D-.7)/(NB-1);
  // 그 배 하나로는 성에 안 차는 홉스: 이름과 때만 적음
  G(P(t,.4,.4)*(1-P(t,o-.5,.3)),()=>{card(px,J(430,730),J(660,620),J(250,220),NAVY,'#F4F7FC',8);write('홉스',px,J(442,730),J(150,130),NAVY,4,P(t,.6,.6));write('1600년대 영국 사람',px,J(526,810),J(80,72),INK,2.2,P(t,1.2,.9))});
  G(P(t,g-.3,.4),()=>props(B[0],B[1],s));
  pile(px,py,ps,j=>P(t,o-.2+j*.05,.3)*(t<tt(j)?1:0));
  if(t>g-.2){const done=P(t,g+D-.5,.6);ship(B[0],B[1],s,{t,trim:'#A9774A',keel:P(t,g-.3,.4),body:done,sail:done,c:i=>{const j=NB-1-RANK[i],p=ez(P(t,tt(NB-1-j>=0?j:0),.7));const J0=j;if(t<tt(J0))return null;const[a1,b1]=PQ(J0);return[OLD,{rotn:RANK[i]%3===0?.8:0,dx:p>=1?0:((px+a1*ps-B[0])/s-BC[i][0])*(1-p),dy:p>=1?0:((py+b1*ps-B[1])/s-BC[i][1])*(1-p)-100*Math.sin(p*Math.PI),rot:.4*Math.sin(p*Math.PI)}]}})}
  if(!V){halo('고쳐 온 배',A[0],840,112,BRICK,3,P(t,a-.1,.8));halo('헌 널빤지로 만든 배',B[0],840,112,BRICK,3,P(t,b-.1,.9))}else{halo('고쳐 온 배',222,430,88,BRICK,2.6,P(t,a-.1,.8));halo('헌 널빤지로',222,780,84,BRICK,2.5,P(t,b-.1,.7));halo('만든 배',222,868,84,BRICK,2.5,P(t,b+.5,.4))}
  halo('?',A[0]+J(330,318),J(330,300),J(230,190),RED,6,P(t,q,.5));halo('?',B[0]+J(330,318),J(330,698),J(230,190),RED,6,P(t,q+.3,.5))})},
6(t,k){const h=k('할머니때부터'),r=k('자루가부러'),r2=k('새로끼우고'),d=k('날이다'),s1=k('대장간'),s2=k('새로맞췄'),c=k('자루도날도'),g=k('할머니호미라고'),q=k('왜아직도'),gy=J(720,700),X=J(700,470),Y=J(520,520),s=J(1.35,1.12);
 Tt(t,'우리네 살림에도 있지요',.1,h-.4,NAVY);Tt(t,'할머니 때부터 쓰던 호미',h-.1,r-.4,BRICK);Tt(t,'자루가 부러지면 새 자루',r-.1,d-.4,BRICK);Tt(t,'날이 닳으면 새 날',d-.1,c-.4,BRICK);Tt(t,'다 바뀌었는데도',c-.1,g-.4,TEAL);Tt(t,'그래도 할머니 호미',g-.1,q-.3,TEAL);Tt(t,'왜 아직도 할머니 호미일까?',q,1e9,RED);
 G(P(t,-.4,.5),()=>{gnd(gy,'#FBF6E6','#C99F72','#A97F54');for(let i=0;i<J(9,6);i++)at(J(130,110)+i*J(208,172),gy+J(100,130)+(i%2)*J(20,26),J(.85,.8),()=>{line('M0 40C-8 0 -50 -20 -62 -56C-20 -54 -4 -26 0 6C4 -36 24 -66 62 -66C54 -24 20 -4 0 40Z',INK,7,1,'#86B96A')});
  const cp=ez(P(t,c-.3,.7)),X2=mixn(X,J(1330,560),cp),Y2=mixn(Y,J(520,560),cp),z=mixn(s,J(1.12,.96),cp);
  // 처음 호미(나중에 옆에 흐리게)
  G(cp*(V?0:.55),()=>{homi(480,500,1,{hc:OLD,wear:0});halo('처음 호미',500,300,84,INK,2.3,1)});if(!V)arr(830,560,980,560,ORG,14,P(t,c+.2,.5));
  const oh=1-P(t,r+1.1,.4),nh=P(t,r2-.2,.5),ob=1-P(t,s1-.1,.4),nb=P(t,s2-.5,.5);
  homi(X2,Y2,z,{hc:OLD,hd:oh,crack:P(t,r+.4,.2),hx:P(t,r+.9,.6)*70,hy:ez(P(t,r+.9,.6))*160,hr:P(t,r+.9,.6)*.4,wear:P(t,d,.9),bd:ob});
  if(nb>0)homi(X2,Y2,z,{hd:0,nb:1,bd:nb,by:-(1-ez(nb))*150});
  if(nh>0)homi(X2,Y2,z,{hc:NEW,hd:nh,hx:(1-ez(nh))*220,bd:0});
  if(t>s2-.1&&t<s2+1.2)for(let i=0;i<9;i++){const u=(t-s2+.1)/1.2,a=i*.7;G(1-u,()=>line(`M${X2-150+Math.cos(a)*(60+u*150)} ${Y2+90+Math.sin(a)*(60+u*150)}l${Math.cos(a)*34} ${Math.sin(a)*34}`,ORG,10,1))}
  G(1-cp,()=>{halo(t<r2-.3?'자루':'새 자루',X+J(300,250),Y-J(230,196),J(104,92),t<r2-.3?INK:ORG,2.8,P(t,h+.6,.5));halo(t<s2-.2?'날':'새 날',X+J(110,110),Y+J(110,100),J(104,92),t<s2-.2?INK:ORG,2.8,P(t,h+1,.5));
   if(!V)G(P(t,h-.2,.5),()=>man(1500,650,1.5,'#F6F2E6',{hat:0,f:-1,skirt:'#8FB3D9'}))});
  halo('할머니 호미',J(1370,560),J(300,310),J(130,120),BRICK,3.5,P(t,g-.1,.8));halo('?',J(1640,860),J(690,690),J(280,250),RED,7,P(t,q,.5))})},
7(t,k){const a=k('처음널빤지'),a2=k('그배라는'),b=k('고쳐썼어도'),n=k('딱떨어'),w=k('이런물음'),c=k('철학'),m=k('식구나'),v=k('어느쪽'),z=k('한번'),f=P(t,m-.5,.5),g1=P(t,w-.4,.4);
 Tt(t,'정리해 볼까요?',.1,n-.4,NAVY);Tt(t,'딱 떨어지는 답은 없어요',n-.1,m-.6,RED);
 G((1-f)*(1-g1*.0),()=>{const Q=[[J(500,540),J(470,330),OLD,'#A9774A','처음 널빤지가 있어야','그 배다',BLU,a],[J(1420,540),J(470,700),NEW,NEW,'고쳐 썼어도','그 배다',BRICK,b]];
  G(1-g1,()=>Q.forEach(([X,Y,col,tr,s1,s2,cc,t0])=>{const p=P(t,t0-.15,.5);pop(P(t,.3+(t0===b)*.3,.5),X,Y,()=>G(.28+.72*p,()=>{card(X,Y+J(60,10),J(860,1010),J(640,350),cc,'#fff',8);ship(X+J(0,-230),Y+J(80,60),J(.8,.52),{c:()=>[col],trim:tr,t});if(!V){write(s1,X,Y+282,96,INK,2.6,P(t,t0,1));write(s2,X,Y+360,96,cc,3,P(t,t0+1.1,.5))}else{const w2=s1.length>9;write(w2?'처음 널빤지가':s1,X+262,Y+(w2?-56:-10),84,INK,2.2,P(t,t0,1));if(w2)write('있어야',X+262,Y+36,84,INK,2.2,P(t,t0+.8,.4));write(s2,X+262,Y+(w2?136:96),96,cc,2.8,P(t,t0+1.1,.5))}}))}));
  G(g1,()=>{const X=J(960,540);sh2(J(430,290),J(640,840),J(.62,.46),OLD,'#A9774A',t);sh2(J(1490,790),J(640,840),J(.62,.46),NEW,NEW,t);halo('묻고 또 따져 보는 공부',X,J(320,300),J(124,102),INK,3.2,P(t,w-.1,1.6));halo('철학',X,J(640,540),J(260,230),NAVY,7,P(t,c-.1,.8))})});
 if(f>0)G(f,()=>{const gw=J(1920,1080),gy=J(600,640),gr1=x.createLinearGradient(0,0,0,gy);gr1.addColorStop(0,'#CFE8F7');gr1.addColorStop(1,'#FFF8E6');x.fillStyle=gr1;x.fillRect(0,0,gw,gy);x.fillStyle=GRS;x.fillRect(0,gy,gw,J(520,540));line(`M0 ${gy}H${gw}`,GRS2,6,1);
  if(!V)house(330,gy-4,.95);tree(J(1660,960),gy+J(60,40),J(1.4,.95));const y=J(690,770),z0=J(1.2,1.02);man(J(700,250),y,z0,'#8FB3D9',{hat:0,f:1,skirt:'#E9B9A6'});man(J(1010,560),y+J(40,40),z0,'#F3D27A',{hat:0,f:-1,skirt:'#6FA08A'});man(J(1300,850),y,z0,'#F6F2E6',{hat:0,f:-1});
  write('어느 쪽이 맞는 것 같으세요?',J(960,540),J(130,116),J(130,100),NAVY,3,P(t,v-.3,1.6));
  bal(J(650,250),J(400,420),J(360,340),J(150,140),'그 배지',J(110,100),BLU,P(t,m+.5,.4),1);bal(J(1370,810),J(400,420),J(400,370),J(150,140),'아니지',J(110,100),BRICK,P(t,m+1.2,.4),-1);halo('글쎄…',J(1010,540),J(500,590),J(96,88),INK,2.5,P(t,z-.2,.6))})}};
const sh2=(X,Y,s,c,tr,t)=>ship(X,Y,s,{c:()=>[c],trim:tr,t});
const TL={"1":{"base":0.977,"text":"칠판특강오늘의질문입니다낡은배를다고쳐도그배일까요","ct":[1.377,1.537,1.857,2.117,2.577,2.711,2.844,3.137,3.337,3.537,3.737,3.937,4.857,5.197,5.357,5.477,5.837,6.077,6.317,6.557,7.037,7.277,7.527,7.777,8.027],"caps":[[1.297,4.777,"칠판 특강, 오늘의 질문입니다."],[4.777,9.287,"낡은 배를 다 고쳐도, 그 배일까요?"]],"in1":0,"in0":0,"out1":9.417,"out0":8.567},"2":{"base":8.967,"text":"옛날그리스에테세우스라는영웅이야기가전해옵니다먼섬에잡혀간젊은이들을구해배에태우고돌아왔다고하지요아테네사람들은그배를두고두고아꼈습니다","ct":[9.367,9.627,9.767,9.967,10.167,10.367,10.567,10.847,10.967,11.087,11.207,11.327,11.607,11.707,11.847,11.967,12.087,12.207,12.487,12.547,12.647,12.927,13.207,14.197,14.707,14.807,15.027,15.161,15.294,15.587,15.683,15.779,15.875,15.971,16.227,16.467,16.797,17.067,17.267,17.427,17.587,17.827,17.923,18.019,18.115,18.211,18.467,18.743,19.019,19.877,20.154,20.261,20.447,20.627,20.807,20.987,21.147,21.487,21.727,22.127,22.287,22.447,22.607,22.927,23.103,23.279,23.455,23.631],"caps":[[9.287,10.487,"옛날 그리스에"],[10.487,14.117,"테세우스라는 영웅 이야기가 전해 옵니다."],[14.117,16.717,"먼 섬에 잡혀간 젊은이들을 구해,"],[16.717,19.797,"배에 태우고 돌아왔다고 하지요."],[19.797,21.067,"아테네 사람들은"],[21.067,24.751,"그 배를 두고두고 아꼈습니다."]],"in1":9.417,"in0":8.567,"out1":24.881,"out0":24.031},"3":{"base":24.431,"text":"나무배는세월이가면썩기마련입니다썩은널빤지는떼어내고새널빤지를댔습니다한해에한장이듬해에또한장그렇게오래고치다보니처음널빤지는한장도남지않았습니다자이배는테세우스가타던그배일까요","ct":[24.831,25.071,25.311,25.551,25.951,26.031,26.111,26.351,26.591,26.991,27.071,27.231,27.447,27.663,27.879,28.095,28.971,29.291,29.531,29.671,29.811,29.951,30.171,30.251,30.411,30.771,31.051,31.531,31.631,31.731,31.831,32.171,32.371,32.571,32.771,33.581,33.911,34.031,34.391,34.631,35.191,35.371,35.551,35.731,36.071,36.231,36.471,37.441,37.598,37.704,37.971,38.091,38.291,38.398,38.504,38.691,39.011,39.321,39.631,39.891,40.071,40.251,40.431,40.771,40.931,41.011,41.251,41.331,41.491,41.667,41.843,42.019,42.195,42.971,43.951,44.111,44.391,44.631,44.943,45.055,45.167,45.279,45.471,45.711,46.031,46.191,46.391,46.591,46.791],"caps":[[24.751,28.891,"나무배는 세월이 가면 썩기 마련입니다."],[28.891,30.971,"썩은 널빤지는 떼어 내고,"],[30.971,33.501,"새 널빤지를 댔습니다."],[33.501,37.361,"한 해에 한 장, 이듬해에 또 한 장."],[37.361,39.241,"그렇게 오래 고치다 보니,"],[39.241,42.891,"처음 널빤지는 한 장도 남지 않았습니다."],[42.891,44.551,"자, 이 배는"],[44.551,47.81,"테세우스가 타던 그 배일까요?"]],"in1":24.881,"in0":24.031,"out1":47.94,"out0":47.09},"4":{"base":47.49,"text":"그러자사람들말이둘로갈렸습니다맞다는사람들은이랬습니다모양도그대로고늘그자리에있었는데그배가아니면무슨배냐고요아니라는사람들은이랬습니다테세우스가밟던널빤지가한장도없는데어떻게그배냐고요이천년이다되도록아직도결판이안났습니다","ct":[47.89,48.13,48.37,48.77,48.904,49.037,49.33,49.49,49.89,49.97,50.21,50.41,50.61,50.81,51.01,51.9,52.19,52.27,52.43,52.59,52.75,52.91,53.15,53.326,53.502,53.678,53.854,54.65,54.944,55.077,55.29,55.47,55.65,55.83,56.17,56.41,56.49,56.57,56.65,56.81,57.03,57.25,57.47,57.72,57.93,58.03,58.17,58.277,58.384,58.65,58.75,58.89,59.12,59.35,59.58,60.48,60.73,60.83,60.93,61.11,61.27,61.43,61.59,61.83,61.998,62.166,62.334,62.502,63.25,63.522,63.634,63.746,63.858,64.05,64.17,64.37,64.52,64.67,64.82,65.09,65.25,65.33,65.49,65.704,65.917,66.29,66.397,66.504,66.69,66.85,67.15,67.45,68.05,68.37,68.71,68.91,69.01,69.23,69.31,69.55,69.79,70.0,70.297,70.484,70.83,70.924,71.017,71.15,71.39,71.53,71.67,71.81],"caps":[[47.81,51.82,"그러자 사람들 말이 둘로 갈렸습니다."],[51.82,54.57,"맞다는 사람들은 이랬습니다."],[54.57,57.64,"모양도 그대로고 늘 그 자리에 있었는데,"],[57.64,60.4,"그 배가 아니면 무슨 배냐고요."],[60.4,63.17,"아니라는 사람들은 이랬습니다."],[63.17,65.01,"테세우스가 밟던 널빤지가"],[65.01,68.29,"한 장도 없는데, 어떻게 그 배냐고요."],[68.29,69.92,"2천 년이 다 되도록,"],[69.92,72.89,"아직도 결판이 안 났습니다."]],"in1":47.94,"in0":47.09,"out1":73.02,"out0":72.17},"5":{"base":72.57,"text":"먼훗날영국철학자홉스가한술더떴습니다떼어낸헌널빤지를버리지않고모았다가다시배한척을짜맞추면어떻게될까요고쳐가며지켜온배가한척헌널빤지로짜맞춘배가한척입니다둘가운데어느쪽이진짜테세우스의배일까요","ct":[72.97,73.21,73.51,74.09,74.21,74.41,74.57,74.73,75.05,75.264,75.477,75.71,76.01,76.25,76.49,76.72,76.95,77.18,78.12,78.31,78.55,78.87,79.11,79.29,79.47,79.65,79.91,80.03,80.15,80.39,80.47,80.63,80.89,81.15,81.41,81.69,81.95,82.23,82.39,82.55,82.65,82.79,83.03,83.217,83.404,83.75,83.83,83.91,84.15,84.377,84.604,85.44,85.77,85.97,86.13,86.45,86.53,86.77,86.93,87.07,87.33,87.57,88.07,88.61,88.75,88.89,89.03,89.33,89.49,89.61,89.89,90.05,90.37,90.53,90.71,90.89,91.07,91.82,92.11,92.35,92.59,92.99,93.11,93.31,93.51,93.95,94.15,94.43,94.534,94.638,94.742,94.846,94.99,95.19,95.39,95.59],"caps":[[72.89,75.63,"먼 훗날, 영국 철학자 홉스가"],[75.63,78.04,"한술 더 떴습니다."],[78.04,79.83,"떼어 낸 헌 널빤지를"],[79.83,81.61,"버리지 않고 모았다가,"],[81.61,83.67,"다시 배 한 척을 짜 맞추면"],[83.67,85.36,"어떻게 될까요?"],[85.36,87.99,"고쳐 가며 지켜 온 배가 한 척,"],[87.99,91.74,"헌 널빤지로 짜 맞춘 배가 한 척입니다."],[91.74,93.87,"둘 가운데 어느 쪽이"],[93.87,96.66,"진짜 테세우스의 배일까요?"]],"in1":73.02,"in0":72.17,"out1":96.79,"out0":95.94},"6":{"base":96.34,"text":"우리네살림에도이런물건이있지요할머니때부터쓰던호미가그렇습니다자루가부러지면새로끼우고날이다닳으면대장간에서새로맞췄습니다자루도날도다바뀌었는데그래도할머니호미라고합니다왜아직도할머니호미일까요","ct":[96.74,96.846,96.953,97.22,97.4,97.58,97.76,98.02,98.14,98.34,98.446,98.553,98.74,98.98,99.22,100.14,100.4,100.48,100.64,100.746,100.853,101.12,101.24,101.44,101.573,101.706,101.92,102.112,102.304,102.496,102.688,103.57,103.846,103.953,104.14,104.28,104.42,104.56,104.86,104.98,105.18,105.446,105.713,105.96,106.24,106.46,106.7,106.86,107.02,107.19,107.468,107.596,107.724,107.852,108.06,108.14,108.38,108.556,108.732,108.908,109.084,109.87,110.333,110.546,111.0,111.16,111.56,111.8,112.008,112.216,112.424,112.632,112.85,113.106,113.293,113.64,113.746,113.853,114.04,114.12,114.2,114.28,114.52,114.733,114.946,115.74,116.26,116.526,116.793,117.22,117.326,117.433,117.62,117.812,118.004,118.196,118.388],"caps":[[96.66,100.06,"우리네 살림에도 이런 물건이 있지요."],[100.06,103.49,"할머니 때부터 쓰던 호미가 그렇습니다."],[103.49,105.88,"자루가 부러지면 새로 끼우고,"],[105.88,107.11,"날이 다 닳으면"],[107.11,109.79,"대장간에서 새로 맞췄습니다."],[109.79,112.77,"자루도 날도 다 바뀌었는데,"],[112.77,115.66,"그래도 할머니 호미라고 합니다."],[115.66,119.456,"왜 아직도 할머니 호미일까요?"]],"in1":96.79,"in0":95.94,"out1":119.586,"out0":118.736},"7":{"base":119.136,"text":"정리해볼까요처음널빤지가있어야그배라는사람도있고고쳐썼어도그배라는사람도있습니다딱떨어지는답은없습니다이런물음을곰곰이따져보는공부가철학입니다식구나친구를만나시거든어느쪽이맞는것같으냐고한번물어보세요","ct":[119.536,119.616,119.696,119.936,120.083,120.229,121.576,121.996,122.476,122.596,122.716,122.836,123.036,123.196,123.356,123.676,123.916,124.023,124.129,124.316,124.423,124.529,124.796,125.076,125.526,125.816,126.076,126.263,126.449,126.626,126.956,127.063,127.169,127.356,127.463,127.569,127.756,127.936,128.116,128.296,129.096,129.496,129.596,129.696,129.796,130.056,130.256,130.696,130.886,131.076,131.266,132.056,132.316,132.516,132.703,132.889,133.316,133.423,133.529,133.796,133.876,134.036,134.116,134.356,134.516,134.676,134.796,135.164,135.332,135.5,135.668,136.356,136.789,136.923,137.216,137.296,137.376,137.616,137.808,138.0,138.192,138.384,138.506,138.776,138.976,139.056,139.216,139.296,139.456,139.616,139.756,139.896,140.036,140.256,140.376,140.576,140.736,140.896,141.056,141.216],"caps":[[119.456,121.496,"정리해 볼까요?"],[121.496,123.596,"처음 널빤지가 있어야"],[123.596,125.446,"그 배라는 사람도 있고,"],[125.446,126.546,"고쳐 썼어도"],[126.546,129.016,"그 배라는 사람도 있습니다."],[129.016,131.976,"딱 떨어지는 답은 없습니다."],[131.976,134.716,"이런 물음을 곰곰이 따져 보는 공부가"],[134.716,136.276,"철학입니다."],[136.276,138.426,"식구나 친구를 만나시거든,"],[138.426,140.176,"어느 쪽이 맞는 것 같으냐고"],[140.176,141.763,"한번 물어보세요."]],"in1":119.586,"in0":118.736,"out1":1000000000.0,"out0":999999999.15}},END=146.66666666666666,VE=142.163;
function draw(T){x.setTransform(SC,0,0,SC,0,0);x.globalAlpha=1;x.fillStyle='#fff';x.fillRect(0,0,1920,1080);
 const one=(n,dx)=>{const s=TL[n],k=(w,m=1)=>{let i=s.text.indexOf(w);while(--m>0)i=s.text.indexOf(w,i+1);if(i<0)throw Error('no key '+n+w);return s.ct[i]-s.base},t=T-s.base;x.save();x.translate(dx,0);S0[n](t,k);x.restore()};
 for(let n=1;n<=7;n++){const s=TL[n];if(SK&&T>=TL[SK].base-.02&&T<TL[SK].in1){if(n===SK)one(n,0);continue}if(T<s.in0||T>=s.out1)continue;const a=ez(pr(T,s.in0,s.in1)),b=ez(pr(T,s.out0,s.out1));one(n,(V?1080:1920)*(1-a-b))}
 if(CAP)for(let n=1;n<=7;n++)for(const[p,q,m]of TL[n].caps)if(T>=p&&T<q){x.font='700 60px "Noto Sans KR","Noto Sans CJK KR",sans-serif';x.textAlign='center';x.textBaseline='alphabetic';x.lineWidth=14;x.lineJoin='round';x.strokeStyle='#fff';x.strokeText(m,960,1038);x.fillStyle='#1F2329';x.fillText(m,960,1038)}
 const e=pr(T,VE-.1,VE+.5);G(e,()=>{x.fillStyle='#2F5D4A';x.fillRect(0,0,1920,1080)});const q=T-VE;
 if(q>0){write('함께 보면 좋은 강의',960,430,104,'#F5D76E',2.2,P(q,.4,.8));write('철학 첫걸음 1주차',960,600,140,'#fff',3.4,P(q,.9,1))}}

let SK=0;// 단추로 건너뛴 장면은 옆으로 미는 움직임 없이 바로 보임
const caps=Object.keys(TL).flatMap(n=>TL[n].caps),scenes=Object.keys(TL).map(n=>TL[n].base);
return{title:'낡은 배를 다 고쳐도 그 배일까',caps,scenes,end:VE+.4,set(canvas,scale,cap,tall){V=!!tall;c=canvas;x=c.getContext('2d');SC=scale;CAP=cap},draw,skip(t){SK=0;for(const n in TL)if(Math.abs(TL[n].base-t)<.02&&n>1)SK=+n}};
})();
