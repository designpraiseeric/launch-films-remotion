"""Re-time the film to a recorded narration using a word-timed transcript JSON (segments[].words[].start/text).
usage: align_transcript_json.py transcript.json chunks.json out_timeline.json audio_seconds"""
import json, re, sys, difflib
J, CH, OUT, DUR = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
NUM = {'13': ['thirteen'], '10': ['ten'], '12': ['twelve'], '22': ['twentytwo'], '141': ['a', 'hundred', 'and', 'fortyone']}
nz = lambda x: re.sub(r'[^a-z0-9]', '', x.lower())
hyp = []
for s in json.load(open(J))['segments']:
    for w in s['words']:
        if w.get('type') != 'word' or not w['text'].strip(): continue
        k = nz(w['text'])
        if k in NUM:   # spoken numbers written as digits: spread over the script's number words
            parts = NUM[k]
            for i, p in enumerate(parts): hyp.append((p, w['start'] + w['duration'] * i / len(parts)))
        else: hyp.append((k, w['start']))
chunks = json.load(open(CH)); ref = []
for cid, text in chunks:
    for w in re.findall(r"[A-Za-z0-9'.\-]+", text): ref.append((cid, w))
sm = difflib.SequenceMatcher(None, [nz(w) for _, w in ref], [h for h, _ in hyp], autojunk=False)
times = [None] * len(ref)
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op == 'equal':
        for k in range(i2 - i1): times[i1 + k] = hyp[j1 + k][1]
    elif op == 'replace':
        for k in range(i2 - i1): times[i1 + k] = hyp[min(j2 - 1, j1 + k * (j2 - j1) // max(1, i2 - i1))][1]
for k in range(len(times)):
    if times[k] is None:
        p = next((times[q] for q in range(k - 1, -1, -1) if times[q] is not None), 0.0)
        n = next((times[q] for q in range(k + 1, len(times)) if times[q] is not None), p + 0.4)
        times[k] = (p + n) / 2
lines = []
for cid, text in chunks:
    idx = [i for i, (c, _) in enumerate(ref) if c == cid]
    ws = [{'w': ref[i][1], 't': round(times[i], 3)} for i in idx]
    lines.append({'id': cid, 'text': text, 'start': round(ws[0]['t'] - 0.05, 3), 'end': round(ws[-1]['t'] + 0.6, 3), 'words': ws})
json.dump({'total': DUR, 'lines': lines}, open(OUT, 'w'), indent=1)
bad = [(op, [w for _, w in ref[i1:i2]], [h for h, _ in hyp[j1:j2]]) for op, i1, i2, j1, j2 in sm.get_opcodes() if op != 'equal']
print('match', round(sm.ratio(), 3)); [print(' ', b) for b in bad]
