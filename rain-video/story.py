B=5/3
WHOLE=(352,556,.535);WHOLE2=(352,500,.535)
# ---- 마을 카메라 ----
VC=[(8.2,(352,556,.535)),(8.9,(352,556,.535)),(11.85,(352,552,.555)),(12.8,(66,30,2.3))]
VC2=[(14.7,(55,560,2.2)),(18.25,(300,640,2.2)),(19.35,(-215,185,2.35,.42)),(21.55,(-222,178,2.45)),(22.95,(352,556,.535)),(23.3,(352,556,.535))]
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
CELL=[('p1',1,0,(330,440,520),1.75,'거동이 불편하셔도',930,84),('p2',2,0,(610,300,430),2.35,'댁에서 돌봄을 받으셔도',590,30),('p3',0,1,(1020,470,500),2.95,'가까운 복지관이 없어도',560,14),('p4',1,1,(710,300,500),3.55,'복지관에 나오신 날에도',470,34)]
RC=[(0,(960,540,1.0)),(1.35,(960,540,1.0)),(2.75,OV),(6.35,(3000,1185,.316)),(8.2,(1282,653,1920/544))]
RC2=[(22.35,(1282,653,1920/544)),(24.0,OV),(27.3,(3000,1185,.316))]
TOUCH=5.9
NB=[Note('비 오는 날에도',770,70,190,.35,9,q=1)]+[Note(l,c*PX+x,r*PY+y,190,t+.45,17,q=1) for _,c,r,_,t,l,x,y in CELL]
N1=[Note('어르신의 하루는',2*PX+230,PY+300,250,4.45,15,q=1),Note('저마다 다릅니다.',2*PX+230,PY+590,250,4.95,15,q=1)]
N2=[Note('어디에 계셔도,',2*PX+180,PY+180,240,23.95,14,q=1),Note('복지관은',2*PX+180,PY+470,300,24.6,12,q=1,col=np.array([0x99,0x54,0x0D],np.float32)/255),Note('열려 있습니다.',2*PX+180,PY+790,300,24.95,12,q=1,col=np.array([0x99,0x54,0x0D],np.float32)/255)]
def put(im,scr,x,y,w,cam):         # 화면(16:9)에 마을을 넣는다
    z=cam[2];x0,y0=W/2+(x-cam[0])*z,H/2+(y-cam[1])*z;ww=w*z;hh=ww*9/16
    X,Y=int(np.floor(x0)),int(np.floor(y0));a0,b0,a1,b1=max(0,X),max(0,Y),min(W,X+int(ww)+2),min(H,Y+int(hh)+2)
    if a1<=a0 or b1<=b0:return
    k=ww/W;M=np.array([[k,0,x0-a0],[0,k,y0-b0]]);s=cv2.GaussianBlur(scr,(0,0),.4/k) if k<.6 else scr
    s=cv2.warpAffine(s,M,(a1-a0,b1-b0),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);yy,xx=np.mgrid[b0:b1,a0:a1].astype(np.float32)
    m=(np.clip(xx+.5-x0,0,1)*np.clip(x0+ww-xx-.5,0,1)*np.clip(yy+.5-y0,0,1)*np.clip(y0+hh-yy-.5,0,1))[:,:,None]
    im[b0:b1,a0:a1]=im[b0:b1,a0:a1]*(1-m)+s*m
def people(G,im,cam,t,scr,p):      # 나머지 네 칸
    if cam[2]>.97:return im
    for n,c,r,sc,t0,*_ in CELL:
        x,y=c*PX,r*PY;q=(cam[0]-x,cam[1]-y,cam[2])
        if (W/2-q[0]*q[2])>W or (H/2-q[1]*q[2])>H or (W/2+(1920-q[0])*q[2])<0 or (H/2+(1080-q[1])*q[2])<0:continue
        col,ink,tm=[L.warp(q) for L in G[n]];i=ink*1.35;d=1
        if t<t0+1.4:
            f=np.clip((W/2+0-q[0]*q[2]-np.arange(W))/(-1920*q[2]),0,1)[None].astype(np.float32);u=seg(t,t0,t0+.9);i=i*np.clip((u*1.15-f)/.1,0,1);d=ss(seg(t,t0+.25,t0+1.3))
        f=np.clip(np.hypot(np.arange(W)[None]-(W/2+(960-q[0])*q[2]),np.arange(H)[:,None]-(H/2+(540-q[1])*q[2]))/(1150*q[2])+(G['fr']-.5)*.5,0,1).astype(np.float32)
        pp=(p*1.5-.12*(c+r)) if p>0 else 0;j=1-(1-tint(col,f,max(0,pp)))*d;j=np.clip(i,0,1)[:,:,None]*.8*1.0,j;im=im*j[1]*(1-j[0])+INK*j[0]
        if scr is not None and t>TOUCH:put(im,scr,x+sc[0],y+sc[1],sc[2],cam)
        elif t>t0+1.4:pass
    return im
def scene(G,cam,t,fr,scr,p,tap):
    im=room(G,cam,t,fr,scr,p,tap);im=people(G,im,cam,t,scr,p)
    for n in NB:
        if t<20 or cam[2]<.9:n.on(im,t,cam)
    return im
CAPS=[(12.6,15.0,'앉아서 따라 하는 아침 체조'),(15.35,18.45,'집에서 듣는 대학 강의'),(18.95,21.75,'말로 남기는 내 이야기')]
CN=[Note(s,960,905,132,a+.2,16,center=True,t1=b) for a,b,s in CAPS]
OPEN=Note('그래서, 마을을 열었습니다.',60,925,100,9.6,17,t1=12.15)
BLUE=np.array([0x99,0x54,0x0D],np.float32)/255
END=[Note('모두의 복지관',960,1080+706,116,0,99,col=BLUE,font=BOLD,center=True),Note('우리 복지관에도 마을을 열어 보세요',960,1080+872,96,27.0,19,center=True)]
LOGO=None
SIGN=Note('자서전 도서관',-585,-22,44,19.45,12,q=5,t1=22.3)
def leader(im,t,cam):
    P=[(-400,13),(-371,52),(-338,74),(-309,92)];p=ss(seg(t,20.0,20.4))*(1-ss(seg(t,22.0,22.3)))
    if p<=0:return
    q=np.array(P,float);u=np.linspace(0,1,40)*p;x=np.interp(u,[0,.33,.66,1],q[:,0]);y=np.interp(u,[0,.33,.66,1],q[:,1])+np.sin(u*9)*1.2
    a=np.zeros((H,W),np.uint8);pt=np.stack([(W/2+(x-cam[0])*cam[2])*8,(H/2+(y-cam[1])*cam[2])*8],1).astype(np.int32);cv2.polylines(a,[pt],False,255,4,cv2.LINE_AA,3);a=a[:,:,None].astype(np.float32)/255*.92;im*=1-a;im+=a*INK
def strip(G,img,t):
    for a,b,_ in CAPS:
        k=ss(seg(t,a,a+.4))*(1-ss(seg(t,b-.3,b)))
        if a==12.6:k=0
        if k>0:
            y=np.arange(H,dtype=np.float32)[:,None];m=ss_a((y-(1090-245*k)+(G['fr']-.5)*230)/16)[:,:,None];img=img*(1-m)+G['paper']*m
    return img
def ss_a(x):x=np.clip(x,0,1);return x*x*(3-2*x)
def wet(G,A,Bb,t,a,b,c):   # 장면 전환: 새 그림이 물감처럼 번져 들어옴
    if t<=a:return A()
    if t>=b:return Bb()
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);d=np.hypot(xx-c[0],yy-c[1])/1500+(G['fr']-.5)*.34+.1;p=ss(seg(t,a,b))*1.55-.15;k=ss_a((p-d)/.05)[:,:,None];rim=np.exp(-((p-d)/.035)**2)[:,:,None]*.16
    return (A()*(1-k)+Bb()*k)*(1-rim*np.array([.35,.5,.6],np.float32))
def frame(G,fr):
    t=fr/FPS
    def V1():
        cam=mix(VC,t);p=seg(t,8.33,10.4)*1.18
        im=village(G,cam,p,None if t>8.1 else (t-TOUCH)*10)
        return im
    def V2():
        cam=mix(VC2,t);im=village(G,cam,2);ps=[]
        for w,x,y,d in NPCS:
            x2=x+(d*(t-14.7)*30 if d else 0);y2=y+(d*(t-14.7)*15 if d else 0);ps.append((w,x2,y2,bool(d)))
        K=WALK2 if t<18.7 else WALK3;x,y,mv=walkpos(K,t);ps.append((0,x,y,mv))
        if cam[2]>.7:
            for w,x,y,mv in sorted(ps,key=lambda q:q[2]):npc(G,im,cam,w,x,y,fr,mv,1.0)
        if t>18.9:SIGN.on(im,t,cam);leader(im,t,cam)
        return im
    if t<8.2:
        c=mix(RC,t);im=scene(G,c,t,fr,V1() if t>TOUCH else None,0,io(seg(t,TOUCH-.5,TOUCH)))
        for n in N1:n.on(im,t,c)
        return im
    if t<12.15:im=V1();OPEN.on(im,t);im=im
    elif t<14.95:im=wet(G,V1,lambda:hall(G,t),t,12.15,12.85,(960,560))
    elif t<22.35:im=wet(G,lambda:hall(G,t),V2,t,14.95,15.7,(960,300))
    else:
        c=mix(RC2,t);up=H*io(seg(t,26.35,27.25));q=(c[0],c[1]+up/c[2],c[2])
        im=scene(G,q,t,fr,V2(),seg(t,23.0,25.2)*1.18,1-io(seg(t,24.2,25.0)))
        for n in N2:n.on(im,t,q)
        if up>0:im=endpage(G,im,int(round(H-up)),t)
        return im
    if t>=12.15:im=strip(G,im,t)
    for n in CN:n.on(im,t)
    return im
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
