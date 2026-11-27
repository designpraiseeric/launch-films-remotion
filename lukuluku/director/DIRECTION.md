# Lukuluku — launch film: direction

## Diagnosis of the reference walkthrough (23 min screen recording, old version)
1. **The product's output is the smallest thing on screen.** The picture fills about a third of a 1080p frame, and the rest is 9 px UI text. On a phone, nothing is legible and nothing reads as cinema.
2. **The reason to care arrives at 9:30 (LUT and prompt) and the payoff at 14:30 (the AI frame).** Nobody waits that long. The value has to land in the first 15 seconds.
3. **Changes are shown one control at a time with no isolation.** Subtle effects (light mist, lens character) are invisible because the camera, frame and scale shift around them. There's no fixed reference, so the eye can't see what changed.
4. **The core idea is never shown:** the split between *in camera* (rendered) and *after the camera* (simulated), and the look code as a shared language between director, DP, colourist and AI model.
5. Improvised narration, filler and live bugs dilute the authority of a tool about precision.

## Thesis: one face, every film
A single face (S1b, deep skin, the app's own render) stays locked in the same place in the frame for the whole film. Only light, lens, air, glass, filter, colour and stock change around it. Because the face never moves, every cut reads as *a decision*, not a new shot.

The face's purest form is **a lit sphere**, which is also Lukuluku's logo. The film opens on that sphere being lit in real 3D, match-cuts the sphere to the face, and closes by returning the face to the sphere inside the logo ring.

The recurring object is the **look code** (`L7·O6·H1·K1·D1·C1·M2·2.39`). It builds slot by slot as each choice is named, and becomes the hero of Act 3.

## Look-dev bible
**Palette (brand only, each with one job)**
| Colour | Hex | Role |
|---|---|---|
| Ink | #0E0E0F | The void. Every frame's ground. |
| Bone | #E8E6E3 | Words. |
| Ash | #8D8A86 | Secondary words, empty slots. |
| Amber | #D9A441 | The *only* pointer: the active choice, the ring, the code character being typed. Never decoration. |
| Rim cyan | #46AACD | Appears only as *light* (the sphere's rim, the LUT's cool corner). Never in type. |

**Materials and lighting (3D)**
- Sphere: deep-brown dielectric standing in for skin (physical material, roughness 0.42, sheen 0.35 warm, light clearcoat).
- One warm key (tungsten amber) and one cool rim. No fill: the logo's chiaroscuro. ACES filmic tone mapping.
- The LUT lattice is emissive points coloured by the real exported LUT, with an amber wireframe cube.

**Typography**
- Inter 600 (headlines, −2% tracking) and Inter 400 (support).
- JetBrains Mono 500 for codes, numbers and file names. Labels are uppercase mono with +12% tracking.
- Minimums at 1080p: headline 96 px, support 44 px, labels 24 px.

**Picture**
- App frames are shown at 1:1 pixels where possible (1536 px wide) and cropped to 2.39:1 for cinema beats.
- Every image of the face is rendered by Lukuluku's own engine, never mocked.

**Transition grammar (only three moves)**
1. **Hard cut a frame before the word** for look changes inside the fixed frame (the face doesn't move, so the cut is the change).
2. **Match cut sphere ↔ face.** The sphere is placed where the face's head sits in the plate.
3. **Amber ring iris** only at the two act boundaries and the end card.

Type enters with a 10-frame masked rise and leaves on a cut. No slides, no zoom punches, no HUD filler.

## Beat sheet
Cut frames are computed in `src/beats.ts` from `public/audio/vo_timing.json` (cut = word onset − 1 frame, 30 fps). Words in **bold** carry a cut or a reveal.

| # | VO | Visual |
|---|---|---|
| A1 | Every film begins as a decision about **light**. | 3D void. A warm key swings round a deep-brown sphere and lands at three-quarter front on "light"; the rim wakes. Slow push. |
| A2 | Where it **falls**. | The key slides to the side; the terminator crosses the sphere. |
| A3 | What it **hides**. | Match cut: the sphere becomes the face, low-key chiaroscuro (L2). |
| A4 | And what it **says** about the **person** **standing** **in it**. | Same face, four lights on four words: Rembrandt, candle, neon, top-light. |
| (breath) | | The amber ring irises the face down to black. |
| A5 | **Lukuluku** is a **look lab** for filmmakers. | The logo rebuilt in 3D: the lit sphere inside the amber ring, then the wordmark and line. |
| A6 | It shows you a look on **real faces**, before you shoot a **single frame**. | The five scenes appear as a row, then collapse to one 2.39 frame; the timecode reads 00:00:00:00. |
| B1 | Every look is built from the **choices** you make on **set**. | The code bar appears: eight empty slots in two groups, IN CAMERA and AFTER THE CAMERA. |
| B2 | The **light**. | Slot 1 = L7 (Rembrandt). |
| B3 | The **lens**. | Lens rack 14 → 24 → 40 → 85 mm; slot 2 = O6. |
| B4 | The **air**. | Haze appears; slot 3 = H1. |
| B5 | Those are **rendered** for real, in Blender. **Hundreds** of plates. | The picture shrinks into a wall of real plates; the current one is outlined amber. |
| B6 | Then everything that happens **after** the camera. | The wall collapses back; the AFTER bracket lights. |
| B7 | **Vintage glass**. **Mist**. **Print film colour**. **Thirty-five millimetre grain**. | Four cuts, four slots (K1, D1, C1, M2). The grain is alive. |
| B8 | **Seventeen** colour sciences. | 17 tiles, same face, each colour science. |
| B9 | Eleven film and video stocks, from **sixty-five millimetre** to **VHS**. | A filmstrip of 11 media, snapping 65 mm → VHS. |
| B10 | Then **grade** it yourself, like a colourist would. | Real grade move (whites, blacks, temperature, saturation) with crisp slider panel. |
| C1 | Every look gets a **code** you can say out **loud**. | The full code types itself big, one click per character. |
| C2 | Hand it to your colourist as a **LUT**, | The real exported LUT as a rotating 3D lattice; the file name. |
| C3 | or to an AI model as a **prompt**. | The app's actual prompt text, phrases lighting in reading order. |
| C4 | **Same face**. **Same light**. **Every film** you can imagine. | Hold the hero look, then an accelerating cycle of looks landing back on the hero. |
| C5 | **Lukuluku**. **Free** on the web, and on Android. | The face returns to the sphere in the ring; wordmark; web address and Android. |

## Build notes
- Join: `ffmpeg -f concat -safe 0 -i out/concat.txt -c copy out/picture.mp4`
- Mux: `ffmpeg -i out/picture.mp4 -i public/audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -af "atrim=0:65.533,afade=t=out:st=64.13:d=1.4" -movflags +faststart out/Lukuluku_launch_film.mp4`
