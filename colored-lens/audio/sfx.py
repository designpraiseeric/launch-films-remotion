"""Procedural SFX track, placed on the same script-word cues the picture uses. usage: sfx.py timeline.json scenes.json out.wav total_s"""
import json, re, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000; rng=np.random.default_rng(3)
T=json.load(open(sys.argv[1])); SC=json.load(open(sys.argv[2])); OUT=sys.argv[3]; TOT=float(sys.argv[4])
L={l['id']:l for l in T['lines']}
def cue(i,w,n=0,off=-1):
    ws=[x for x in L[i]['words'] if re.sub('[^a-z0-9]','',x['w'].lower())==w or (len(w)>3 and re.sub('[^a-z0-9]','',x['w'].lower()).startswith(w))]
    return round(ws[n]['t']*30)+off
N=int((TOT+2)*SR); Y=np.zeros((N,2))
bp=lambda x,lo,hi: sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
lp=lambda x,f: sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
hp=lambda x,f: sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
def put(x,frame,g=1.0,pan=0.0):
    i=int(frame/30*SR)
    if i<0 or i>=N: return
    x=x[:N-i]; Y[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.41; Y[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.41
t_=lambda d: np.arange(int(d*SR))/SR
def whoosh(d=0.55):
    t=t_(d); n=rng.standard_normal(len(t)); env=np.sin(np.pi*t/d)**2
    out=np.zeros(len(t)); seg=480
    for k in range(0,len(t),seg):
        fc=300+3500*(k/len(t)); out[k:k+seg]=bp(n[k:k+seg+0],max(80,fc*0.5),min(20000,fc*1.6))[:len(out[k:k+seg])]
    return lp(out*env,6000)*0.5
def click(f=2400,d=0.03):
    t=t_(d); return (np.sin(2*np.pi*f*t)*np.exp(-t*220)+0.4*hp(rng.standard_normal(len(t)),3000)*np.exp(-t*400))*0.5
def key():
    t=t_(0.04); return hp(rng.standard_normal(len(t)),1800)*np.exp(-t*160)*0.35
def pop(f=880):
    t=t_(0.12); return np.sin(2*np.pi*f*t*(1+0.15*np.exp(-t*40)))*np.exp(-t*35)*0.35
def ding():
    t=t_(0.9); return (np.sin(2*np.pi*1318.5*t)+0.6*np.sin(2*np.pi*1975.5*t))*np.exp(-t*5)*0.18
def shutter():
    t=t_(0.06); return bp(rng.standard_normal(len(t)),1500,7000)*np.exp(-t*90)*0.5
def riser(d=1.6):
    t=t_(d); n=hp(rng.standard_normal(len(t)),2000)*(t/d)**2*0.25; s=np.sin(2*np.pi*(200+600*(t/d)**2)*t)*(t/d)**3*0.12; return n+s
def hit():
    t=t_(2.5); sub=np.sin(2*np.pi*(46+40*np.exp(-t*12))*t)*np.exp(-t*2.2)*0.7
    sh=hp(rng.standard_normal(len(t)),5000)*np.exp(-t*3)*0.06; return sub+sh
def tick():
    t=t_(0.05); return np.sin(2*np.pi*3200*t)*np.exp(-t*120)*0.12
# scene transitions
sc=[]
for x in SC:
    a=0 if not x['at'] else cue(x['at'][0],x['at'][1],x['at'][2],x['at'][3]-1)
    if x['tr'] in ('dot','iris','wheel','slide'): put(whoosh(0.5+x['d']/60),a-4,0.55,0.3 if x['tr']=='slide' else 0)
# hook: dot shimmer + iris whoosh, ring pulse on "decision"
put(pop(1760)*0.5,4,0.5); put(whoosh(0.6),cue('c1','every')-6,0.6); put(pop(440),cue('c1','decision'),0.5)
for w in ['on','decision','most']: put(shutter(),cue('c1',w),0.5)
# title
col=cue('c2','colored'); put(riser(1.4),col-30-6,0.8); put(hit(),col+14,0.9); put(pop(1320),col-10,0.5)
# inside: lens opens, hue ticks, pops
th=cue('c3','thirteen'); put(whoosh(0.45),th-14,0.5)
hues=cue('c3','hues'); ten=cue('c3','ten'); span=max(13,ten-4-hues)
for k in range(13): put(tick(),hues+k*span/13,0.8,(k%3-1)*0.4)
for k in range(10): put(pop(660+40*k),ten+2+k*1.6,0.35,(k/4.5-1)*0.6)
put(shutter(),cue('c3','twelve'),0.6); put(shutter(),cue('c3','twentytwo'),0.6); put(shutter(),cue('c3','film'),0.5); put(shutter(),cue('c3','whole'),0.6)
for w in ['village','lagos','family','elite','place']: put(shutter(),cue('c4',w),0.55)
rec=cue('c4','recurring')
for k in range(6): put(pop(523*2**(k/6)),rec+k*3,0.35,(k/2.5-1)*0.6)
nine=cue('c5','nine')
for k in range(9): put(click(1800+100*k,0.025),nine+k*2,0.6,((k%3)-1)*0.5)
shot,angle,chg=cue('c5','shot'),cue('c5','angle'),cue('c5','change')
for k in range(6): put(shutter(),shot+k*(angle-shot)/6,0.5)
for k in range(3): put(shutter(),angle+k*(chg-angle)/3,0.5)
put(whoosh(0.8),cue('c6','each')-14,0.6); put(click(),cue('c6','real'),0.9); put(pop(990),cue('c6','real')+4,0.4)
filt=cue('c8','filter')
for k in range(7): put(key(),filt+3*k,0.9)
clk=cue('c8','click'); put(click(),clk,0.9); put(ding(),clk+3,0.9); put(whoosh(0.4),cue('c8','grade')-8,0.45)
for k in range(3): put(pop(784+k*120),cue('c9','three')-4+k*4,0.35)
put(shutter(),cue('c9','matters'),0.4)
for w in ['dp','designer','colorist']: put(pop(880),cue('c9',w),0.3)
put(click(),cue('c10','install'),0.7); put(click(),cue('c10','add'),0.7); put(pop(1046),cue('c10','home'),0.4)
put(click(1800),cue('c10','tap'),0.8); put(whoosh(0.3),cue('c10','swipe'),0.35,0.4); put(whoosh(0.3),cue('c10','swipe')+22,0.35,0.4)
c11=cue('c11','colored'); put(riser(1.0),c11-34,0.5); put(hit(),c11+4,0.8)
say=cue('c11','saying')
for k in range(3): put(pop(659*(1.25**k)),say+14+6*k,0.3)
Y/=max(1.0,np.abs(Y).max()/0.9)
sf.write(OUT,Y.astype(np.float32),SR); print('sfx ok',OUT)
