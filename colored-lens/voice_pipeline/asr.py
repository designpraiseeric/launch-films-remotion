import sherpa_onnx, soundfile as sf, sys, json, numpy as np
M='/home/claude/models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
rec=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',joiner=M+'joiner.int8.onnx',tokens=M+'tokens.txt',model_type='nemo_transducer',num_threads=2)
def run(path, chunk=25.0):
    a,sr=sf.read(path,dtype='float32'); out=[]
    # chunk by silence-ish fixed windows with overlap avoided: use 25s windows
    n=int(chunk*sr); i=0
    while i<len(a):
        seg=a[i:i+n]; s=rec.create_stream(); s.accept_waveform(sr,seg); rec.decode_stream(s); r=s.result
        out.append({'t0':i/sr,'text':r.text,'tokens':r.tokens,'ts':[t+i/sr for t in r.timestamps]})
        i+=n
    return out
res=run(sys.argv[1], float(sys.argv[2]) if len(sys.argv)>2 else 25.0)
json.dump(res,open(sys.argv[1]+'.json','w'))
for r in res: print(f"[{r['t0']:.1f}] {r['text']}")
