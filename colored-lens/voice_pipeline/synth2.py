import tts_lib, sherpa_onnx, soundfile as sf, numpy as np, json, sys, os
from tts_lib import *
ZV=tts_lib.ZV
cfg=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(zipvoice=sherpa_onnx.OfflineTtsZipvoiceModelConfig(tokens=ZV+'tokens.txt',encoder=ZV+'encoder.onnx',decoder=ZV+'decoder.onnx',vocoder=M+'vocos.onnx',data_dir=ZV+'espeak-ng-data',lexicon=ZV+'lexicon.txt',guidance_scale=1.0),num_threads=2))
tts_lib._tts=sherpa_onnx.OfflineTts(cfg)
PT="this is what it sounds like: this is my standard divine praise accent, a lot more clear, articulate,"
prompt=load('long_24k.wav',108.35,118.05)
er=emb(load('long_24k.wav',120.0,140.0),24000)
lines=json.load(open(os.environ.get('LINES','lines.json'))); only=sys.argv[1:] 
take=os.environ.get('TAKE','1'); speed=float(os.environ.get('SPEED','1.0')); steps=int(os.environ.get('STEPS','16'))
os.makedirs('lines',exist_ok=True)
for lid,t in lines:
    if only and lid not in only: continue
    w,sr,dt=synth(t,PT,prompt,speed,steps)
    sf.write(f'lines/{lid}_t{take}.wav',w,sr)
    print(lid,take,round(len(w)/sr,2),round(dt,1),round(float(emb(w,sr)@er),3),flush=True)
