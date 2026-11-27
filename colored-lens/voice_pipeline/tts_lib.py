import sherpa_onnx, soundfile as sf, numpy as np, time
M='/home/claude/models/'
ZV=M+'sherpa-onnx-zipvoice-distill-fp32-zh-en-emilia/'
_tts=None
def tts():
    global _tts
    if _tts is None:
        cfg=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
            zipvoice=sherpa_onnx.OfflineTtsZipvoiceModelConfig(tokens=ZV+'tokens.txt',encoder=ZV+'encoder.onnx',decoder=ZV+'decoder.onnx',vocoder=M+'vocos.onnx',data_dir=ZV+'espeak-ng-data',lexicon=ZV+'lexicon.txt',guidance_scale=1.0),
            num_threads=2,provider='cpu'))
        _tts=sherpa_onnx.OfflineTts(cfg)
    return _tts
def load(path,t0,t1,sr=24000):
    a,s=sf.read(path,dtype='float32'); assert s==sr
    return a[int(t0*sr):int(t1*sr)]
def synth(text,prompt_text,prompt,speed=1.0,steps=8):
    t=time.time(); g=tts().generate(text,prompt_text,prompt.tolist(),24000,speed,steps)
    return np.array(g.samples,dtype=np.float32), g.sample_rate, time.time()-t
_ext=None
def emb(a,sr):
    global _ext
    if _ext is None:
        _ext=sherpa_onnx.SpeakerEmbeddingExtractor(sherpa_onnx.SpeakerEmbeddingExtractorConfig(model=M+'spk_en.onnx',num_threads=2))
    if sr!=16000:
        import scipy.signal as ss; a=ss.resample_poly(a,16000,sr).astype(np.float32)
    s=_ext.create_stream(); s.accept_waveform(16000,a); s.input_finished(); e=np.array(_ext.compute(s)); return e/np.linalg.norm(e)
