import librosa, numpy as np, sys, json, glob
def f0stats(path, t0=None, t1=None):
    y, sr = librosa.load(path, sr=16000, offset=t0 or 0, duration=(t1 - t0) if t1 else None)
    f0, v, _ = librosa.pyin(y, fmin=70, fmax=300, sr=sr, frame_length=1024)
    f = f0[v & ~np.isnan(f0)]; st = 12*np.log2(f/np.median(f))
    return round(float(np.std(st)),2), round(float(np.percentile(st,95)-np.percentile(st,5)),2)
print('REAL long 100-140s', f0stats('long_24k.wav', 100, 140))
print('REAL s30', f0stats('s30_24k.wav', 1, 28))
for t in sys.argv[1:]:
    for c in ['c3','c8','c10']:
        print(t, c, f0stats(f'lines/{c}_t{t}.wav'))
