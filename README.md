# Launch films for Colored Lens and Lukuluku: motion built in code with Remotion

Source code for two launch films I made in 2026 for my own apps. Every frame is rendered from code in Remotion (React, SVG, CSS and, for Lukuluku, Three.js). There's no After Effects timeline. Every cut, title and effect is timed from the narration's word onsets, so if the voiceover changes, the picture re-times itself.

I'm a motion designer. I set the concept, look, typography, beat sheet and timing for each film, and wrote the code by directing Claude.

| Film | Length | Folder |
|---|---|---|
| **Colored Lens: launch film** (an encyclopedia of colour in film) | 2:38, 1920×1080, 30 fps | [`colored-lens/`](colored-lens/) |
| **Lukuluku: launch film** (a film-look lab) | 1:08, 1920×1080, 30 fps | [`lukuluku/`](lukuluku/) |

## Colored Lens

![Frames from the Colored Lens launch film](colored-lens/contact_sheet.jpg)

**What it renders:** one red circle, "the lens", carries the whole film. It starts as the app's hue dot, opens as an iris onto film frames, reads each frame's colour (hue name and hex), becomes a 13-hue colour wheel and closes into the app's mark. Real app captures are shown as objects; 11 scenes run between iris transitions and hard cuts.

**What drives it:**
- `src/timeline.json`: every script word with its onset. Each cue lands one frame before its word (`src/tl.ts`).
- `src/scenes.json`: the scene order, the transition into each scene (iris or cut) and the iris origin point.
- `src/appdata.json`, `src/reffiles.json`: the app's real data (hue names, hex values, film references) that the readings on screen are built from.
- `voice_pipeline/align_recording.py`: transcribes my recorded narration with speech recognition, aligns every script word to my timing and rewrites `timeline.json`, so one re-render puts every cut on my beats.
- `audio/`: a procedural score and sound effects generated in Python to the film's length, then mixed under the voice.

**Export:** each act is rendered to H.264 MP4 with the Remotion CLI using the same encoder settings (`render_acts.sh`), the acts are joined with FFmpeg without re-encoding (`-c copy`), and the mixed audio is muxed in with `-c:v copy`. Full notes: [`colored-lens/NOTES.md`](colored-lens/NOTES.md).

## Lukuluku

![Frames from the Lukuluku launch film](lukuluku/contact_sheet.jpg)

**What it renders:** one face stays locked in the same place for the whole film, while light, lens, haze, glass, filtration, colour science and film stock change around it, so every cut reads as a decision. It opens on a sphere lit in real 3D (Three.js via `@remotion/three`, `src/Sphere.tsx`), match-cuts the sphere to the face, builds a "look code" slot by slot, shows the exported LUT as a rotating 3D lattice (`src/Lattice.tsx`) and returns to the sphere in the logo.

**What drives it:**
- `director/script.json`: the narration. `director/tts.py` makes the voice with word timings, and `director/beats.py` turns word onsets into cut frames (`public/beats.json`, cut = onset − 1 frame at 30 fps).
- `src/lut_points.json`: the points of the real exported LUT, plotted in the 3D lattice.
- `director/render_looks.py`: renders every look shown using Lukuluku's own engine, so nothing on screen is mocked.
- `director/score.py`: generates the score and sound effects and mixes them under the voice.

**Export:** `render_acts.sh` renders one picture-only MP4 per act (H.264, CRF 14), FFmpeg joins them with `-c copy`, and the mix is muxed in. The exact commands are at the end of [`lukuluku/director/DIRECTION.md`](lukuluku/director/DIRECTION.md).

## Not included
Large image assets (app captures and rendered looks), the voice recordings and the rendered films are left out to keep the repo small and private. The code, timing data, pipelines and notes are complete. Some scripts still point at the paths of the machine they were built on.

## Rights
© 2026 DivinePraise Eric (DesignPraise). Shared to show how the films were made. All rights reserved.
