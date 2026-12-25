B=5/3
WHOLE=(352,556,.535);WHOLE2=(352,500,.535)
# ---- 마을 카메라 ----
VC=[(8.2,(352,556,.535)),(9.6,(352,754,.455)),(11.85,(352,750,.463)),(12.8,(66,30,2.3))]   # 옛 시계(t-10)
VC2=[(14.7,(55,560,2.2)),(18.25,(300,640,2.2)),(19.35,(-215,185,2.35,.42)),(21.55,(-222,178,2.45)),(23.2,(-222,178,2.47))]
WALK2=[(14.7,(-70,474)),(18.4,(330,674))]
WALK3=[(18.4,(-60,330)),(20.3,(-186,267))]
NPCS=[(1,-150,434,3.6),(3,215,556,0),(5,250,640,0),(4,-52,292,0),(2,30,330,0)]
def walkpos(K,t):
    (a,p),(b,q)=K;u=min(1,max(0,seg(t,a,b)));return p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,0<u<1
def npc(G,img,cam,who,x,y,fr,walk,sz=1.0):
    b=int(fr/2);r=(b//2%3)*2+(b//3%2 if walk else 0);c,k,m=G['npc'][who][r];hop=(2.2 if walk and b//3%2 else 0)
    s=cam[2]*sz/5;ox=W/2+(x-cam[0])*cam[2]-20*5*s;oy=H/2+(y-hop-cam[1])*cam[2]-60*5*s;w,h=int(200*s)+1,int(330*s)+1
    if ox>W or oy>H or ox+w<0 or oy+h<0:return
    X,Y=int(np.floor(ox)),int(np.floor(oy));M=np.array([[s,0,ox-X],[0,s,oy-Y]]);f=lambda z,bv:cv2.warpAffine(cv2.GaussianBlur(z,(0,0),max(.01,.35/s)) if s<.7 else z,M,(w+1,h+1),flags=cv2.INTER_LINEAR,borderValue=bv).astype(np.float32)/255
    c,k,m=f(c,(255,)*3),f(k,0),f(m,0);x0,y0=max(0,X),max(0,Y);x1,y1=min(W,X+w+1),min(H,Y+h+1)
    if x1<=x0 or y1<=y0:return
    q=np.s_[y0-Y:y1-Y,x0-X:x1-X];d=np.s_[y0:y1,x0:x1];c,k,m=c[q],k[q][:,:,None]*.80,m[q][:,:,None]
    img[d]=(img[d]*(1-m)+G['paper'][d]*m)*c*(1-k)+INK*k
def village(G,cam,p,inkT=None):
    ib=1.0+.55*ss((.9-cam[2])/.4);ink=G['vi'].warp(cam)
    if inkT is not None:ink=ink*np.clip((inkT-G['vt'].warp(cam)*10.04)/.25,0,1)
    if p<=0:return lay(G['paper'],1-(1-pale(G['vc'].warp(cam)))*ss(((inkT if inkT is not None else 99)-4)/7),ink,ib)
    return lay(G['paper'],tint(G['vc'].warp(cam),G['va'].warp(cam),p) if p<1.15 else G['vc'].warp(cam),ink,ib)
def hall(G,t):
    u=max(0,t-12.75);ph=(1-np.cos(np.pi*min(1,u/1.25)))/2*8 if u<1.25 else 8-(1-np.cos(np.pi*min(1,(u-1.5)/1.1)))/2*8 if u>1.5 else 8
    i=int(round(np.floor(ph*2)/2));c,k=G['h'][min(8,max(0,i))];z=1.42+.03*ss(seg(t,12.3,15.6));cam=(500,300+118/z,z)
    return lay(G['paper'],c.warp(cam),k.warp(cam),1)
def rain(G,fr,cam,p):
    a=np.zeros((H,W),np.uint8);r=rs(fr//2*7+1);z=cam[2];X=lambda x:W/2+(x-cam[0])*z;Y=lambda y:H/2+(y-cam[1])*z
    for _ in range(64):
        x,y,l=r.uniform(150,660),r.uniform(70,640),r.uniform(24,54)
        cv2.line(a,(int(X(x)*8),int(Y(y)*8)),(int(X(x-l*.16)*8),int(Y(y+l)*8)),int(r.uniform(110,215)),max(1,int(round(1.5*z))),cv2.LINE_AA,3)
    for _ in range(9):
        x,y=r.uniform(170,640),r.uniform(575,632);cv2.ellipse(a,(int(X(x)),int(Y(y))),(int(9*z),int(2.4*z)),0,180,360,170,max(1,int(z)),cv2.LINE_AA)
    return a.astype(np.float32)/255*G['glass'].warp(cam)
def room(G,cam,t,fr,scr,p,tap):
    if W/2+(1920-cam[0])*cam[2]<0:return G['paper'].copy()
    c=G['rc'].warp(cam);i=G['ri'].warp(cam);it=.8+t*2.0;dr=ss(seg(t,.0,1.1)) if t<1.1 else 1
    if it<2.6:i=i*np.clip((it-G['rt'].warp(cam)*10.04)/.2,0,1)
    f=G['ra'].warp(cam);b=fr//2%6//2 if fr%48<40 else 0;n=min(5,max(0,int(round(tap*5))));al=ss(seg(t,.15,.5)) if t<1 else 1
    rn=rain(G,fr,cam,p);bd=[]
    for nm in(f'body{b}',f'arm{n}'):
        L=G[nm];m=L[2].warp(cam)[:,:,None];bd.append((m,L[0].warp(cam),L[1].warp(cam)));rn=rn*(1-m[:,:,0])
    img=lay(G['paper'],1-(1-tint(c,f,p))*dr,i*(1+.5*ss((.8-cam[2])/.4)));rc=np.array([.60,.47,.36],np.float32);rc=INK*(1-min(1,max(0,p)))+rc*min(1,max(0,p));k=rn[:,:,None]*.72;img=img*(1-k)+rc*k
    # 태블릿 화면
    z=cam[2];x0,y0=W/2+(1010-cam[0])*z,H/2+(500-cam[1])*z;w,h=544*z,306*z
    if scr is not None and z<9:
        M=np.array([[w/W,0,x0],[0,h/H,y0]]);s=scr
        if w/W<.6:s=cv2.GaussianBlur(scr,(0,0),.5*W/w*.8)
        s=cv2.warpAffine(s,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT);a=cv2.warpAffine(np.ones((H,W),np.float32),M,(W,H))[:,:,None];ln=np.clip(i*(G['ri'].warp(cam)>.9)*0,0,1)[:,:,None];img=img*(1-a)+s*a
    for m,cc,ik in bd:
        ik=ik[:,:,None]*.80;img=((img*(1-m)+G['paper']*m)*tint(cc,f,p))*(1-ik)+INK*ik
    return img
# ---- 다섯 사람 ----  칸 원점(방 그림이 0,0), 화면 자리, 이름표
PX,PY=2040,1290
CELL=[('p1',1,0,(330,440,520),3.33,'거동이 불편하셔도',820,60),('p2',2,0,(610,300,430),5.83,'댁에서 돌봄을 받으셔도',590,30),('p3',0,1,(1020,470,500),8.33,'가까운 복지관이 없어도',560,14),('p4',1,1,(710,300,500),10.83,'복지관에 나오신 날에도',470,34)]
RC=[(4.9,(960,540,1.0)),(6.35,(960,540,1.012)),(8.2,(1282,653,1920/544))]
TOUCH=5.9
CAP=160                            # 모든 장면의 글: 같은 크기, 화면 한가운데
NB=[Note('비 오는 날에도',960,48,CAP,.35,9,q=1,center=True)]+[Note(l,960,48,CAP,t+.45,15,q=1,center=True) for _,c,r,_,t,l,x,y in CELL]
SKY=np.array([0x99,0x54,0x0D],np.float32)/255
N1=[Note('어르신의 하루는 저마다 다릅니다.',960,96,CAP,13.95,14,center=True)]                       # 한 장면: 나란히 앉은 다섯 사람
_a,_b=Note('어디에 계셔도,',0,92,CAP,50.0,13),Note('복지관은 열려 있습니다.',0,92,CAP,50.75,12,col=SKY)  # 한 장면: 문이 열린 복지관
_x=960-(_a.w+_b.w-54)/2;N2=[Note('어디에 계셔도,',_x,92,CAP,50.0,13),Note('복지관은 열려 있습니다.',_x+_a.w-34,92,CAP,50.75,12,col=SKY)]
SGN=Note('모두의 복지관',960,392,62,0,99,col=SKY,font=BOLD,center=True)
def solo(G,n,t,t0,p):
    cam=(960,540+0*t,1+.022*seg(t,t0,t0+3.6));c,k=G[n][0].warp(cam),G[n][1].warp(cam);im=lay(G['paper'],pale(c) if p is None else tint(c,G['door'].warp(cam),p),k,1.0)
    if n=='p6':SGN.on(im,99,cam)
    return im
def cell(G,i,t,fr):                # 한 분씩 크게
    if i==0:
        im=room(G,(1000,540,1+.012*seg(t,0,3.3)),t,fr,None,0,0);NB[0].on(im,t);return im
    n,c,r,sc,t0,*_=CELL[i-1];cam=(c*PX+960,r*PY+540,1.0+.03*seg(t,t0,t0+2.9));q=(cam[0]-c*PX,cam[1]-r*PY,cam[2])
    col,ink=G[n][0].warp(q),G[n][1].warp(q);im=lay(G['paper'],pale(col),ink,1.0);NB[i].on(im,t);return im
CAPS=[(22.6,25.0,'앉아서 따라 하는 아침 체조'),(25.3,33.3,'집에서 듣는 대학 강의'),(33.75,36.75,'말로 남기는 내 이야기'),(37.05,39.65,'함께 듣는 추억의 라디오'),(39.97,42.57,'지도에서 만나는 고향 이야기'),(42.88,45.48,'놀면서 하는 기억력 놀이'),(45.8,48.5,'날마다 돌보는 내 꽃밭')]
CN=[Note(s,960,872,CAP,a+.15,17,center=True,t1=b) for a,b,s in CAPS]
LEC=['901-a','901-b','901-c','901-d','802-a','802-b','802-c','802-d','701-a','701-b']   # 삼국 통일 이야기, 태양계 구석구석, 클래식 음악(골드베르크 전축 화면에서 끝). 앱을 실제로 띄워 찍은 강의 화면 lecture/*.jpg
LT,LD=26.95,.971                   # 한 장의 길이. mix.py 의 넘김 소리와 같아야 한다
def slide(G,i):                    # i: 0~9
    k=('sl',i)
    if k not in G:G[k]=cv2.resize(cv2.imread(f'lecture/{LEC[i]}.jpg'),(1120,630),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    return G[k]
def lecture(G,t):                  # t: 강의 장면이 늘어난 만큼 계속 흐르는 시계
    im=G['paper'].copy();x,y,w,h=400,60,1120,630
    u=max(0,t-LT);i=min(len(LEC)-1,int(u/LD));v=io((u-i*LD)/.3) if i>0 else 1
    a=slide(G,i);sc=a if v>=1 else np.hstack([slide(G,i-1),a])[:,int(w*v):int(w*v)+w]
    d=np.zeros((H,W),np.uint8);rr=lambda m,p,q,r_,c:(cv2.rectangle(m,(p[0]+r_,p[1]),(q[0]-r_,q[1]),c,-1),cv2.rectangle(m,(p[0],p[1]+r_),(q[0],q[1]-r_),c,-1),[cv2.circle(m,z,r_,c,-1,cv2.LINE_AA) for z in((p[0]+r_,p[1]+r_),(q[0]-r_,p[1]+r_),(p[0]+r_,q[1]-r_),(q[0]-r_,q[1]-r_))])
    cv2.ellipse(d,(960,767),(490,18),0,0,360,70,-1,cv2.LINE_AA);cv2.ellipse(d,(190,1004),(165,14),0,0,360,70,-1,cv2.LINE_AA);s_=cv2.GaussianBlur(d,(0,0),8).astype(np.float32)[:,:,None]/255;im=im*(1-s_)+INK*s_
    for g,c in((30,INK),(26,np.array([.50,.43,.37],np.float32))):
        for p,q_,r_ in(((x-g,y-g),(x+w+g,y+h+g),34),((x+420-(g-26),y+h+26),(x+w-420+(g-26),y+h+70+(g-26)),6)):
            d[:]=0;rr(d,p,q_,r_,255);m=d.astype(np.float32)[:,:,None]/255;im=im*(1-m)+G['paper']*c*m
    im[y:y+h,x:x+w]=sc
    for nm in('body0','arm0'):
        c,k,m=[Z.warp((1601,494,.86)) for Z in G[nm]];m=m[:,:,None];k=k[:,:,None]*.8;im=((im*(1-m)+G['paper']*m)*c)*(1-k)+INK*k
    return im
def place(G,n,t,t0,fr):            # 앱의 방 한 곳
    c,k,w,h=G['room'][n];z=min(1700/w,815/h)*(1+.02*seg(t,t0,t0+3));cam=(w/2,h/2+(540-448)/z,z);im=lay(G['paper'],c.warp(cam),k.warp(cam),1)
    X=lambda x:(x-cam[0])*z/4.4+960;Y=lambda y:(y-cam[1])*z/4.4+540;V=(960,540,4.4)
    if n=='market':
        for who,x,y,d in((0,96,131,5),(3,168,136,0),(1,232,130,-4),(4,306,135,0)):npc(G,im,V,who,X(x+d*(t-t0)),Y(y),fr,bool(d),1.0)
    if n=='garden':
        c,k,m=G['flower']
        for j,x in enumerate((141,161,181,201)):
            g=seg(t,t0+.75+j*.22,t0+1.35+j*.22);g=0 if g<=0 else 1-(1-min(1,g))**3*(1) if g<1 else 1;g*=1+.08*np.sin(min(1,max(0,seg(t,t0+1.2+j*.22,t0+1.7+j*.22)))*np.pi)
            if g<.04:continue
            s_=.11*z*g*1.0;sw=np.sin(t*2.2+j)*.02;M=np.array([[s_,sw*s_*4,W/2+(x-cam[0])*z-120*s_-sw*s_*4*352],[0,s_,H/2+(74-cam[1])*z-352*s_]]);w_=lambda q,b:cv2.warpAffine(q,M,(W,H),flags=cv2.INTER_AREA,borderValue=b)
            C,K_,m_=w_(c,(1,1,1)),w_(k,0)[:,:,None]*.8,w_(m,0)[:,:,None];im=((im*(1-m_)+G['paper']*m_)*C)*(1-K_)+INK*K_
        npc(G,im,V,0,X(229),Y(132),fr,False,1.05);npc(G,im,V,5,X(121),Y(136),fr,False,1.0);npc(G,im,V,1,X(340),Y(135),fr,False,1.0)
    return im
# ---- 광장에서 만난 이웃 ----  앱에서 실제로 되는 것만: 들어와 계신 분은 초록 이름표, 나는 빨간 이름표, 정해진 인사말을 말풍선으로 나눈다
MEET=48.33;ML=6*B                  # 옛 시계 48.33 에 여섯 마디를 끼운다: 광장 인사(meet) 세 마디, 온라인 마을(online) 세 마디
MN=Note('다른 어르신들과 나누는 인사',960,872,CAP,.35,17,center=True,t1=5.1)
#      이름표, 자리(시각,x), 인사말, 말하는 시각
MP=[('a','나 · 들꽃',[(.1,360),(1.25,600),(3.75,600),(5.7,820)],'안녕하세요',1.35),('b','은행나무',[(3.8,960),(5.7,1160)],'반가워요',2.05),('c','해바라기',[(.7,1580),(1.9,1320),(3.7,1320),(5.7,1520)],'같이 가요',2.85)]
def chip(im,x,y,s,size,bg,fg,dot=None,tail=0,z=1.0,line=None):   # 이름표와 말풍선 (앱과 같은 모양)
    q=2;f=ImageFont.truetype(BOLD,size*q);tw=f.getlength(s)/q;px=size*.8;w=tw+px*2+(size*.75 if dot else 0);h=size*1.75;P=8
    im_=Image.new('RGBA',(int((w+P*2)*q),int((h+tail+P*2)*q)),bg+(0,));d=ImageDraw.Draw(im_);b=[P*q,P*q,(P+w)*q,(P+h)*q];r=h*q*(.5 if not tail else .36);c=(P+w/2)*q
    if line:d.rounded_rectangle([b[0]-4,b[1]-4,b[2]+4,b[3]+4],r+4,fill=line+(255,))
    if line and tail:d.polygon([(c-tail*q-6,b[3]),(c+tail*q+6,b[3]),(c,b[3]+tail*q+6)],fill=line+(255,))
    d.rounded_rectangle(b,r,fill=bg+(255,))
    if tail:d.polygon([(c-tail*q,b[3]-2),(c+tail*q,b[3]-2),(c,b[3]+tail*q-2)],fill=bg+(255,))
    x0=(P+px)*q
    if dot:e=size*.24*q;cy=(P+h/2)*q;d.ellipse([x0-e*.6,cy-e,x0+e*1.4,cy+e],fill=dot+(255,));x0+=size*.75*q
    d.text((x0,(P+h/2)*q),s,font=f,fill=fg+(255,),anchor='lm')
    a=np.array(im_).astype(np.float32)/255;k=z/q;W_,H_=a.shape[1]*k,a.shape[0]*k;M=np.array([[k,0,x-W_/2],[0,k,y+(h+tail)/2-H_+P*z]],np.float64)
    a[:,:,:3]*=a[:,:,3:];a=cv2.warpAffine(cv2.GaussianBlur(a,(0,0),.6),M,(W,H),flags=cv2.INTER_LINEAR);im*=1-a[:,:,3:];im+=a[:,:,2::-1]*np.minimum(1,PAPER*1.06)
def meet(G,m,fr):
    c,k=G['meet'];cam=(960,540,1+.015*seg(m,0,5));im=lay(G['paper'],c.warp(cam),k.warp(cam),1.0);up=[]
    for n,tag,K,hi,th in MP:
        x=K[-1][1];mv=False
        if m<=K[0][0]:x=K[0][1]
        for (a,p),(b,q) in zip(K,K[1:]):
            if a<m<=b:x=p+(q-p)*seg(m,a,b);mv=p!=q
        st=int(m*5.4);pose=2+st%2 if mv else 1 if th-.05<m<th+1.5 else 0;hop=5*abs(np.sin(m*5.4*np.pi)) if mv else 0;y=628
        sh=np.zeros((H,W),np.uint8);cv2.ellipse(sh,(int(x),794),(92,13),0,0,360,95,-1,cv2.LINE_AA);sh=cv2.GaussianBlur(sh,(0,0),4).astype(np.float32)[:,:,None]/255;im=im*(1-sh)+INK*1.6*sh
        L=G['m'+n+str(pose)];q=(960-x,540-(y-hop),1.0);C,K_,M=[z.warp(q) for z in L];K_,M=K_[:,:,None]*.8,M[:,:,None];im=((im*(1-M)+G['paper']*M)*C)*(1-K_)+INK*K_;up.append((x,y-hop,n,tag,hi,th))
    for x,y,n,tag,hi,th in up:
        t_=y-{'a':395,'b':382,'c':412}[n];chip(im,x,t_,tag,32,(196,80,42) if n=='a' else (30,123,79),(255,255,255),None if n=='a' else (184,240,201))
        if m>th:u=min(1,seg(m,th,th+.22));z=u*(1+.18*np.sin(u*np.pi));chip(im,x,t_-80+(1-u)*24,hi,44,(255,255,255),(58,46,36),tail=14,z=max(.05,z),line=(217,198,165))
    return im
# ---- 온라인 마을 ----  앱의 마을 지도: 들어와 계신 분들이 함께 걸어 다니고, 건물에는 몇 분이 안에 계신지 뜬다
ON=Note('메타버스에서 함께하는 복지관 생활',960,872,CAP,.4,17,center=True,t1=4.95)
OCAM=[(1.2,(-10,492,2.0)),(3.3,(235,476,.95)),(4.85,(238,477,.95)),(6.2,WHOLE)]
#   캐릭터, 이름표, 자리(시각,x,y), 인사말, 말하는 시각
OP=[(0,'나 · 들꽃',[(0,80,372),(5.6,290,290)],None,0),(1,'은행나무',[(0,-50,338),(5.6,-205,268)],None,0),(5,'해바라기',[(0,-175,512),(5.6,-300,488)],None,0),(3,'소나무',[(0,-190,418),(9,-190,418)],'좋은 하루 보내세요',.75),(4,'달맞이',[(0,-15,512),(9,-15,512)],'안녕하세요',1.7),
    (2,'개나리',[(0,500,315),(5.6,630,372)],None,0),(5,'단풍',[(0,850,470),(9,850,470)],'반가워요',3.4),(4,'바람개비',[(0,560,690),(5.6,430,625)],None,0)]
#   건물 이름표: 앱처럼 보이는 건물 모두에. 이름, 자리, 계신 분(없으면 None), 대학교인가
OB=[('모두의 복지관',330,68,'다섯',0),('자서전 도서관',-215,62,'두',0),('뉴스방',-40,84,None,0),('강당',64,-46,None,0),('마음 쉼터',-346,190,None,0),('라디오 사랑방',690,212,'세',0),('음악대학',405,392,'네',1),('인문대학',48,614,None,1),('기억력 시장',-288,532,None,0),('전시관',-464,472,None,0),
    ('공부방',-592,400,None,0),('예술대학',566,494,None,1),('자연과학대학',726,574,None,1),('사회과학대학',212,716,None,1),('대학 본관',760,742,None,1),('마을 꽃밭',1066,352,None,0)]
def online(G,m,fr):
    cam=mix(OCAM,m);im=village(G,cam,2);ps=[];X=lambda x:W/2+(x-cam[0])*cam[2];Y=lambda y:H/2+(y-cam[1])*cam[2]
    for who,tag,K,hi,th in OP:
        for (a,x,y),(b,u,v) in zip(K,K[1:]):
            if m<=b or b==K[-1][0]:k=min(1,seg(m,a,b));ps.append((x+(u-x)*k,y+(v-y)*k,(x,y)!=(u,v),who,tag,hi,th));break
    ps.sort(key=lambda q:q[1])
    for x,y,mv,who,*_ in ps:npc(G,im,cam,who,x,y,fr,mv,1.0)
    y=np.arange(H,dtype=np.float32)[:,None];k=ss_a((y-805-285*ss(seg(m,4.85,5.35))+(G['fr']-.5)*230)/16)[:,:,None];im=im*(1-k)+G['paper']*k;off=1-ss(seg(m,4.85,5.1))
    if off<.05:return im
    pop=lambda u:max(.05,off*u*(1+.15*np.sin(u*np.pi)))
    for i,(n,x,y,c,uv) in enumerate(OB):       # 이름표가 먼저 다 뜨고, 계신 분 수가 뒤따른다
        u=min(1,seg(m,2.0+i*.06,2.25+i*.06));bg,fg,ln=((31,58,90),(255,247,224),(246,211,106)) if uv else ((255,255,255),(13,84,153),(13,84,153))
        if u>0:chip(im,X(x),Y(y),n,24,bg,fg,z=pop(u),line=ln)
        if c:
            t0=2.7+.25*(0,1,5,6).index(i);v=min(1,seg(m,t0,t0+.25));z=pop(v)      # mix.py 의 오르골 네 음과 같은 때
            if v>0:chip(im,X(x),Y(y)-44*z,f'{c} 분 계세요',21,(30,123,79),(255,255,255),z=z)
    for x,y,mv,who,tag,hi,th in ps:
        t_=Y(y)-66*cam[2]-16;chip(im,X(x),t_,tag,24,(196,80,42) if tag[0]=='나' and '·' in tag else (30,123,79),(255,255,255),None if '·' in tag else (184,240,201),z=off)
        if hi and th<m<th+1.9:u=min(1,seg(m,th,th+.22));chip(im,X(x),t_-62,hi,32,(255,255,255),(58,46,36),tail=11,z=max(.05,u*(1+.18*np.sin(u*np.pi))),line=(217,198,165))
    return im
def together(G,m,fr):
    q=3*B
    if m<q:im=meet(G,m,fr)
    else:im=wet(G,lambda:meet(G,m,fr),lambda:online(G,m-q,fr),m,q,q+.65,(960,480))
    MN.on(im,m);ON.on(im,m-q);return im
# ---- 꽃밭 다음 네 곳 ----  공부방, 뉴스방, 전시관, 마음 쉼터: 일곱 마디
XD=7*B/4;XL=7*B
XC=[Note(s,960,872,CAP,i*XD+.4,17,center=True,t1=i*XD+3.0) for i,s in enumerate(('천천히 풀어 보는 오늘의 공부','쉬운 말로 읽는 뉴스','함께 둘러보는 동아리 전시','잠시 쉬어 가는 마음 쉼터'))]
_l=lambda s,x,y,z,c=INK:Note(s,x,y,z,0,99,col=c,font=BOLD,center=True)
XT={'news':[_l('오늘의 쉬운 뉴스',960,102,62)]+[_l(s,602+i*179,284,32) for i,s in enumerate(('날씨','생활','건강','복지','나눔'))],'mind':[_l('오늘 마음은 어떠세요?',1115,114,58,np.array([.29,.42,.18],np.float32))]+[_l(s,800+i*210,420,40) for i,s in enumerate(('맑음','구름 조금','흐림','비'))]}
def extra(G,i,m,fr):               # m: 네 곳이 시작한 뒤의 시각
    n=('study','news','club','mind')[i];t0=i*XD;u=m-t0
    if n in('study','club'):
        im=place(G,n,m,t0,fr)
        if n=='club':              # 앱 그림반에 걸린 그림 석 점
            w,h=1000,620;z=min(1700/w,815/h)*(1+.02*seg(m,t0,t0+3));cx,cy=w/2,h/2+(540-448)/z
            for j,x in enumerate(CX):
                k=('art',j)
                if k not in G:G[k]=cv2.imread(f'art/p{j+1}.jpg').astype(np.float32)/255
                M=np.array([[z/2,0,W/2+(x-cx)*z],[0,z/2,H/2+(40-cy)*z]]);a=cv2.warpAffine(np.ones((576,480),np.float32),M,(W,H))[:,:,None];im=im*(1-a)+cv2.warpAffine(G[k],M,(W,H),flags=cv2.INTER_AREA)*a*(PAPER*1.05).clip(0,1)
        return im
    cam=(960,540+0*u,1+.018*seg(u,0,3));im=lay(G['paper'],G[n][0].warp(cam),G[n][1].warp(cam),1.0)
    for q in XT[n]:q.on(im,99,cam)
    if n=='mind' and u>1.15:       # 오늘의 날씨를 고른다
        p=ss(seg(u,1.15,1.6));a=np.zeros((H,W),np.uint8);th=np.linspace(-1.9,-1.9+6.6*p,80);x=800+np.cos(th)*(112+th*1.2);y=357+np.sin(th)*(158+th*1.2);pt=np.stack([(W/2+(x-960)*cam[2])*8,(H/2+(y-540)*cam[2])*8],1).astype(np.int32);cv2.polylines(a,[pt],False,255,9,cv2.LINE_AA,3);a=a[:,:,None].astype(np.float32)/255*.9;im=im*(1-a)+np.array([.16,.31,.77],np.float32)*a
    return im
CX=[85,380,675]
def extras(G,m,fr):
    i=min(3,int(m/XD));f=lambda j:lambda:extra(G,j,m,fr) if j>=0 else place(G,'garden',MEET+m,45.42,fr)
    im=wet(G,f(i-1),f(i),m,i*XD,i*XD+.65,(960,480));[n.on(im,m) for n in XC];return im
OPEN=Note('그래서, 마을을 열었습니다.',960,872,CAP,9.6,17,t1=12.15,center=True)
BLUE=np.array([0x99,0x54,0x0D],np.float32)/255
END=[Note('모두의 복지관',960,1080+706,116,0,99,col=BLUE,font=BOLD,center=True),Note('오늘, 마을에 놀러 오세요',960,1080+872,96,27.15,19,center=True)]
LOGO=None
SIGN=Note('자서전 도서관',-585,-22,44,19.75,12,q=5,t1=23.4)
def leader(im,t,cam):
    P=[(-400,13),(-371,52),(-338,74),(-309,92)];p=ss(seg(t,20.3,20.7))*(1-ss(seg(t,23.1,23.4)))
    if p<=0:return
    q=np.array(P,float);u=np.linspace(0,1,40)*p;x=np.interp(u,[0,.33,.66,1],q[:,0]);y=np.interp(u,[0,.33,.66,1],q[:,1])+np.sin(u*9)*1.2
    a=np.zeros((H,W),np.uint8);pt=np.stack([(W/2+(x-cam[0])*cam[2])*8,(H/2+(y-cam[1])*cam[2])*8],1).astype(np.int32);cv2.polylines(a,[pt],False,255,4,cv2.LINE_AA,3);a=a[:,:,None].astype(np.float32)/255*.92;im*=1-a;im+=a*INK
def strip(G,img,t):
    for a,b,_ in CAPS:
        k=ss(seg(t,a,a+.4))*(1-ss(seg(t,b-.3,b)))
        if _ not in('집에서 듣는 대학 강의','말로 남기는 내 이야기') or 27.2<t<33.35:k=0
        if k>0:
            y=np.arange(H,dtype=np.float32)[:,None];m=ss_a((y-(1090-285*k)+(G['fr']-.5)*230)/16)[:,:,None];img=img*(1-m)+G['paper']*m
    return img
def ss_a(x):x=np.clip(x,0,1);return x*x*(3-2*x)
def wet(G,A,Bb,t,a,b,c):   # 장면 전환: 새 그림이 물감처럼 번져 들어옴
    if t<=a:return A()
    if t>=b:return Bb()
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);d=np.hypot(xx-c[0],yy-c[1])/1500+(G['fr']-.5)*.34+.1;p=ss(seg(t,a,b))*1.55-.15;k=ss_a((p-d)/.05)[:,:,None];rim=np.exp(-((p-d)/.035)**2)[:,:,None]*.16
    return (A()*(1-k)+Bb()*k)*(1-rim*np.array([.35,.5,.6],np.float32))
CUT=[0,3.33,5.83,8.33,10.83]
E0=80/3                            # 끝 장면: 30초판의 시계(t-E0)
def frame(G,fr):
    rt=fr/FPS;tl=rt-B;tt=rt if rt<40/3 else 40/3 if rt<15 else tl if tl<32.5 else max(32.5,tl-2*B);xm=tt-MEET;tt=tt if xm<XL else tt-XL;t=tt if tt<MEET else max(MEET,tt-ML);o=t-10                # o: 30초판의 시계. 다섯 사람 장면만큼 한 마디 늘어난다
    A=lambda:solo(G,'p5',rt,40/3,None)
    def home():
        c=mix(RC,o);return room(G,c,max(o,2),fr,V1() if o>TOUCH else None,0,io(seg(o,TOUCH-.5,TOUCH)))
    def V1(o=o):return village(G,mix(VC,o),seg(o,8.33,10.4)*1.18,None if o>8.1 else (o-TOUCH)*10)
    def V2(o):
        cam=mix(VC2,o);im=village(G,cam,2);ps=[]
        for w,x,y,d in NPCS:ps.append((w,x+(d*(o-14.7)*30 if d and o<18.5 else 0),y+(d*(o-14.7)*15 if d and o<18.5 else 0),bool(d) and o<18.5))
        x,y,mv=walkpos(WALK2 if o<18.7 else WALK3,o);ps.append((0,x,y,mv))
        for w,x,y,mv in sorted(ps,key=lambda q:q[2]):npc(G,im,cam,w,x,y,fr,mv,1.0)
        if o>18.9:SIGN.on(im,o,cam);leader(im,o,cam)
        return im
    WV=lambda:online(G,3*B+t-MEET,fr)      # 온라인 마을의 카메라가 그대로 물러나 마을 전체가 된다
    if rt<40/3:
        i=max(k for k in range(5) if t>=CUT[k]);im=cell(G,i,t,fr) if i==0 else wet(G,lambda:cell(G,i-1,t,fr),lambda:cell(G,i,t,fr),t,CUT[i]-.0,CUT[i]+.6,(960,560));return im
    if rt<16.6:
        im=wet(G,lambda:cell(G,4,t,fr),A,rt,40/3,40/3+.6,(960,560))
        for n in N1:n.on(im,rt)
        return im
    if o<8.2:
        def A1():
            im=A();[n.on(im,rt) for n in N1];return im
        return wet(G,A1,home,rt,16.6,17.2,(1282,653))
    if 0<=xm<XL:
        im=extras(G,xm,fr);CN[-1].on(im,tt);return im
    if MEET<=tt<MEET+ML:
        m=tt-MEET;im=wet(G,lambda:extra(G,3,xm,fr),lambda:together(G,m,fr),m,0,.65,(960,480))
        XC[-1].on(im,xm);return im
    lib=lambda:V2(t-14)
    S_=[(0,V1),(22.15,lambda:hall(G,o)),(24.95,lambda:V2(o)),(26.75,lambda:lecture(G,tl)),(33.33,lib),(36.67,lambda:place(G,'radio',t,36.67,fr)),(39.58,lambda:place(G,'town',t,39.58,fr)),(42.5,lambda:place(G,'market',t,42.5,fr)),(45.42,lambda:place(G,'garden',t,45.42,fr)),(48.33,WV)]
    if t<E0+22.35:
        i=max(k for k in range(len(S_)) if t>=S_[k][0]);im=S_[i][1]() if i==0 or t>=MEET else wet(G,S_[i-1][1],S_[i][1],t,S_[i][0],S_[i][0]+.65,(960,480))
        if i==0:OPEN.on(im,o)
        im=strip(G,im,t)
        for n in CN:
            if t<MEET:n.on(im,t)
        return im
    e=t-E0;up=H*io(seg(e,26.6,27.45));C=lambda:solo(G,'p6',t,49.6,seg(t,49.75,51.6)*1.18)
    im=wet(G,WV,C,t,49.6,50.25,(960,640))
    for n in N2:n.on(im,t)
    if up<=0:return im
    M=np.float32([[1,0,0],[0,1,-up]]);im=cv2.warpAffine(im,M,(W,H),borderMode=cv2.BORDER_REPLICATE);m=ss_a((np.arange(H,dtype=np.float32)[:,None]-(H-up)+70+(G['fr']-.5)*60)/30)[:,:,None];im=im*(1-m)+G['paper']*m   # 그림 아래쪽은 종이로
    return endpage(G,im,int(round(H-up)),e)
def endpage(G,im,top,t):
    c=(960,H/2+H-top,1.0)
    if top>=H:return im
    # 종이 아래쪽: 작은 마을 한 장과 이름
    m=ss_a((np.arange(H,dtype=np.float32)[:,None]-top+40+(G['fr']-.5)*120)/18)[:,:,None]
    z=.37;v=(352,(H/2-(top+365))/z+556,z);e=village(G,v,2)
    for n in END:n.on(e,t,c)
    a=ss(seg(t,27.5,28.0))
    if a>0:
        global LOGO
        if LOGO is None:
            l=cv2.imread('../intro-video/assets/remind.png',-1);LOGO=l;print('logo',l.shape)
        l=LOGO;h=46;w=int(l.shape[1]*h/l.shape[0]);l=cv2.resize(l,(w,h),interpolation=cv2.INTER_AREA).astype(np.float32)/255
        b=text('by',88);b=cv2.resize(b,(b.shape[1]//2,b.shape[0]//2),interpolation=cv2.INTER_AREA).astype(np.float32)/255
        x=int(960-(w+62)/2);y=top+1012
        if y+66<=H+20:
            yb=y-14;q=e[yb:yb+b.shape[0],x:x+b.shape[1]];bb=b[:q.shape[0],:,None]*a*.9;e[yb:yb+b.shape[0],x:x+b.shape[1]]=q*(1-bb)+INK*bb
            q=e[y:y+h,x+62:x+62+w];al=(l[:,:,3:] if l.shape[2]==4 else 1-l.min(2,keepdims=True))[:q.shape[0]]*a;e[y:y+h,x+62:x+62+w]=q*(1-al)+l[:q.shape[0],:,:3]*al
    return im*(1-m)+e*m
def out8(im,fr):
    g=rs(fr).randint(-2,3,(H//2,W//2),np.int16);g=np.repeat(np.repeat(g,2,0),2,1)[:,:,None];return np.clip(im*255+g*.5+.5,0,255).astype(np.uint8)
if __name__=='__main__':
    from multiprocessing import Pool
    G=load();md=sys.argv[1]
    if md=='still':
        ts=[float(x) for x in sys.argv[2:]]
        def one(t):cv2.imwrite(f'st/{t:06.2f}.jpg',out8(frame(G,int(round(t*FPS))),0),[1,90])
        os.makedirs('st',exist_ok=True)
        with Pool(4) as p:p.map(one,ts,1)
    else:
        import subprocess
        n=int(sys.argv[2]);K=int(sys.argv[3]) if len(sys.argv)>3 else 4;a,b=[round(DUR*FPS*k/K) for k in(n,n+1)]
        p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s','1920x1080','-r','24','-i','-','-c:v','libx264','-preset','fast','-crf','14','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709:out_range=tv',f'part{n}.mp4'],stdin=subprocess.PIPE)
        for f in range(a,b):p.stdin.write(out8(frame(G,f),f).tobytes())
        p.stdin.close();p.wait()
