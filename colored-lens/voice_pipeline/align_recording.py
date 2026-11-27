"""Re-time the film to YOUR recorded narration (natural pacing).
usage: python align_recording.py my_take.wav ../src/chunks.json ../src/timeline.json ../public/vo.wav
- transcribes your take with Parakeet (sherpa-onnx), aligns every script word to your word onsets,
- writes a new timeline.json (the picture's cues follow it automatically) and a clean 24k mono copy of your take.
Then: python ../audio/music2.py ../src/timeline.json score.wav <total>; sfx.py; mix.sh; npx remotion render ..."""
import sys, json, re, difflib, numpy as np, soundfile as sf, scipy.signal as ss, sherpa_onnx
M='/home/claude/models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
src, chunks_p, out_tl, out_wav = sys.argv[1:5]
a, sr = sf.read(src, dtype='float32', always_2d=True); a = a.mean(1)
a24 = ss.resample_poly(a, 24000, sr).astype(np.float32); sf.write(out_wav, a24, 24000)
b = ss.resample_poly(a, 16000, sr).astype(np.float32)
rec = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=M+'encoder.int8.onnx', decoder=M+'decoder.int8.onnx', joiner=M+'joiner.int8.onnx', tokens=M+'tokens.txt', model_type='nemo_transducer', num_threads=2)
# split at quiet points near every 20 s so no word is cut
env = np.convolve(np.abs(b), np.ones(1600)/1600, 'same'); cuts = [0]
while cuts[-1] + 16000*24 < len(b):
    lo, hi = cuts[-1] + 16000*16, min(len(b), cuts[-1] + 16000*24); cuts.append(lo + int(np.argmin(env[lo:hi])))
cuts.append(len(b)); words = []
for s0, s1 in zip(cuts, cuts[1:]):
    st = rec.create_stream(); st.accept_waveform(16000, b[s0:s1]); rec.decode_stream(st); r = st.result; cur = None
    for tok, t in zip(r.tokens, r.timestamps):
        if tok.startswith(' ') or cur is None: cur = [tok.strip(), t + s0/16000]; words.append(cur)
        else: cur[0] += tok
nz = lambda x: re.sub(r'[^a-z0-9]', '', x.lower())
chunks = json.load(open(chunks_p)); ref = []
for cid, text in chunks:
    for w in re.findall(r"[A-Za-z0-9'.\-]+", text): ref.append((cid, w))
sm = difflib.SequenceMatcher(None, [nz(w) for _, w in ref], [nz(w) for w, _ in words], autojunk=False)
times = [None]*len(ref)
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op == 'equal':
        for k in range(i2-i1): times[i1+k] = words[j1+k][1]
    elif op == 'replace':
        for k in range(i2-i1): times[i1+k] = words[min(j2-1, j1+k*(j2-j1)//max(1, i2-i1))][1]
for k in range(len(times)):
    if times[k] is None:
        p = next((times[q] for q in range(k-1, -1, -1) if times[q] is not None), 0.0)
        n = next((times[q] for q in range(k+1, len(times)) if times[q] is not None), p + 0.4)
        times[k] = (p + n) / 2
lines = []
for cid, text in chunks:
    idx = [i for i, (c, _) in enumerate(ref) if c == cid]
    ws = [{'w': ref[i][1], 't': round(times[i], 3)} for i in idx]
    lines.append({'id': cid, 'text': text, 'start': ws[0]['t'] - 0.05, 'end': ws[-1]['t'] + 0.6, 'words': ws})
total = len(a24)/24000 + 3.0
json.dump({'total': round(total, 3), 'lines': lines}, open(out_tl, 'w'), indent=1)
print('aligned', len(words), 'spoken words to', len(ref), 'script words; match ratio', round(sm.ratio(), 3), '; total', round(total, 1), 's')
