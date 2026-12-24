import sys,numpy as np,soundfile as sf
sys.path.insert(0,'engine')
import pluck as P,sfx as X
from scipy.signal import fftconvolve
SR=X.SR;N=int(30*SR);B=5/3;b=B/3;R=np.random.default_rng(3)
def bus():return np.zeros((N+SR*4,2),np.float32)
mus,fx,amb=bus(),bus(),bus()
def put(bf,x,t,g=1,pan=0):
    i=int(t*SR);x=np.asarray(x,np.float32)[:len(bf)-i];a=(pan+1)*np.pi/4;bf[i:i+len(x),0]+=x*g*np.cos(a)*1.2;bf[i:i+len(x),1]+=x*g*np.sin(a)*1.2
hum=lambda:R.normal(0,.007)
def g(p,t,d=2.2,v=.6,pan=-.15,k=1):put(mus,P.pluck('nylon_guitar',p,d,vel=v),max(0,t+hum()),.5*k,pan)
def bass(p,t,v=.6):put(mus,P.pluck('upright_bass_pizz',p,1.5,vel=v),t,.5,0)
def box(p,t,v=.4):put(mus,P.pluck('music_box',p,2.2,vel=v),t+hum(),.13,.35)
# 0~6초: 저마다의 방. 낮은 기타 몇 음만
for t,p in [(.6,'A2'),(1.15,'E3'),(1.7,'C4'),(2.27,'B3'),(2.8,'F2'),(3.35,'C3'),(3.9,'A3'),(4.45,'G2'),(5.0,'D3'),(5.42,'B3')]:g(p,t,3,.42,k=.8)
# 5.05 손끝 → 정적 → 선으로 된 마을
for i,p in enumerate(['G4','B4','D5','G5']):put(mus,P.pluck('harp',p,3,vel=.4),6.67+i*b*.75,.3,.2)
put(mus,P.pluck('nylon_guitar','G2',3,vel=.5),6.67,.4,-.1);put(mus,P.pluck('nylon_guitar','D3',3,vel=.5),7.5,.35,-.1)
# 8.33초부터 왈츠 (마디: 5..15)
CH={'C':('C2',['G3','C4','E4']),'G':('G2',['G3','B3','D4']),'Am':('A2',['A3','C4','E4']),'F':('F2',['A3','C4','F4']),'Em':('E2',['G3','B3','E4']),'D':('D2',['A3','C4','F4']),'G7':('G2',['F3','B3','D4'])}
PR=['C','G','Am','Em','F','C','D','G7','C','F','G7','C','F','G7','C','C']
ME=[[('E5',0,2),('G5',2,1)],[('D5',0,2),('B4',2,1)],[('C5',0,1),('D5',1,1),('E5',2,1)],[('B4',0,3)],[('A4',0,2),('C5',2,1)],[('G4',0,1),('C5',1,1),('E5',2,1)],[('F5',0,2),('E5',2,1)],[('D5',0,3)],
    [('E5',0,2),('G5',2,1)],[('A5',0,1),('G5',1,1),('F5',2,1)],[('E5',0,1),('D5',1,1),('B4',2,1)],[('C5',0,2),('E5',2,1)],[('F5',0,2),('A5',2,1)],[('G5',0,1),('F5',1,1),('D5',2,1)]]
for n in range(14):
    t0=(n+5)*B;root,ch=CH[PR[n]]
    if t0>=26.6:break
    soft=.8 if n>=8 else 1.0
    bass(root,t0,.62*soft);[g(p,t0+b+i*.012,1.0,.34*soft,k=.75) for i,p in enumerate(ch)];[g(p,t0+2*b+i*.012,1.0,.28*soft,k=.7) for i,p in enumerate(ch)]
    if n<11 and t0<26:
        for p,o,d in ME[n]:
            g(p,t0+o*b,d*b+1.3,.72*soft,.1,1.15)
            if n in(0,1,4,5,8,9):box(P.midi(p)+12,t0+o*b,.35)
# 26.67초: 마지막 화음이 펼쳐지고 울림만
for i,p in enumerate(['C2','G2','E3','G3','C4','E4','G4','C5']):g(p,26.67+i*.085,4.5,.55,(i-4)*.08,.95)
for i,p in enumerate(['E5','G5','C6']):box(P.midi(p)+0,27.8+i*b,.4)
# 빗소리: 창밖 소리. 화면 속으로 들어가면 멀어지고, 돌아오면 조용히
n=N+SR*4;t=np.arange(n)/SR;w=X.bp(X.noise(n/SR)[:n],900,7000)*.5+X.bp(X.noise(n/SR)[:n],250,900)*.35
drop=np.zeros(n);k=R.random(n)<55/SR;drop[k]=R.random(k.sum())**3;drop=X.bp(np.convolve(drop,np.exp(-np.arange(400)/60),'same'),1500,8000)*2.2
env=np.interp(t,[0,.05,1.3,2.7,5.8,6.5,8,22.9,24.2,26.3,27.6,40],[.75,1,1,.45,.4,.12,0,0,.22,.2,0,0])
rn=(w/np.std(w)*.030+drop/np.std(drop)*.010)*env;amb[:,0]+=rn;amb[:,1]+=np.roll(rn,331)*.95
# 마을: 새소리 조금
for q in (9.1,10.6,16.1,17.5,19.9,21.2):
    for j in range(R.integers(2,5)):
        d=.09;tt=np.arange(int(d*SR))/SR;f=R.uniform(3200,4200);put(amb,np.sin(2*np.pi*(f*tt+R.uniform(-4000,5000)*tt**2))*np.hanning(len(tt)),q+j*.13,.04,R.uniform(-.7,.7))
def pen(t,d,v=1,pan=0):      # 펜촉이 종이를 긁는 소리
    x=X.bp(X.noise(d),1800,7000);m=np.interp(np.arange(len(x)),np.linspace(0,len(x),max(3,int(d*14))),R.uniform(.15,1,max(3,int(d*14))));put(fx,x*m*np.clip(np.minimum(np.arange(len(x)),len(x)-np.arange(len(x)))/800,0,1),t,.020*v,pan)
def brush(t,d,v=1,pan=0):    # 젖은 붓
    x=X.bp(X.noise(d),350,3200);e=np.sin(np.pi*np.linspace(0,1,len(x))**.6)**1.3;put(fx,x*e*(1+.25*np.sin(np.arange(len(x))/SR*2*np.pi*7)),t,.034*v,pan)
pen(0,.8,1,-.3)
for t0,d in [(.35,.8),(1.8,.8),(2.4,1.1),(3.0,1.1),(3.6,1.1),(4.45,1.0),(9.6,.9),(12.8,.95),(15.55,.8),(19.15,.75),(19.45,.6),(20.0,.35),(23.95,.6),(24.6,.9),(27.0,1.0)]:pen(t0,d,.9)
put(fx,X.thump(.5,150)[:int(.2*SR)],5.92,.10);put(fx,P.pluck('music_box','G5',2,vel=.5),5.94,.16,.2)   # 손끝이 화면에 닿음
pen(6.0,1.2,.7,.3)
brush(8.3,2.4,1.4,0);brush(12.1,.9,1.1);brush(14.95,.85,1.1);brush(22.95,2.4,1.2,-.2);brush(23.6,1.6,.8,.3)
for t0,d in [(1.4,1.2),(6.4,1.6),(18.4,.9),(21.7,1.1),(26.35,.8)]:put(fx,X.bp(X.noise(d),200,1100)*np.hanning(int(round(d*SR))),t0,.018)
for i in range(9):put(fx,X.step(.4),15.3+i*.36,.035,-.1+i*.03)
# 울림
ir=np.exp(-np.arange(int(1.6*SR))/(.32*SR))[:,None]*R.standard_normal((int(1.6*SR),2));ir=np.stack([X.lp(X.hp(ir[:,c],250),4200) for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
wet=np.stack([fftconvolve(mus[:,c],ir[:,c])[:len(mus)] for c in(0,1)],1)
m=mus+wet*.2
rms=lambda x,a,z:20*np.log10(np.sqrt((x[int(a*SR):int(z*SR)]**2).mean())+1e-9)
fx*=2.6;m*=10**((-20-rms(m,9,21))/20)
out=(m+fx+amb)[:N];fo=np.interp(np.arange(N)/SR,[0,.02,29.0,29.95,30],[0,1,1,0,0]);out*=fo[:,None]
pk=np.abs(out).max();print('peak',pk,{k:[round(rms(v,*r),1) for r in((0,5),(5.6,6.6),(9,21),(24,26))] for k,v in dict(music=m,fx=fx,amb=amb).items()})
sf.write('mix.wav',out/max(1,pk/.95),SR,subtype='PCM_24')
