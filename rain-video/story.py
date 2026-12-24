B=5/3
WHOLE=(352,556,.535);WHOLE2=(352,500,.535)
# ---- 마을 카메라 ----
VC=[(8.2,(352,556,.535)),(8.9,(352,556,.535)),(11.85,(352,552,.555)),(12.8,(66,30,2.3))]   # 옛 시계(t-10)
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
    for nm in(f'arm{n}',f'body{b}'):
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
# ---- 다섯 사람, 하나의 마을 ----  칸 원점(방 그림이 0,0), 화면 자리, 이름표
PX,PY=2040,1290;OV=(3000,1185,.312)
CELL=[('p1',1,0,(330,440,520),3.33,'거동이 불편하셔도',820,60),('p2',2,0,(610,300,430),5.83,'댁에서 돌봄을 받으셔도',590,30),('p3',0,1,(1020,470,500),8.33,'가까운 복지관이 없어도',560,14),('p4',1,1,(710,300,500),10.83,'복지관에 나오신 날에도',470,34)]
RC=[(3.45,(PX+960,PY+540,1.03)),(4.85,OV),(6.35,(3000,1185,.316)),(8.2,(1282,653,1920/544))]
RC2=[(22.35,(1282,653,1920/544)),(24.0,OV),(27.3,(3000,1185,.316))]
TOUCH=5.9
NB=[Note('비 오는 날에도',770,70,190,.35,9,q=1)]+[Note(l,c*PX+x,r*PY+y,190,t+.45,15,q=1) for _,c,r,_,t,l,x,y in CELL]
N1=[Note('어르신의 하루는',2*PX+230,PY+300,250,4.55,15,q=1),Note('저마다 다릅니다.',2*PX+230,PY+590,250,5.05,15,q=1)]
N2=[Note('어디에 계셔도,',2*PX+180,PY+180,240,23.95,14,q=1),Note('복지관은',2*PX+180,PY+470,300,24.6,12,q=1,col=np.array([0x99,0x54,0x0D],np.float32)/255),Note('열려 있습니다.',2*PX+180,PY+790,300,24.95,12,q=1,col=np.array([0x99,0x54,0x0D],np.float32)/255)]
def put(im,scr,x,y,w,cam):         # 화면(16:9)에 마을을 넣는다
    z=cam[2];x0,y0=W/2+(x-cam[0])*z,H/2+(y-cam[1])*z;ww=w*z;hh=ww*9/16
    X,Y=int(np.floor(x0)),int(np.floor(y0));a0,b0,a1,b1=max(0,X),max(0,Y),min(W,X+int(ww)+2),min(H,Y+int(hh)+2)
    if a1<=a0 or b1<=b0:return
    k=ww/W;M=np.array([[k,0,x0-a0],[0,k,y0-b0]]);s=cv2.GaussianBlur(scr,(0,0),.4/k) if k<.6 else scr
    s=cv2.warpAffine(s,M,(a1-a0,b1-b0),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);yy,xx=np.mgrid[b0:b1,a0:a1].astype(np.float32)
    m=(np.clip(xx+.5-x0,0,1)*np.clip(x0+ww-xx-.5,0,1)*np.clip(yy+.5-y0,0,1)*np.clip(y0+hh-yy-.5,0,1))[:,:,None]
    im[b0:b1,a0:a1]=im[b0:b1,a0:a1]*(1-m)+s*m
def people(G,im,cam,t,scr,p,on):      # 나머지 네 칸
    for n,c,r,sc,t0,*_ in CELL:
        x,y=c*PX,r*PY;q=(cam[0]-x,cam[1]-y,cam[2])
        if (W/2-q[0]*q[2])>W or (H/2-q[1]*q[2])>H or (W/2+(1920-q[0])*q[2])<0 or (H/2+(1080-q[1])*q[2])<0:continue
        col,ink,tm=[L.warp(q) for L in G[n]];i=ink*1.35;d=1
        if t<t0+1.4:
            f=np.clip((W/2+0-q[0]*q[2]-np.arange(W))/(-1920*q[2]),0,1)[None].astype(np.float32);u=seg(t,t0,t0+.9);i=i*np.clip((u*1.15-f)/.1,0,1);d=ss(seg(t,t0+.25,t0+1.3))
        f=np.clip(np.hypot(np.arange(W)[None]-(W/2+(960-q[0])*q[2]),np.arange(H)[:,None]-(H/2+(540-q[1])*q[2]))/(1150*q[2])+(G['fr']-.5)*.5,0,1).astype(np.float32)
        pp=(p*1.5-.12*(c+r)) if p>0 else 0;j=1-(1-tint(col,f,max(0,pp)))*d;j=np.clip(i,0,1)[:,:,None]*.8*1.0,j;im=im*j[1]*(1-j[0])+INK*j[0]
        if scr is not None and on:put(im,scr,x+sc[0],y+sc[1],sc[2],cam)
        elif t>t0+1.4:pass
    return im
def cell(G,i,t,fr):                # 한 분씩 크게
    if i==0:
        im=room(G,(960,540,1+.012*seg(t,0,3.3)),t,fr,None,0,0);NB[0].on(im,t);return im
    n,c,r,sc,t0,*_=CELL[i-1];cam=(c*PX+960,r*PY+540,1.0+.03*seg(t,t0,t0+2.9));q=(cam[0]-c*PX,cam[1]-r*PY,cam[2])
    col,ink=G[n][0].warp(q),G[n][1].warp(q);im=lay(G['paper'],pale(col),ink,1.0);NB[i].on(im,t,cam);return im
def scene(G,cam,t,fr,scr,p,tap):
    im=room(G,cam,t,fr,scr,p,tap);im=people(G,im,cam,t+20,scr,p,t>TOUCH)
    for n in NB:
        n.on(im,99,cam)
    return im
CAPS=[(22.6,25.0,'앉아서 따라 하는 아침 체조'),(25.3,33.3,'집에서 듣는 대학 강의'),(33.75,36.75,'말로 남기는 내 이야기'),(37.05,39.65,'함께 듣는 추억의 라디오'),(39.97,42.57,'지도에서 만나는 고향 이야기'),(42.88,45.48,'놀면서 하는 기억력 놀이'),(45.8,48.5,'날마다 돌보는 내 꽃밭')]
CN=[Note(s,960,905,132,a+.15,17,center=True,t1=b) for a,b,s in CAPS]
LEC=[('401','한국사','역사는 어떻게 아는가'),('301','별과 하늘','밤하늘을 올려다보면'),('701','클래식 음악','바흐의 아리아'),('601','미술사','미술의 시작'),('201','경제학','경제학이란 무엇인가')]
LT,LD=27.0,1.3
def bold(size,s):return text(s,size,'notokr900.ttf').astype(np.float32)/255
def slide(G,i):                    # 강의 화면 한 장 (1120x630)
    k=('sl',i)
    if k in G:return G[k]
    e=np.full((630,1120,3),1,np.float32)*np.array([.93,.97,.985],np.float32);im=G['lec'][i].astype(np.float32)/255;q=min(600/im.shape[1],540/im.shape[0]);j=cv2.resize(im,None,fx=q,fy=q,interpolation=cv2.INTER_AREA);h,w=j.shape[:2];x=40+(600-w)//2;y=(630-h)//2;e[y:y+h,x:x+w]=j*.96+.02
    def put(a,x,y,c):a=a[:min(a.shape[0],630-y),:1120-x,None];e[y:y+a.shape[0],x:x+a.shape[1]]=e[y:y+a.shape[0],x:x+a.shape[1]]*(1-a)+np.array(c,np.float32)*a
    put(bold(76,LEC[i][1]),660,170,BLUE);put(bold(60,'첫걸음'),662,268,BLUE);put(bold(36,LEC[i][2]),666,390,INK);G[k]=e;return e
def lecture(G,t):
    im=G['paper'].copy();x,y,w,h=560,60,1200,675
    u=min(len(LEC)-1e-4,max(0,(t-LT)/LD));i=int(u);v=io(((u-i)*LD-.0)/.38) if i>0 else 1
    a=slide(G,i);sc=a if v>=1 else np.hstack([slide(G,i-1),a])[:,int(1120*v):int(1120*v)+1120]
    d=np.zeros((H,W),np.uint8);rr=lambda m,p,q,r_,c:(cv2.rectangle(m,(p[0]+r_,p[1]),(q[0]-r_,q[1]),c,-1),cv2.rectangle(m,(p[0],p[1]+r_),(q[0],q[1]-r_),c,-1),[cv2.circle(m,z,r_,c,-1,cv2.LINE_AA) for z in((p[0]+r_,p[1]+r_),(q[0]-r_,p[1]+r_),(p[0]+r_,q[1]-r_),(q[0]-r_,q[1]-r_))])
    cv2.ellipse(d,(1160,812),(520,18),0,0,360,70,-1,cv2.LINE_AA);s_=cv2.GaussianBlur(d,(0,0),8).astype(np.float32)[:,:,None]/255;im=im*(1-s_)+INK*s_
    for g,c in((30,INK),(26,np.array([.50,.43,.37],np.float32))):
        for p,q,r_ in(((x-g,y-g),(x+w+g,y+h+g),34),((x+420-(g-26),y+h+26),(x+w-420+(g-26),y+h+70+(g-26)),6)):
            d[:]=0;rr(d,p,q,r_,255);m=d.astype(np.float32)[:,:,None]/255;im=im*(1-m)+G['paper']*c*m
    im[y:y+h,x:x+w]=cv2.resize(sc,(w,h),interpolation=cv2.INTER_LINEAR)*(G['paper'][y:y+h,x:x+w]/PAPER*.5+.5)
    c,k,m=[L.warp((1565,558,.86)) for L in G['body0']];m=m[:,:,None];k=k[:,:,None]*.8;im=((im*(1-m)+G['paper']*m)*c)*(1-k)+INK*k
    y=np.arange(H,dtype=np.float32)[:,None];m=ss_a((y-900+(G['fr']-.5)*110)/16)[:,:,None];return im*(1-m)+G['paper']*m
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
OPEN=Note('그래서, 마을을 열었습니다.',60,925,100,9.6,17,t1=12.15)
BLUE=np.array([0x99,0x54,0x0D],np.float32)/255
END=[Note('모두의 복지관',960,1080+706,116,0,99,col=BLUE,font=BOLD,center=True),Note('우리 복지관에도 마을을 열어 보세요',960,1080+872,96,27.15,19,center=True)]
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
            y=np.arange(H,dtype=np.float32)[:,None];m=ss_a((y-(1090-245*k)+(G['fr']-.5)*230)/16)[:,:,None];img=img*(1-m)+G['paper']*m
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
    t=fr/FPS;o=t-10                # o: 30초판의 시계
    def V1(o=o):return village(G,mix(VC,o),seg(o,8.33,10.4)*1.18,None if o>8.1 else (o-TOUCH)*10)
    def V2(o):
        cam=mix(VC2,o);im=village(G,cam,2);ps=[]
        for w,x,y,d in NPCS:ps.append((w,x+(d*(o-14.7)*30 if d and o<18.5 else 0),y+(d*(o-14.7)*15 if d and o<18.5 else 0),bool(d) and o<18.5))
        x,y,mv=walkpos(WALK2 if o<18.7 else WALK3,o);ps.append((0,x,y,mv))
        for w,x,y,mv in sorted(ps,key=lambda q:q[2]):npc(G,im,cam,w,x,y,fr,mv,1.0)
        if o>18.9:SIGN.on(im,o,cam);leader(im,o,cam)
        return im
    WV=lambda:village(G,WHOLE,2)
    if t<13.45:
        i=max(k for k in range(5) if t>=CUT[k]);im=cell(G,i,t,fr) if i==0 else wet(G,lambda:cell(G,i-1,t,fr),lambda:cell(G,i,t,fr),t,CUT[i]-.0,CUT[i]+.6,(960,560));return im
    if o<8.2:
        c=mix(RC,o);im=scene(G,c,o,fr,V1() if o>TOUCH else None,0,io(seg(o,TOUCH-.5,TOUCH)))
        for n in N1:n.on(im,o,c)
        return im
    lib=lambda:V2(t-14)
    S_=[(0,V1),(22.15,lambda:hall(G,o)),(24.95,lambda:V2(o)),(26.75,lambda:lecture(G,t)),(33.33,lib),(36.67,lambda:place(G,'radio',t,36.67,fr)),(39.58,lambda:place(G,'town',t,39.58,fr)),(42.5,lambda:place(G,'market',t,42.5,fr)),(45.42,lambda:place(G,'garden',t,45.42,fr)),(48.33,WV)]
    if t<E0+22.35:
        i=max(k for k in range(len(S_)) if t>=S_[k][0]);im=S_[i][1]() if i==0 else wet(G,S_[i-1][1],S_[i][1],t,S_[i][0],S_[i][0]+.65,(960,480))
        if i==0:OPEN.on(im,o)
        im=strip(G,im,t)
        for n in CN:n.on(im,t)
        return im
    e=t-E0;c=mix(RC2,e);up=H*io(seg(e,26.6,27.45));q=(c[0],c[1]+up/c[2],c[2])
    im=scene(G,q,e,fr,WV(),seg(e,23.0,25.2)*1.18,1-io(seg(e,24.2,25.0)))
    for n in N2:n.on(im,e,q)
    return endpage(G,im,int(round(H-up)),e) if up>0 else im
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
