"""Procedural score v2 with a real arc. usage: music2.py timeline.json out.wav total_s"""
import numpy as np, json, sys, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt
SR=48000; rng=np.random.default_rng(11)
TL=json.load(open(sys.argv[1])); OUT=sys.argv[2]; T=float(sys.argv[3])
Ls={l['id']:l for l in TL['lines']}
S={'title':Ls['c2']['start']+0.55,'a2':Ls['c3']['start']-0.3,'lift':Ls['c6']['start']-0.3,'lift_end':Ls['c7']['start'],'a3':Ls['c8']['start']-0.4,
   'tips':Ls['c9']['start']-0.4,'get':Ls['c10']['start']-0.4,'end':Ls['c11']['start']-0.8}
N=int(T*SR)+SR*4; L=np.zeros(N); R=np.zeros(N)
lp=lambda x,f,o=2: sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
hp=lambda x,f,o=2: sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
mtof=lambda m: 440*2**((m-69)/12)
def add(x,start,pan=0.0,g=1.0):
    i=int(start*SR)
    if i<0 or i>=N: return
    x=x[:N-i]; L[i:i+len(x)]+=x*g*np.sqrt((1-pan)/2); R[i:i+len(x)]+=x*g*np.sqrt((1+pan)/2)
def piano(m,vel=0.5,dur=4.0):
    f=mtof(m); n=int(dur*SR); t=np.arange(n)/SR; y=np.zeros(n)
    for k in range(1,10):
        fk=f*k*np.sqrt(1+0.0004*k*k)
        if fk>9000: break
        y+=(1/k**1.5)*np.exp(-t*(0.8+0.5*k))*np.sin(2*np.pi*fk*t+rng.random()*6)
    y*=np.minimum(1,t/0.006); y+=0.02*lp(rng.standard_normal(n),1800)*np.exp(-t*60)
    return lp(y,2000+vel*2000)*vel
def pad(ms,dur,bright=0.2,att=1.5):
    n=int(dur*SR); t=np.arange(n)/SR; y=np.zeros(n)
    for m in ms:
        for d in (-0.07,0.0,0.06):
            f=mtof(m)*2**(d/12); ph=rng.random()*6
            for k in range(1,10): y+=(1/k)*np.sin(2*np.pi*f*k*t+ph*k)*0.1
    env=np.minimum(1,t/att)*np.clip((dur-t)/1.5,0,1)
    return lp(y,600+1600*bright)*env
def kick(g=1):
    t=np.arange(int(0.3*SR))/SR; return np.sin(2*np.pi*(45+70*np.exp(-t*28))*t)*np.exp(-t*11)*g
def hat(open_=False):
    n=int((0.18 if open_ else 0.04)*SR); t=np.arange(n)/SR; return hp(rng.standard_normal(n),7000)*np.exp(-t*(18 if open_ else 110))*0.12
def bass(m,dur):
    n=int(dur*SR); t=np.arange(n)/SR; f=mtof(m); y=np.sin(2*np.pi*f*t)+0.3*np.sin(4*np.pi*f*t)
    return lp(y,500)*np.minimum(1,t/0.01)*np.exp(-t*2.5)*0.5
BPM=84; beat=60/BPM; bar=4*beat
ch=[[50,57,61,64,66],[47,54,59,62,64],[43,50,57,59,62],[45,52,57,59,64]]
ar=[[62,66,69,73,76,73,69,66],[59,62,66,69,71,69,66,62],[55,59,62,66,69,66,62,59],[57,61,64,66,69,66,64,61]]
def sec(t):
    if t<S['title']: return 'intro'
    if t<S['a2']: return 'swell'
    if t<S['a3']: return 'lift' if S['lift']<=t<S['lift_end'] else 'a2'
    if t<S['tips']: return 'a3'
    if t<S['get']: return 'tips'
    if t<S['end']: return 'get'
    return 'end'
# intro drone
add(pad([38,45,50,57],S['title']+1.5,0.05,3.0),0,0,0.5)
for k in range(int(S['title']/0.9)): add(piano(81+[0,4,7,9][k%4],0.12,3),0.5+k*0.9,(k%2-0.5)*0.8,0.35)
# bar-grid sections
b=0; t0=S['title']
while t0<T:
    s=sec(t0); c=b%4
    if s in ('swell','a2','lift','a3','get','tips','end'):
        bright={'swell':.4,'a2':.2,'lift':.7,'a3':.35,'tips':.15,'get':.45,'end':.7}[s]
        add(pad(ch[c],bar+1.6,bright),t0,0,0.42 if s!='lift' else 0.5)
        add(piano(ch[c][0]-12,0.5,5),t0,-0.1,0.8)
    if s in ('a2','lift','a3','get'):
        for j in range(8):
            nt=ar[c][j]+(12 if s=='lift' and j%4==1 else 0)
            add(piano(nt,0.26+0.1*rng.random(),3),t0+j*beat/2+rng.normal(0,0.005),(j%3-1)*0.4,0.5)
    if s=='tips':
        for j in (0,3,6): add(piano(ar[c][j],0.3,4),t0+j*beat/2,(j%3-1)*0.4,0.5)
    if s in ('lift','a3','get'):
        for q in range(4):
            if s!='lift' or q%2==0: add(kick(0.55),t0+q*beat)
            add(hat(),t0+q*beat+beat/2,0.3,1.0 if s!='lift' else 0.6)
        if s in ('a3','get'):
            for e in range(8): add(bass(ch[c][0]-12,beat/2),t0+e*beat/2,0,0.55)
    if s=='a2':
        add(kick(0.3),t0); 
    t0+=bar; b+=1
# swell at title hit and ending chord
add(pad([50,57,62,66,69,74],6,0.6,0.05),S['title'],0,0.35)
add(pad([38,50,57,62,66,69,73],8,0.55,0.6),S['end']+0.8,0,0.6)
for k,m in enumerate([62,66,69,73,74]): add(piano(m,0.45,7),S['end']+1.2+k*0.12,(k-2)*0.25,0.6)
# reverb + master
ir=int(2.6*SR); tt=np.arange(ir)/SR
iL=lp(rng.standard_normal(ir),5000)*np.exp(-tt*2.5); iR=lp(rng.standard_normal(ir),5000)*np.exp(-tt*2.5)
iL/=np.sqrt((iL**2).sum())*6; iR/=np.sqrt((iR**2).sum())*6
L2=L*0.8+fftconvolve(L,iL)[:N]; R2=R*0.8+fftconvolve(R,iR)[:N]
y=np.stack([L2,R2],1)[:int(T*SR)]
tt=np.arange(len(y))/SR; y*=(np.minimum(1,tt/1.0)*np.clip((T-tt)/2.5,0,1))[:,None]
y=hp(y.T,30).T; y/=np.abs(y).max()/0.85
sf.write(OUT,y.astype(np.float32),SR); print('music ok',OUT, S)
