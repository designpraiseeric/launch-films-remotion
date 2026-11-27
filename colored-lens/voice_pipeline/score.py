import json, re, difflib, numpy as np, soundfile as sf, scipy.signal as ss, sherpa_onnx, sys
sys.path.insert(0,'.')
M='/home/claude/models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
rec=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',joiner=M+'joiner.int8.onnx',tokens=M+'tokens.txt',model_type='nemo_transducer',num_threads=2)
def norm(s): return re.findall(r"[a-z0-9']+",s.lower().replace('-',' '))
ch=json.load(open('chunks.json')); best={}
for lid,text in ch:
    row=[]
    for tk in sys.argv[1:]:
        try: a,sr=sf.read(f'lines/{lid}_t{tk}.wav',dtype='float32')
        except: continue
        b=ss.resample_poly(a,2,3).astype(np.float32); s=rec.create_stream(); s.accept_waveform(16000,b); rec.decode_stream(s)
        acc=difflib.SequenceMatcher(None,norm(text),norm(s.result.text)).ratio(); row.append((acc,tk,s.result.text))
    row.sort(reverse=True); best[lid]=row[0][1]
    print(lid,' | '.join(f'{t}:{a:.2f}' for a,t,_ in row),'->',row[0][1], '|', row[0][2][:120])
json.dump(best,open('takes.json','w'))
