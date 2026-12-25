import cv2,numpy as np,sys,json,os
from PIL import Image,ImageDraw,ImageFont
cv2.setNumThreads(1)
W,H,FPS,DUR=1920,1080,24,250/3
PAPER=np.array([222,238,245],np.float32)/255;INK=np.array([32,37,43],np.float32)/255
ss=lambda x:(lambda t:t*t*(3-2*t))(min(1,max(0,x)))
io=lambda x:(lambda t:4*t**3 if t<.5 else 1-(-2*t+2)**3/2)(min(1,max(0,x)))
seg=lambda t,a,b:(t-a)/(b-a)
rs=np.random.RandomState
def fbm(h,w,s,o=4,base=6):
    a=np.zeros((h,w),np.float32);A=1;n=0
    for i in range(o):
        f=base*2**i;a+=A*cv2.resize(rs(s+i).rand(max(2,int(f*h/w)+2),f+2).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);n+=A;A*=.5
    return a/n
def pyr(x,n):
    r=[x]
    for _ in range(n-1):r.append(cv2.resize(r[-1],(r[-1].shape[1]//2,r[-1].shape[0]//2),interpolation=cv2.INTER_AREA))
    return r
def rd(n,ch):
    x=cv2.imread(f'baked/{n}.png',-1);return x[:,:,3].copy() if ch=='a' else x[:,:,:3].copy()
def gran(c,s):   # 안료가 종이 결에 앉음
    h,w=c.shape[:2];g=.92+.16*fbm(h//4,w//4,s,4,int(w/160));g=cv2.resize(g,(w,h));o=np.empty_like(c)
    for i in range(0,h,512):o[i:i+512]=(255-np.clip((255-c[i:i+512].astype(np.float32))*g[i:i+512,:,None],0,255)).astype(np.uint8)
    return o
class Layer:
    """page 좌표 -> 화면. S: 텍스처 배율, (x0,y0): 텍스처 원점"""
    def __init__(s,img,S,x0=0,y0=0,lv=4,border=0):s.p=pyr(img,lv);s.S,s.x0,s.y0,s.b=S,x0,y0,border
    def warp(s,cam):
        cx,cy,z=cam;k=z/s.S;l=0
        while k<.62 and l<len(s.p)-1:k*=2;l+=1
        im=s.p[l];fx=im.shape[1]/s.p[0].shape[1];fy=im.shape[0]/s.p[0].shape[0]
        M=np.array([[z/(s.S*fx),0,W/2+(s.x0-cx)*z],[0,z/(s.S*fy),H/2+(s.y0-cy)*z]],np.float64)
        M[0,2]+=.5*(M[0,0]-1);M[1,2]+=.5*(M[1,1]-1)
        return cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_AREA if 0 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=(s.b,)*3).astype(np.float32)/255
def load():
    G={}
    G['vc']=Layer(gran(rd('village_col','c'),3),2.8,-1340,-380,5,255);G['vi']=Layer(rd('village_ink','a'),2.8,-1340,-380,5);G['vt']=Layer(rd('village_tim','c')[:,:,0],2.8,-1340,-380,5,255)
    # 색이 도착하는 시각(0..1): 복지관 문에서 번져 나감
    h,w=456,848;yy,xx=np.mgrid[0:h,0:w].astype(np.float32);ux=xx*4-1340;uy=yy*4-380
    d=np.hypot(ux-322,(uy-235)*1.75)+(fbm(h,w,17,5,9)-.5)*900;d=(d-d.min())/(d.max()-d.min());G['va']=Layer(np.clip(d,0,1).astype(np.float32)*254,.25,-1340,-380,1,255)
    edge=np.minimum(np.minimum(np.mgrid[0:1140,0:1900][1],1899-np.mgrid[0:1140,0:1900][1]),np.minimum(np.mgrid[0:1140,0:1900][0],1139-np.mgrid[0:1140,0:1900][0])).astype(np.float32)
    m=np.clip((edge-14-46*fbm(1140,1900,5,5,14)**1.0)/3.0,0,1)[:,:,None]
    G['h']=[]
    for i in range(9):
        c=gran(rd(f'hall_{i}_col','c'),8).astype(np.float32);a=rd(f'hall_{i}_ink','a').astype(np.float32)
        G['h'].append((Layer((255-(255-c)*m).astype(np.uint8),1.9,0,0,2,255),Layer((a*np.clip((edge-6)/8,0,1)).astype(np.uint8),1.9,0,0,2)))
    G['rc']=Layer(gran(rd('room_bg_col','c'),4),3,0,0,4,255);G['ri']=Layer(rd('room_bg_ink','a'),3,0,0,4);G['rt']=Layer(rd('room_bg_tim','c')[:,:,0],3,0,0,4,255)
    for n in [f'body{i}' for i in range(3)]+[f'arm{i}' for i in range(6)]:G[n]=(Layer(gran(rd(f'room_{n}_col','c'),6),3,420,330,4,255),Layer(rd(f'room_{n}_ink','a'),3,420,330,4),Layer(rd(f'room_{n}_msk','a'),3,420,330,4))
    h=500;yy,xx=np.mgrid[0:h,0:w].astype(np.float32);q=1920/w;d=np.hypot(xx*q-1282,(yy*q-653)*1.15)+(fbm(h,w,31,5,8)-.5)*620;d=(d-d.min())/(d.max()-d.min());G['ra']=Layer(d.astype(np.float32)*254,w/1920,0,0,1,255)
    for i in range(1,7):G[f'p{i}']=[Layer(gran(rd(f'people_p{i}_col','c'),3),1.4,0,0,4,255),Layer(rd(f'people_p{i}_ink','a'),1.4,0,0,4),Layer(rd(f'people_p{i}_tim','c')[:,:,0],1.4,0,0,4,255)]
    h=540;w=960;yy,xx=np.mgrid[0:h,0:w].astype(np.float32);d=np.hypot(xx*2-960,(yy*2-680)*1.2)+(fbm(h,w,41,5,8)-.5)*520;G['door']=Layer(((d-d.min())/(d.max()-d.min())).astype(np.float32)*254,.5,0,0,1,255)
    G['meet']=(Layer(gran(rd('meet_bg_col','c'),3),1.4,0,0,3,255),Layer(rd('meet_bg_ink','a'),1.4,0,0,3))
    for n in('news','mind'):G[n]=(Layer(gran(rd(f'more_{n}_col','c'),3),1.4,0,0,3,255),Layer(rd(f'more_{n}_ink','a'),1.4,0,0,3))
    for n in 'abc':
        for p in range(4):G['m'+n+str(p)]=(Layer(gran(rd(f'meet_{n}{p}_col','c'),6),1.4,-230,-372,2,255),Layer(rd(f'meet_{n}{p}_ink','a'),1.4,-230,-372,2),Layer(rd(f'meet_{n}{p}_msk','a'),1.4,-230,-372,2))
    G['room']={}
    for n,S_,w,h in(('radio',1.7,1000,580),('town',1.4,1000,790),('market',4.6,360,142),('garden',4.6,360,150),('study',1.7,1000,560),('club',1.7,1000,620)):
        c=gran(rd(f'rooms_{n}_col','c'),5).astype(np.float32);a=rd(f'rooms_{n}_ink','a').astype(np.float32);H_,W_=a.shape;yy,xx=np.mgrid[0:H_,0:W_];u=W_/1900
        e=np.minimum(np.minimum(xx,W_-1-xx),np.minimum(yy,H_-1-yy)).astype(np.float32)/u;m=np.clip((e-(0 if n=='town' else 8)-(12 if n=='town' else 34)*fbm(H_,W_,5,5,14))/3,0,1)[:,:,None]
        G['room'][n]=(Layer((255-(255-c)*m).astype(np.uint8),S_,0,0,3,255),Layer((a*np.clip((e-(4 if n=='town' else 22))/8,0,1)).astype(np.uint8),S_,0,0,3),w,h)
    G['flower']=(rd('rooms_flower_col','c').astype(np.float32)/255,rd('rooms_flower_ink','a').astype(np.float32)/255,rd('rooms_flower_msk','a').astype(np.float32)/255)
    # 창유리: 비가 보이는 곳
    g=Image.new('L',(960,540),0);D=ImageDraw.Draw(g)
    for q in [(153,99,386,298),(404,99,637,298),(153,316,386,637),(404,316,637,637)]:D.rectangle([v/2 for v in q],fill=255)
    D.polygon([(98,300),(98,322),(136,322),(136,300),(144,276),(128,262),(116,258),(100,262),(90,276)],fill=0);G['glass']=Layer(np.array(g),.5,0,0,1)
    n=rd('npc_col','c');a=rd('npc_ink','a');G['npc']=[]
    for i in range(6):
        fr=[]
        for r in range(6):
            s=np.s_[r*330:(r+1)*330,i*200:(i+1)*200];c=gran(n[s].copy(),2);k=a[s].copy();bod=((c.min(2)<244)|(k>60)).astype(np.uint8);bod=cv2.morphologyEx(bod,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));bod[300:]=0
            fr.append((c,k,cv2.GaussianBlur(bod*255,(3,3),0)))
        G['npc'].append(fr)
    t=fbm(H,W,91,3,300)*.6+fbm(H,W,95,2,900)*.4;big=fbm(H,W,99,3,4)
    G['paper']=(PAPER*(1+(t-.5)[:,:,None]*.036+(big-.5)[:,:,None]*.03)).astype(np.float32);G['fr']=fbm(H,W,55,5,12)
    return G
HAND='fonts/NanumPenScript-Regular.ttf';BOLD='notokr900.ttf'
def text(s,size,font=HAND,track=0):
    f=ImageFont.truetype(font,size);w=int(f.getlength(s)+track*len(s))+size//2;im=Image.new('L',(w,int(size*1.5)),0);ImageDraw.Draw(im).text((size*.15,size*.12),s,font=f,fill=255);return np.array(im)
class Note:
    """손글씨. 왼쪽부터 써 나간다. 화면 좌표(또는 카메라에 붙은 좌표)"""
    def __init__(s,txt,x,y,size,t0,rate=13,col=INK,font=HAND,center=False,t1=None,q=2):
        s.a=text(txt,int(size*q),font);s.w=s.a.shape[1]/q;xs=np.where(s.a.max(0)>60)[0];s.x=x-(xs[0]+xs[-1])/2/q if center else x;s.y=y;s.t0=t0;s.d=len(txt)/rate;s.col=col;s.L=Layer(s.a,q,s.x,s.y,4);s.s=txt;s.t1=t1;s.size=size
    def on(s,img,t,cam=(W/2,H/2,1)):
        if t<=s.t0 or (s.t1 and t>s.t1):return
        a=s.L.warp(cam);p=seg(t,s.t0,s.t0+s.d)
        if p<1:
            e=W/2+(s.x-cam[0]+s.w*p)*cam[2];a=a*np.clip((e-np.arange(W))/(14*cam[2]),0,1)[None].astype(np.float32)
        if s.t1:a=a*(1-ss(seg(t,s.t1-.25,s.t1)))
        img*=1-a[:,:,None]*.95;img+=a[:,:,None]*.95*s.col
def arrive(col,field,p,soft=.035):   # 젖은 가장자리: 번지는 앞쪽이 조금 진하다
    if p<=0:return np.ones_like(col)
    if p>=1.15:return col
    k=np.clip((p-field)/soft,0,1);k=k*k*(3-2*k);rim=np.exp(-((p-field-soft*1.1)/(soft*.8))**2)*.18
    return np.clip(1-(1-col)*(k*(1+rim*1.0))[:,:,None],0,1)
def pale(c):                       # 색이 오기 전: 옅은 밑색
    g=c.mean(2,keepdims=True);return 1-(1-(c*.75+g*.25))*.66
def tint(c,f,p):return np.minimum(pale(c),arrive(c,f,p)) if 0<p<1.15 else c if p>0 else pale(c)
def lay(paper,col,ink,ib=1.0):
    i=np.clip(ink*ib,0,1)[:,:,None]*.80;return paper*col*(1-i)+INK*i
def mix(cams,t):
    for (t0,a),(t1,b) in zip(cams,cams[1:]):
        if t<=t1:
            p=io(seg(t,t0,t1));z=np.exp(np.log(a[2])*(1-p)+np.log(b[2])*p);dip=b[3] if len(b)>3 else 0;z*=1-dip*np.sin(np.pi*p)
            if a[2]!=b[2]:q=(1/z-1/a[2])/(1/b[2]-1/a[2]) if not dip else p
            else:q=p
            return a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,z
    return cams[-1][1][:3]
exec(open('story.py').read())
