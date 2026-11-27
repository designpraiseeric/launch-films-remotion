"""Original procedural score + sound design, locked to beats.json. Writes public/audio/mix.wav (VO + music + SFX).
Pure numpy/scipy; every event time comes from the beat map."""
import json,numpy as np,soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt, resample_poly
SR=48000; B=json.load(open('../public/beats.json')); FPS=B['fps']; N=int(B['total']/FPS*SR)+SR
rng=np.random.default_rng(7)
def T(fr): return fr/FPS
def hz(m): return 440*2**((m-69)/12)
L=np.zeros((2,N)); M=np.zeros((2,N)); S=np.zeros((2,N))   # music bus, sfx bus
def add(bus,sig,t,pan=0.0,g=1.0):
    i=int(t*SR); n=min(len(sig),N-i)
    if n<=0: return
    bus[0,i:i+n]+=sig[:n]*g*np.sqrt(0.5*(1-pan)); bus[1,i:i+n]+=sig[:n]*g*np.sqrt(0.5*(1+pan))
def env(n,a,r,sus=1.0):
    e=np.ones(n)*sus; A=int(a*SR); R=int(r*SR)
    e[:A]=np.linspace(0,sus,A) if A else e[:A]; 
    if R: e[-R:]*=np.linspace(1,0,R)**2
    return e
def lp(x,fc,order=2): return sosfilt(butter(order,fc/(SR/2),'low',output='sos'),x)
def bp(x,lo,hi): return sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos'),x)
# ---------- instruments
def pad(notes,dur,fc=900,g=0.05):
    n=int(dur*SR); t=np.arange(n)/SR; x=np.zeros(n)
    for m in notes:
        for d in (-0.07,0.0,0.06):
            f=hz(m)*2**(d/12); ph=rng.random()
            x+=2*((t*f+ph)%1)-1     # saw
    x=lp(x/len(notes)/3,fc,2)
    return x*env(n,min(1.6,dur/3),min(1.8,dur/3))*g
def pluck(m,dur=1.2,g=0.12,bright=0.5):
    f=hz(m); p=int(SR/f); n=int(dur*SR); buf=rng.uniform(-1,1,p); y=np.zeros(n)
    for i in range(n):
        y[i]=buf[i%p]; buf[i%p]=0.5*(buf[i%p]+buf[(i+1)%p])*0.996
    return lp(y,2000+bright*5000)*g*env(n,0.002,0.3)
def bell(m,dur=3.0,g=0.12):
    n=int(dur*SR); t=np.arange(n)/SR; x=np.zeros(n)
    for k,a,dc in ((1,1,1.6),(2.76,.45,2.6),(5.4,.25,4),(8.93,.12,6)):
        x+=a*np.sin(2*np.pi*hz(m)*k*t)*np.exp(-t*dc)
    return x*g*env(n,0.003,0.2)
def click(g=0.18,f=3200):
    n=int(0.025*SR); t=np.arange(n)/SR
    x=bp(rng.uniform(-1,1,n),1800,7000)*np.exp(-t*420)+0.4*np.sin(2*np.pi*f*t)*np.exp(-t*300)
    return x*g
def thud(g=0.5):
    n=int(0.9*SR); t=np.arange(n)/SR; f=58*np.exp(-t*2.5)+38
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*4.5)*g
def riser(dur,g=0.1):
    n=int(dur*SR); t=np.arange(n)/SR; x=rng.uniform(-1,1,n); out=np.zeros(n); seg=SR//20
    for i in range(0,n,seg):
        c=300+4000*(i/n)**2; out[i:i+seg]=bp(x[i:i+seg],c*0.7,c*1.3)
    return out*g*(t/t[-1])**2
def shimmer(dur,g=0.04):
    n=int(dur*SR); x=bp(rng.uniform(-1,1,n),5000,12000)
    return x*g*np.sin(np.linspace(0,np.pi,n))
# ---------- harmony (D minor, warm)
Dm9=[38,50,53,57,60,64]; Bbmaj7=[34,46,50,53,57,62]; Gm9=[31,43,50,53,57,58]; Asus=[33,45,50,52,57,64]; Fmaj9=[29,41,48,52,55,57,67]; C6=[36,48,52,55,57,64]
sec=lambda a,b: (T(a),T(b)-T(a))
# Act 1: low drone, bloom on "light"
add(M,pad([38,50,57],T(B['light'])+0.5,fc=500,g=0.05),0)
add(M,pad(Dm9,T(B['iris_out'])-T(B['light'])+1.0,fc=1200,g=0.055),T(B['light'])-0.2)
add(S,thud(0.45),T(B['hides']))
for k in ('says','person','standing','in_it'): add(S,click(0.10,1800),T(B[k]),pan=0.2)
add(M,riser(T(B['title'])-T(B['iris_out'])+0.4,0.07),T(B['iris_out'])-0.4)
# Title
add(M,bell(62,4,0.13),T(B['title'])); add(M,bell(69,4,0.07),T(B['title'])+0.02,pan=-0.3); add(S,thud(0.35),T(B['title']))
add(M,pad(Bbmaj7,T(B['act2'])-T(B['title'])+1.2,fc=1400,g=0.055),T(B['title']))
# Act 2: pulse at 96 bpm, chords every 2 bars
bpm=96; e8=60/bpm/2; t0=T(B['act2']); t1=T(B['gradeEnd'])+0.9
prog=[Dm9,Bbmaj7,Gm9,Asus]; bar=e8*8; i=0; t=t0
while t<t1:
    ch=prog[(i//2)%4]; dur=min(bar*2,t1-t)+1.0
    add(M,pad(ch,dur,fc=1500,g=0.045),t); t+=bar*2; i+=2
arp=[62,65,69,72,69,65,64,60]; k=0; t=t0
while t<t1:
    ch=prog[int((t-t0)//(bar*2))%4]; top=sorted(ch)[-4:]; m=top[k%4]+12
    ramp=min(1,(t-t0)/3)*(0.6 if T(B['rendered'])<t<T(B['then']) else 1.0)
    add(M,pluck(m,0.9,0.05*ramp,0.3),t,pan=(-0.35 if k%2 else 0.35)); t+=e8; k+=1
for kx in ('theLight','theLens','theAir'): add(S,click(0.16),T(B[kx]))
add(M,shimmer(T(B['then'])-T(B['rendered']),0.035),T(B['rendered']))
for kx,m in (('vintage',74),('mist',76),('print',77),('thirty',81)): add(M,bell(m,1.6,0.06),T(B[kx]),pan=0.2); add(S,click(0.12),T(B[kx]))
add(M,bell(69,2.2,0.07),T(B['seventeen'])); add(M,bell(64,1.5,0.05),T(B['sixty'])); add(S,click(0.14,1200),T(B['vhs']))
add(M,riser(T(B['gradeEnd'])-T(B['grade']),0.03),T(B['grade']))
# Act 3: open, then resolve
add(M,pad(Bbmaj7,T(B['hand'])-T(B['act3'])+1.5,fc=1100,g=0.05),T(B['act3']))
code=[w for w in B['words'] if w['line']=='c1']
nch=len('L10·O6·H1·K1·D1·C1·M2·2.39'); tc0=T(B['code']); tc1=T(B['loud'])+0.35
for j in range(nch): add(S,click(0.09,2600+90*(j%5)),tc0+(tc1-tc0)*j/nch,pan=-0.5+j/nch)
add(M,pad(C6,T(B['sameFace'])-T(B['hand'])+1.5,fc=1600,g=0.05),T(B['hand']))
add(M,shimmer(T(B['sameFace'])-T(B['orAI']),0.03),T(B['orAI']))
add(M,pad(Dm9,T(B['endIris'])-T(B['sameFace'])+1.5,fc=1300,g=0.055),T(B['sameFace']))
# montage: accelerating ticks
mf=B['everyFilm']; me=B['imagine']+12; nmont=12
for j in range(nmont):
    u=(j/nmont)**0.7; add(S,click(0.07,2000),T(mf+(me-mf)*u))
add(M,riser(T(B['endTitle'])-T(B['everyFilm']),0.05),T(B['everyFilm']))
add(M,pad(Fmaj9,T(B['total'])-T(B['endTitle'])+0.5,fc=1800,g=0.06),T(B['endTitle']))
add(M,bell(65,5,0.12),T(B['endTitle'])); add(M,bell(72,5,0.07),T(B['endTitle'])+0.03,pan=0.3); add(S,thud(0.3),T(B['endTitle']))
# ---------- reverb (stereo noise IR) on music
ir_n=int(2.4*SR); tt=np.arange(ir_n)/SR
ir=np.stack([lp(rng.standard_normal(ir_n),6000)*np.exp(-tt*2.6) for _ in range(2)]); ir/=np.abs(ir).sum(1,keepdims=True)**0.5*30
Mw=np.stack([fftconvolve(M[c],ir[c])[:N] for c in range(2)]); M=0.75*M+0.6*Mw
Sw=np.stack([fftconvolve(S[c],ir[c])[:N] for c in range(2)]); S=0.85*S+0.25*Sw
# ---------- VO + ducking
vo,vsr=sf.read('../public/audio/vo.wav'); vo=resample_poly(vo,SR,vsr) if vsr!=SR else vo
V=np.zeros(N); V[:min(len(vo),N)]=vo[:N]
act=np.zeros(N)
for l in B['lines']: act[int(T(l['from'])*SR):int(T(l['to'])*SR)]=1
k=int(0.3*SR); duck=np.convolve(act,np.ones(k)/k,'same'); g=10**(-10*duck/20)
rms=lambda x: np.sqrt(np.mean(x**2))+1e-12
on=act>0.5; vo_db=20*np.log10(rms(V[on])); mus=M.mean(0); gaps=(~on)&(np.abs(mus)>1e-5)
gain=10**((vo_db-12-20*np.log10(rms(mus[gaps])))/20)   # music in the gaps sits 10 dB under the voice
sfx_gain=gain*0.8
print('VO %.1f dBFS, music gain %.2f'%(vo_db,gain))
# keep the product name clear: extra 20 dB under music + effects while "Lukuluku" is spoken
_vt=json.load(open('../public/audio/vo_timing.json'))['lines']; nd=np.zeros(N)
for _l in _vt:
    for _j,_w in enumerate(_l['words']):
        if 'lukuluku' in _w['w'].lower():
            _a=_w['t']-0.08; _b=(_l['words'][_j+1]['t'] if _j+1<len(_l['words']) else _l['start']+_l['dur'])+0.12
            nd[max(0,int(_a*SR)):min(N,int(_b*SR))]=1
_k=int(0.06*SR); nd=np.convolve(nd,np.ones(_k)/_k,'same'); ng=10**(-20*nd/20); print('name duck spans', round(nd.sum()/SR,2),'s')
mix=np.stack([V,V])+(M*gain*g+S*sfx_gain*np.maximum(g,0.7))*ng
mm=(M*gain*g).mean(0); print('music under VO %.1f dB rel, in gaps %.1f dB rel'%(20*np.log10(rms(mm[on]))-vo_db,20*np.log10(rms(mm[gaps]))-vo_db))
mix/=max(1e-9,np.abs(mix).max())/0.89
sf.write('../public/audio/mix_raw.wav',mix.T,SR,subtype='PCM_24'); print('mix',round(N/SR,2),'s')
