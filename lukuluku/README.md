# Lukuluku launch film: source

- `director/DIRECTION.md`: diagnosis, thesis, look-dev bible, beat sheet.
- `director/script.json`: narration script. `tts.py` makes the voice (Kokoro, af_heart) with word timings, `beats.py` turns word onsets into cut frames (`public/beats.json`), `score.py` writes the original score and SFX and mixes it under the voice. `render_looks.py` renders every look shown, using Lukuluku's own engine.
- `src/`: Remotion project. `Act1.tsx` (sphere → face → title → scenes), `Act2.tsx` (code bar, wall of plates, post chain, 17 colour sciences, stocks, grade), `Act3.tsx` (code, 3D LUT, prompt, montage, end card). `Sphere.tsx` and `Lattice.tsx` are the @remotion/three pieces.
- `render_acts.sh`: renders one picture-only file per act. They're joined with `ffmpeg -f concat -c copy`, and `public/audio/mix.wav` is muxed in.

To rebuild: `npm i`, then `./render_acts.sh` (pass `--browser-executable` if Chrome isn't at /usr/bin/google-chrome), then the two ffmpeg steps listed in `director/DIRECTION.md`.
If you change a narration line, rerun `tts.py`, `beats.py` and `score.py`, and every cut follows the new word onsets.
