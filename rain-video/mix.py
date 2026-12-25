import sys,numpy as np,soundfile as sf
sys.path.insert(0,'engine')
import pluck as P,sfx as X
from scipy.signal import fftconvolve
SR=X.SR;N=round(250/3*SR);B=5/3;b=B/3;R=np.random.default_rng(3)
def bus():return np.zeros((N+SR*4,2),np.float32)
mus,fx,amb=bus(),bus(),bus()
RAW=0;TS=lambda t:np.asarray(t)+5/3*(np.asarray(t)>=14.95)+10/3*(np.asarray(t)>=33.2)+65/3*(np.asarray(t)>=48.33)   # 다섯 사람 장면 한 마디, 강의 장면 두 마디, 꽃밭 다음 네 곳 일곱 마디, 광장 인사와 온라인 마을 여섯 마디 늘림
def put(bf,x,t,g=1,pan=0,raw=0):
    i=int((t if raw or RAW else float(TS(t)))*SR);x=np.asarray(x,np.float32)[:len(bf)-i];a=(pan+1)*np.pi/4;bf[i:i+len(x),0]+=x*g*np.cos(a)*1.2;bf[i:i+len(x),1]+=x*g*np.sin(a)*1.2
hum=lambda:R.normal(0,.007)
def g(p,t,d=2.2,v=.6,pan=-.15,k=1):put(mus,P.pluck('nylon_guitar',p,d,vel=v),max(0,t+hum()),.5*k,pan)
def bass(p,t,v=.6):put(mus,P.pluck('upright_bass_pizz',p,1.5,vel=v),t,.5,0)
def box(p,t,v=.4):put(mus,P.pluck('music_box',p,2.2,vel=v),t+hum(),.13,.35)
# 0~16초: 한 분씩. 천천히 펼친 화음
A0=[('A2','E3','C4','B3'),('F2','C3','A3','C4'),('C3','G3','E4','D4'),('G2','D3','B3','D4'),('A2','E3','C4','E4'),('F2','C3','A3','G3')]
for i,t0 in enumerate([0,3.33,5.83,8.33,10.83,13.33]):
    for j,p in enumerate(A0[i]):g(p,t0+.12+j*b,3,.42,k=.8)
    if i:box(P.midi(A0[i][2])+12,t0+.12+3*b,.35)
for j,p in enumerate(('D3','A3','F4','E4')):put(mus,P.pluck('nylon_guitar',p,3,vel=.42),15.0+.12+j*b,.4,-.15,1)
for t,p in [(15.0,'G2'),(15.5,'D3')]:g(p,t,3,.42,k=.8)
D=10
for i,p in enumerate(['G4','B4','D5','G5']):put(mus,P.pluck('harp',p,3,vel=.4),D+6.67+i*b*.75,.3,.2)
put(mus,P.pluck('nylon_guitar','G2',3,vel=.5),D+6.67,.4,-.1);put(mus,P.pluck('nylon_guitar','D3',3,vel=.5),D+7.5,.35,-.1)
# 18.33초부터 왈츠. 11마디부터 32마디까지
CH={'C':('C2',['G3','C4','E4']),'G':('G2',['G3','B3','D4']),'Am':('A2',['A3','C4','E4']),'F':('F2',['A3','C4','F4']),'Em':('E2',['G3','B3','E4']),'D':('D2',['A3','C4','F4']),'G7':('G2',['F3','B3','D4'])}
PR=['C','G','Am','Em','F','C','D','G7','C','F','G7','C','F','G7','C','C']
ME=[[('E5',0,2),('G5',2,1)],[('D5',0,2),('B4',2,1)],[('C5',0,1),('D5',1,1),('E5',2,1)],[('B4',0,3)],[('A4',0,2),('C5',2,1)],[('G4',0,1),('C5',1,1),('E5',2,1)],[('F5',0,2),('E5',2,1)],[('D5',0,3)],
    [('E5',0,2),('G5',2,1)],[('A5',0,1),('G5',1,1),('F5',2,1)],[('E5',0,1),('D5',1,1),('B4',2,1)],[('C5',0,2),('E5',2,1)],[('F5',0,2),('A5',2,1)],[('G5',0,1),('F5',1,1),('D5',2,1)]]
SEQ=[0,1,2,3,4,5,6,7,8,9,10,11,6,7,0,1,2,3,4,5,6,7,8,9,10,11,4,6,7,2,3,8,11,9,12,13]   # 36마디
RAW=1
for k,n in enumerate(SEQ):
    t0=(k+12)*B;root,ch=CH[PR[n]];soft=.82 if k>=33 else 1.0
    bass(root,t0,.62*soft);[g(p,t0+b+i*.012,1.0,.34*soft,k=.75) for i,p in enumerate(ch)];[g(p,t0+2*b+i*.012,1.0,.28*soft,k=.7) for i,p in enumerate(ch)]
    for p,o,d in ME[n]:
        g(p,t0+o*b,d*b+1.3,.72*soft,.1,1.15)
        if n in(0,1,4,5,8,9) or k>11:box(P.midi(p)+12,t0+o*b,.33)
RAW=0
# 53.33초: 마지막 화음이 펼쳐지고 울림만
E=80/3
for i,p in enumerate(['C2','G2','E3','G3','C4','E4','G4','C5']):g(p,E+26.67+i*.085,4.5,.55,(i-4)*.08,.95)
for i,p in enumerate(['E5','G5','C6']):box(P.midi(p)+0,E+27.8+i*b,.4)
# 빗소리: 창밖 소리. 화면 속으로 들어가면 멀어지고, 돌아오면 조용히
n=N+SR*4;t=np.arange(n)/SR;w=X.bp(np.resize(X.noise(n/SR),n),900,7000)*.5+X.bp(np.resize(X.noise(n/SR),n),250,900)*.35
drop=np.zeros(n);k=R.random(n)<55/SR;drop[k]=R.random(k.sum())**3;drop=X.bp(np.convolve(drop,np.exp(-np.arange(400)/60),'same'),1500,8000)*2.2
env=np.interp(t,TS([0,.05,3.2,4.2,15,16.5,18,E+22.9,E+24.2,E+26.3,E+27.6,70]),[.75,1,1,.3,.28,.1,0,0,.22,.2,0,0])
rn=(w/np.std(w)*.030+drop/np.std(drop)*.010)*env;amb[:,0]+=rn;amb[:,1]+=np.roll(rn,331)*.95
# 마을: 새소리 조금
for q in (19.1,20.6,25.4,26.4,34.0,35.6,45.9,47.2):
    for j in range(R.integers(2,5)):
        d=.09;tt=np.arange(int(d*SR))/SR;f=R.uniform(3200,4200);put(amb,np.sin(2*np.pi*(f*tt+R.uniform(-4000,5000)*tt**2))*np.hanning(len(tt)),q+j*.13,.04,R.uniform(-.7,.7))
def pen(t,d,v=1,pan=0):      # 펜촉이 종이를 긁는 소리
    x=X.bp(X.noise(d),1800,7000);m=np.interp(np.arange(len(x)),np.linspace(0,len(x),max(3,int(d*14))),R.uniform(.15,1,max(3,int(d*14))));put(fx,x*m*np.clip(np.minimum(np.arange(len(x)),len(x)-np.arange(len(x)))/800,0,1),t,.020*v,pan)
def brush(t,d,v=1,pan=0):    # 젖은 붓
    x=X.bp(X.noise(d),350,3200);e=np.sin(np.pi*np.linspace(0,1,len(x))**.6)**1.3;put(fx,x*e*(1+.25*np.sin(np.arange(len(x))/SR*2*np.pi*7)),t,.034*v,pan)
pen(0,.8,1,-.3)
for t0,d in [(.35,.8),(3.78,.6),(6.28,.8),(8.78,.8),(11.28,.8),(13.95,1.1),(19.6,.9),(22.75,.9),(25.45,.8),(33.75,1.0),(34.3,.35),(37.2,.8),(40.1,.9),(43.0,.8),(45.95,.8),(50.0,.6),(50.75,.9),(E+27.0,1.0)]:pen(t0,d,.9)
put(fx,X.thump(.5,150)[:int(.2*SR)],15.92,.10);put(fx,P.pluck('music_box','G5',2,vel=.5),15.94,.16,.2);pen(16.0,1.2,.7,.3)
brush(18.3,2.4,1.4)
for t0 in (3.33,5.83,8.33,10.83,13.33,14.96,22.15,24.95,26.75,33.33,36.67,39.58,42.5,45.42):brush(t0,.8,.9)
brush(49.6,2.2,1.2)
for t0,d in [(16.4,1.6),(E+26.6,.8)]:put(fx,X.bp(X.noise(d),200,1100)*np.hanning(int(round(d*SR))),t0,.018)
for i in range(1,10):put(fx,X.bp(X.noise(.3),500,2600)*np.hanning(int(round(.3*SR))),26.95+5/3+i*.971,.024,0,1)   # 강의 화면 넘김
for i in range(6):put(fx,X.step(.4),25.2+i*.36,.035,-.1+i*.03)
for j in range(4):box(['E5','G5','A5','C6'][j],46.4+j*.22,.35)                                          # 꽃이 핀다
# 꽃밭 다음 네 곳은 53.33초부터, 광장 인사는 영상 65초부터 (raw)
MT=65;_ts,TS=TS,lambda t:np.asarray(t)
for i in range(4):brush(160/3+i*35/12,.8,.9);pen(160/3+i*35/12+.45,.85,.9)
pen(160/3+3*35/12+1.15,.5,1.1,.1)   # 마음 날씨에 동그라미
brush(MT,.8,.9);pen(MT+.4,.9,.9)
for a,z,pn in((.1,1.25,-.4),(.7,1.9,.4),(3.75,5.0,0)):
    for i in range(int((z-a)*5.4)):put(fx,X.step(.4),MT+a+i/5.4,.03,pn)
for q,ns,pn in((1.35,('E5','G5'),-.3),(2.05,('G5','C6'),0),(2.85,('A5','C6'),.3)):
    for j,p in enumerate(ns):put(mus,P.pluck('music_box',p,2,vel=.4),MT+q+j*.13,.16,pn)
brush(MT+5,.8,.9);pen(MT+5.4,1.1,.9)
for i in range(20):put(fx,X.step(.4),MT+5.2+i/5,.022,-.3+i*.03)
for q in(5.75,6.7,8.6):put(mus,P.pluck('music_box','C6',2,vel=.35),MT+q,.13,0)
for j,p in enumerate(('E5','G5','A5','C6')):put(mus,P.pluck('music_box',p,2,vel=.35),MT+7.7+j*.25,.13,.2)   # 건물마다 몇 분이 계신지 뜬다
TS=_ts
# 울림
ir=np.exp(-np.arange(int(1.6*SR))/(.32*SR))[:,None]*R.standard_normal((int(1.6*SR),2));ir=np.stack([X.lp(X.hp(ir[:,c],250),4200) for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
wet=np.stack([fftconvolve(mus[:,c],ir[:,c])[:len(mus)] for c in(0,1)],1)
m=mus+wet*.2
rms=lambda x,a,z:20*np.log10(np.sqrt((x[int(a*SR):int(z*SR)]**2).mean())+1e-9)
fx*=2.6;m*=10**((-20-rms(m,21,52))/20)
out=(m+fx+amb)[:N];fo=np.interp(np.arange(N)/SR,TS([0,.02,E+29.0,E+29.95,E+30]),[0,1,1,0,0]);out*=fo[:,None]
pk=np.abs(out).max();print('peak',pk,{k:[round(rms(v,*r),1) for r in((0,15),(16,17.5),(19,48),(51,53))] for k,v in dict(music=m,fx=fx,amb=amb).items()})
sf.write('mix.wav',out/max(1,pk/.95),SR,subtype='PCM_24')
