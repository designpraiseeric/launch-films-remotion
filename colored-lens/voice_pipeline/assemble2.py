import json, numpy as np, soundfile as sf, sys, re, os
import sherpa_onnx
SR=24000
lines=json.load(open('chunks.json'))
gaps={'c1':1.0,'c2':0.9,'c3':0.8,'c4':0.8,'c5':0.9,'c6':0.8,'c7':1.2,'c8':1.1,'c9':1.1,'c10':1.0,'c11':3.5,
  's1a':.5,'s1b':1.2,'s2a':1.0,'s3a':.35,'s3b':.35,'s3c':.45,'s3d':.9,'s4a':.4,'s4b':.25,'s4c':1.0,'s5a':.5,'s5b':1.0,'s6a':.5,'s6b':.4,'s6c':1.0,'s7a':1.3,
      's8a':.5,'s8b':.6,'s8c':.6,'s8d':1.3,'s9a':.5,'s9b':.8,'s9c':.8,'s9d':1.3,'s10a':.4,'s10b':.5,'s10c':.6,'s10d':.6,'s10e':1.3,'s11a':.6,'s11b':3.5}
take=json.load(open('takes.json')) if os.path.exists('takes.json') else {}
M='/home/claude/models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
rec=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',joiner=M+'joiner.int8.onnx',tokens=M+'tokens.txt',model_type='nemo_transducer',num_threads=2)
def trim(a,th=0.01):
    e=np.convolve(np.abs(a),np.ones(240)/240,'same'); idx=np.where(e>th)[0]
    if len(idx)==0: return a
    s=max(0,idx[0]-int(0.03*SR)); t=min(len(a),idx[-1]+int(0.08*SR)); return a[s:t]
def asr(a):
    import scipy.signal as ss; b=ss.resample_poly(a,2,3).astype(np.float32)
    s=rec.create_stream(); s.accept_waveform(16000,b); rec.decode_stream(s); r=s.result
    words=[];cur=None
    for tok,t in zip(r.tokens,r.timestamps):
        if tok.startswith(' ') or cur is None: cur=[tok.strip(),t]; words.append(cur)
        else: cur[0]+=tok
    return r.text, words
def norm(s): return re.findall(r"[a-z0-9']+",s.lower().replace('-',' '))
out=[]; t=1.0; buf=[np.zeros(int(SR*1.0))]; report=[]
for lid,text in lines:
    tk=take.get(lid,'a'); a,sr=sf.read(f'lines/{lid}_t{tk}.wav',dtype='float32'); a=trim(a)
    hyp,words=asr(a)
    ref=norm(text); h=norm(hyp)
    import difflib; sm=difflib.SequenceMatcher(None,ref,h); acc=sm.ratio()
    # align script words to ASR word onsets (so cues are queried by the script's own words)
    import difflib
    def nz(x): return re.sub(r"[^a-z0-9]","",x.lower())
    rw=[w for w in re.findall(r"[A-Za-z0-9'.\-]+",text)]
    hw=[nz(w) for w,_ in words]; ht=[x for _,x in words]
    sm2=difflib.SequenceMatcher(None,[nz(w) for w in rw],hw,autojunk=False); rt=[None]*len(rw)
    for op,i1,i2,j1,j2 in sm2.get_opcodes():
        if op=='equal':
            for k in range(i2-i1): rt[i1+k]=ht[j1+k]
        elif op=='replace' and j2>j1:
            for k in range(i2-i1): rt[i1+k]=ht[j1]+(ht[min(j2,len(ht)-1)]-ht[j1] if j2<len(ht) else 0.25*(j2-j1))*k/max(1,i2-i1)
    # fill gaps by interpolation
    for k in range(len(rt)):
        if rt[k] is None:
            prev=next((rt[q] for q in range(k-1,-1,-1) if rt[q] is not None),0.0)
            nxt=next((rt[q] for q in range(k+1,len(rt)) if rt[q] is not None),len(a)/SR)
            rt[k]=prev+(nxt-prev)*0.5
    out.append({'id':lid,'text':text,'start':round(t,3),'end':round(t+len(a)/SR,3),'words':[{'w':w,'t':round(t+x,3)} for w,x in zip(rw,rt)],'hyp':[{'w':w,'t':round(t+x,3)} for w,x in words],'asr':hyp,'acc':round(acc,3),'take':tk})
    report.append(f"{lid} t{tk} acc={acc:.2f} dur={len(a)/SR:.2f} | {hyp}")
    buf.append(a); g=gaps[lid]; buf.append(np.zeros(int(SR*g))); t+=len(a)/SR+g
y=np.concatenate(buf)
sf.write('vo_full.wav',y,SR)
json.dump({'total':round(len(y)/SR,3),'lines':out},open('timeline.json','w'),indent=1)
print('\n'.join(report)); print('TOTAL',len(y)/SR)
