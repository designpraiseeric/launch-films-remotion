"""Narration: Kokoro (af_heart) with phoneme durations -> per-line wavs + word onsets.
Usage: python3 tts.py <tts_model_dir> <out_dir>"""
import sys,json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
M,OUT=sys.argv[1],sys.argv[2]; VOICE='af_heart'; SPEED=0.94; SR=24000
k=Kokoro(f'{M}/kokoro_dur.onnx',f'{M}/voices.bin')
SAY={'Lukuluku':'Lookoo-lookoo','LUT':'lut','AI':'ay eye'}   # spoken spellings
script=json.load(open('script.json')); t=0.6; lines=[]; audio=[np.zeros(int(t*SR),np.float32)]
for ln in script:
    words=ln['text'].split()
    spoken=' '.join(SAY.get(re.sub(r'[^\w]','',w),None) and w.replace(re.sub(r'[^\w]','',w),SAY[re.sub(r'[^\w]','',w)]) or w for w in words)
    a,sr,tim=k.create_timed(spoken,VOICE,speed=SPEED,sentence_pause=0.3,clause_pause=0.12)
    # word onsets: align the spoken phoneme stream to each word's own phonemes (handles merged words)
    import difflib
    strip=lambda x: re.sub(r"[ˈˌː\s\.,;:!?\"'\-—]","",x)
    wph=[strip(k.tokenizer.phonemize(re.sub(r'[^\w\-]','',SAY.get(re.sub(r'[^\w]','',w),w)).replace('-',' '),'en-us')) for w in words]
    ref=''.join(wph); owner=[i for i,x in enumerate(wph) for _ in x]
    stream=[(strip(p.phoneme),p.start) for p in tim]; stream=[(c,st) for c,st in stream if c]
    hyp=''.join(c for c,_ in stream); times=[st for c,st in stream for _ in c]
    ons=[None]*len(words)
    for blk in difflib.SequenceMatcher(None,ref,hyp,autojunk=False).get_matching_blocks():
        for j in range(blk.size):
            wi=owner[blk.a+j]
            if ons[wi] is None: ons[wi]=times[blk.b+j]
    for i in range(len(ons)):            # fill gaps by interpolation
        if ons[i] is None: ons[i]=ons[i-1]+0.12 if i else 0.05
    ons=sorted(ons)
    # trim tail silence
    nz=np.where(np.abs(a)>0.003)[0]; a=a[:nz[-1]+int(0.04*SR)] if len(nz) else a
    lines.append({'id':ln['id'],'act':ln['act'],'text':ln['text'],'start':round(t,3),'dur':round(len(a)/SR,3),
                  'words':[{'w':w,'t':round(t+o,3)} for w,o in zip(words,ons)]})
    audio.append(a); t+=len(a)/SR
    g=np.zeros(int(ln['gap']*SR),np.float32); audio.append(g); t+=ln['gap']
v=np.concatenate(audio); sf.write(f'{OUT}/vo.wav',v,SR)
json.dump({'sr':SR,'total':round(t,3),'lines':lines},open(f'{OUT}/vo_timing.json','w'),indent=1)
print('VO total',round(t,2),'s')
