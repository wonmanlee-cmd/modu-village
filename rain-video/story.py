B=5/3
WHOLE=(352,556,.535);WHOLE2=(352,500,.535)
# ---- 마을 카메라 ----
VC=[(6.9,(352,556,.535)),(8.35,(420,215,1.15)),(8.75,(420,215,1.2)),(10.45,(352,556,.535)),(11.85,(352,556,.545)),(12.8,(66,30,2.3))]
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
    q=np.s_[y0-Y:y1-Y,x0-X:x1-X];d=np.s_[y0:y1,x0:x1];c,k,m=c[q],k[q][:,:,None]*.93,m[q][:,:,None]
    img[d]=(img[d]*(1-m)+G['paper'][d]*m)*c*(1-k)+INK*k
def village(G,cam,p,inkT=None):
    ib=1.0+.55*ss((.9-cam[2])/.4);ink=G['vi'].warp(cam)
    if inkT is not None:ink=ink*np.clip((inkT-G['vt'].warp(cam)*10.04)/.25,0,1)
    if p<=0:return lay(G['paper'],np.ones((H,W,3),np.float32),ink,ib)
    return lay(G['paper'],arrive(G['vc'].warp(cam),G['va'].warp(cam),p) if p<1.15 else G['vc'].warp(cam),ink,ib)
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
    c=G['rc'].warp(cam);i=G['ri'].warp(cam);it=.55+t*1.1
    if it<2.6:i=i*np.clip((it-G['rt'].warp(cam)*10.04)/.2,0,1)
    f=G['ra'].warp(cam);b=fr//2%6//2 if fr%48<40 else 0;n=min(5,max(0,int(round(tap*5))));al=ss(seg(t,.15,.5)) if t<1 else 1
    rn=rain(G,fr,cam,p);bd=[]
    for nm in(f'arm{n}',f'body{b}'):
        L=G[nm];m=L[2].warp(cam)[:,:,None];bd.append((m,L[0].warp(cam),L[1].warp(cam)));rn=rn*(1-m[:,:,0])
    img=lay(G['paper'],arrive(c,f,p),i);rc=np.array([.60,.47,.36],np.float32);rc=INK*(1-min(1,max(0,p)))+rc*min(1,max(0,p));k=rn[:,:,None]*.72;img=img*(1-k)+rc*k
    # 태블릿 화면
    z=cam[2];x0,y0=W/2+(1010-cam[0])*z,H/2+(500-cam[1])*z;w,h=544*z,306*z
    if scr is not None:
        M=np.array([[w/W,0,x0],[0,h/H,y0]]);s=scr
        if w/W<.6:s=cv2.GaussianBlur(scr,(0,0),.5*W/w*.8)
        s=cv2.warpAffine(s,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT);a=cv2.warpAffine(np.ones((H,W),np.float32),M,(W,H))[:,:,None];ln=np.clip(i*(G['ri'].warp(cam)>.9)*0,0,1)[:,:,None];img=img*(1-a)+s*a
    for m,cc,ik in bd:
        ik=ik[:,:,None]*.93;img=((img*(1-m)+G['paper']*m)*arrive(cc,f,p))*(1-ik)+INK*ik
    return img
RC=[(0,(960,540,1.0)),(5.45,(985,545,1.035)),(6.95,(1282,653,1920/544))]
RC2=[(22.35,(1282,653,1920/544)),(24.0,(960,540,1.0)),(26.05,(960,545,1.0)),(27.05,(960,1645,1.0))]
N=[Note('비 오는 날,',760,70,128,.55,9),Note('오늘은 복지관에 못 갔습니다.',760,232,104,1.6,11),
   Note('복지관에 오기 어려운 날에도,',760,82,96,23.9,17),Note('복지관은 열려 있습니다.',760,212,128,24.75,14,col=np.array([0x99,0x54,0x0D],np.float32)/255)]
CAPS=[(12.6,15.0,'앉아서 따라 하는 아침 체조'),(15.35,18.45,'집에서 듣는 대학 강의'),(18.95,21.75,'말로 남기는 내 이야기')]
CN=[Note(s,960,905,132,a+.2,16,center=True,t1=b) for a,b,s in CAPS]
OPEN=Note('그래서, 마을을 열었습니다.',60,925,100,9.95,17,t1=12.15)
BLUE=np.array([0x99,0x54,0x0D],np.float32)/255
END=[Note('모두의 복지관',960,1080+706,116,0,99,col=BLUE,font=BOLD,center=True),Note('우리 복지관에도 마을을 열어 보세요',960,1080+872,96,26.75,19,center=True)]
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
        cam=mix(VC,t);p=ss(seg(t,8.35,11.0))*1.2 if t>8.35 else 0;p=seg(t,8.35,10.9)*1.18
        im=village(G,cam,p,None if t>8 else (t-5.15)*6.2)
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
    if t<6.95:
        tap=io(seg(t,4.55,5.05));scr=V1() if t>5.1 else G['paper'];im=room(G,mix(RC,t),t,fr,scr,0,tap)
        c=mix(RC,t)
        for n in N[:2]:n.on(im,t,c)
        return im
    if t<12.15:im=V1();OPEN.on(im,t);im=im
    elif t<14.95:im=wet(G,V1,lambda:hall(G,t),t,12.15,12.85,(960,560))
    elif t<22.35:im=wet(G,lambda:hall(G,t),V2,t,14.95,15.7,(960,300))
    else:
        c=mix(RC2,t);im=room(G,c,t,fr,V2(),seg(t,23.0,25.3)*1.18,1-io(seg(t,24.2,25.0)))
        for n in N[2:]:n.on(im,t,c)
        if t>26.05:im=endpage(G,im,c,t)
        return im
    if t>=12.15:im=strip(G,im,t)
    for n in CN:n.on(im,t)
    return im
def endpage(G,im,c,t):
    top=int(round(H/2+(1080-c[1])*c[2]))
    if top>=H:return im
    # 종이 아래쪽: 작은 마을 한 장과 이름
    m=ss_a((np.arange(H,dtype=np.float32)[:,None]-top+40+(G['fr']-.5)*120)/18)[:,:,None]
    z=.37;v=(352,(H/2-(top+365))/z+556,z);e=village(G,v,2)
    for n in END:n.on(e,t,c)
    a=ss(seg(t,27.3,27.9))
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
