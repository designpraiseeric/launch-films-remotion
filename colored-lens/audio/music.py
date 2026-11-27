"""Procedural warm score for Colored Lens. Pure function of (duration, section markers).
usage: python music.py total_seconds markers.json out.wav
markers: {"pulse_on":s,"pulse_off":s,"lift_on":s,"lift_off":s,"end_lift":s}"""
import numpy as np, json, sys
from scipy.signal import fftconvolve, butter, sosfilt
SR=48000
rng=np.random.default_rng(7)
T=float(sys.argv[1]); M=json.load(open(sys.argv[2])); OUT=sys.argv[3]
N=int(T*SR)+SR*4
L=np.zeros(N); R=np.zeros(N)
def lp(x,fc,o=2): return sosfilt(butter(o,fc,'low',fs=SR,output='sos'),x)
def hp(x,fc,o=2): return sosfilt(butter(o,fc,'high',fs=SR,output='sos'),x)
def mtof(m): return 440*2**((m-69)/12)
def piano(m,vel=0.5,dur=4.0):
    f=mtof(m); n=int(dur*SR); t=np.arange(n)/SR; y=np.zeros(n)
    for k in range(1,10):
        fk=f*k*np.sqrt(1+0.0004*k*k)
        if fk>9000: break
        y+= (1/k**1.6)*np.exp(-t*(0.9+0.55*k))*np.sin(2*np.pi*fk*t+rng.random()*6)
    att=np.minimum(1,t/0.008); y*=att
    y+=0.02*lp(rng.standard_normal(n),1800)*np.exp(-t*60)  # felt thump
    y=lp(y,2200+vel*1500)
    return y*vel
def pad(ms,dur,bright=0.0):
    n=int(dur*SR); t=np.arange(n)/SR; y=np.zeros(n)
    for m in ms:
        for d in (-0.08,0.0,0.07):
            f=mtof(m)*2**(d/12)
            for k in range(1,12):
                y+=(1/k)*np.sin(2*np.pi*f*k*t+rng.random()*6)*0.12
    env=np.minimum(1,t/1.8)*np.minimum(1,(dur-t)/1.8).clip(0,1)
    return lp(y,700+1300*bright,2)*env
def add(x,start,pan=0.0,g=1.0):
    i=int(start*SR)
    if i>=N or i<0: return
    x=x[:N-i]
    L[i:i+len(x)]+=x*g*np.sqrt((1-pan)/2); R[i:i+len(x)]+=x*g*np.sqrt((1+pan)/2)
BPM=76; beat=60/BPM; bar=4*beat
# Dmaj9 | Bm11 | Gmaj9 | Asus -> A
chords=[[50,57,62,64,66,69],[47,54,59,61,62,64],[43,50,55,57,59,62],[45,52,57,59,62,64]]
arps=[[62,66,69,73,76,73,69,66],[59,62,66,69,73,69,66,62],[55,59,62,66,69,66,62,59],[57,61,64,69,71,69,64,61]]
nbars=int(T/bar)+1
for b in range(nbars):
    t0=b*bar; c=b%4
    lift = (M['lift_on']<=t0<M['lift_off']) or t0>=M['end_lift']
    add(pad(chords[c],bar+1.8,0.6 if lift else 0.15),t0,0,0.55 if lift else 0.42)
    add(piano(chords[c][0]-12,0.55,6),t0,-0.1,0.9)  # bass note
    # sparse felt-piano arpeggio: 8ths when pulse/lift, else quarter notes on 1 and 3 plus pickup
    dens = 8 if (lift or M['pulse_on']<=t0<M['pulse_off']) else 3
    pat = range(8) if dens==8 else [0,3,6]
    for j in pat:
        nt=arps[c][j]+(12 if (lift and j%4==2) else 0)
        add(piano(nt,0.30+0.12*rng.random(),3.5),t0+j*beat/2+rng.normal(0,0.006),(j%3-1)*0.35,0.55)
    if M['pulse_on']<=t0<M['pulse_off']:
        for q in range(4):
            tt=np.arange(int(0.22*SR))/SR
            kick=np.sin(2*np.pi*(48+60*np.exp(-tt*30))*tt)*np.exp(-tt*16)
            if q in (0,2): add(kick,t0+q*beat,0,0.5)
            for e in range(2):
                sh=hp(rng.standard_normal(int(0.05*SR)),6000)*np.exp(-np.arange(int(0.05*SR))/SR*90)
                add(sh,t0+q*beat+e*beat/2,0.4,0.05 if e==0 else 0.08)
# final resolve chord at the end
add(pad(chords[0],6,0.5),T-5.5,0,0.5); add(piano(62,0.5,6),T-5.0,0,0.7); add(piano(66,0.4,6),T-4.7,0.2,0.6); add(piano(69,0.4,6),T-4.4,-0.2,0.6)
# reverb
ir_n=int(2.8*SR); tt=np.arange(ir_n)/SR
irL=lp(rng.standard_normal(ir_n),5000)*np.exp(-tt*2.4); irR=lp(rng.standard_normal(ir_n),5000)*np.exp(-tt*2.4)
irL/=np.abs(irL).sum()**0.5*30; irR/=np.abs(irR).sum()**0.5*30
wl=fftconvolve(L,irL)[:N]; wr=fftconvolve(R,irR)[:N]
L2=L*0.75+wl*0.9; R2=R*0.75+wr*0.9
y=np.stack([L2,R2],1)[:int(T*SR)]
fade=np.minimum(1,np.arange(len(y))/SR/1.5)[:,None]*np.minimum(1,(T-np.arange(len(y))/SR)/3.0).clip(0,1)[:,None]
y=y*fade; y=hp(y.T,35).T
y/=np.abs(y).max()/0.85
import soundfile as sf; sf.write(OUT,y.astype(np.float32),SR)
print('ok',OUT,len(y)/SR)
