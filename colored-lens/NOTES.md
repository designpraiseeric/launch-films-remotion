# Colored Lens launch film v2 (2:38, 1920×1080, 30 fps)

## What changed from v1
- **The real brand mark.** v1 used a mark I invented. v2 uses the app's own icon (`assets/icon-only.png`): the conic-hue "C" with the white dot, measured and rebuilt as crisp vector (`src/Mark.tsx`) and as an extruded, clear-coated 3D object (`src/Mark3D.tsx`, @remotion/three + RoomEnvironment reflections) for the title.
- **One continuous thesis, the dot as lens.** The film opens on the white dot. It opens onto the gele and names each colour. The C is built in 3D around it and lands flat as the logo. The dot then detaches and becomes the lens that cycles the 13 hues. Lenses carry the cast, the 141 counter, "works offline" and the end card.
- **Transition grammar** (`src/Transitions.tsx`): dot/iris reveals, a hue-wheel sweep starting from the C's opening, slide pushes with a red seam, and hard cuts on the word inside dense passages. Incoming and outgoing shots overlap; nothing hard-switches to black.
- **Motion:** spring entrances (cards, chips, swatches, routes); perspective drift on the auteur wall, the browser and the hover card. The 141 wall pulls back, then dives into one tile, which becomes the app's real hover card (one camera move).
- **Get it:** the Releases route is on screen as "download the app" is said. The end card holds the web URL, `github.com/designpraiseeric/chroma-encyclopedia/releases` (APK) and the repo for ~5 s. The iPhone home screen uses the real app icon.
- **Legibility:** labels 22–30 px (were 17–22), larger UI captures, bigger device panels.
- **Sound:** sound effects on the same word cues as the picture (`audio/sfx.py`): whooshes on transitions, a riser and hit on the title, shutter clicks on the flip-books, typing, the cursor click, the "Copied" ding, taps and swipes. The new score (`audio/music2.py`) follows the film's shape: a drone intro, a swell on the logo, a light pulse through Act II, a lift on the 141 wall, full pulse in the run-through, piano-only for the tips, a build into "Get it" and a resolve.
- **Placeholder voice:** chosen per paragraph from three cloned takes, picked for accuracy against the script. This is still a clone; the prompter is there so you can replace it with your own read.

## Files
- `Colored_Lens_Launch_v2.mp4`: the master, with sound.
- `Colored_Lens_VO_Prompter.mp4`: read-along prompter with the guide voice, for recording yourself (see RECORDING_GUIDE.md).
- `Colored_Lens_Launch_v2.srt`: captions.
- Source zip: Remotion project (src/), audio generators, voice pipeline, `voice_pipeline/align_recording.py` (re-times the whole film to your recording).

## Still imperfect
- Clone artefacts remain ("AI re-enactment" still clips to roughly "AI enactment"). The real fix is your own read.
- The score and effects are generated in code: tidy, but not a composer's score.
- Phone install menus are clean vector recreations; the app screens inside them are real captures.
- The processes timeline and the "Plan the structure" beat are the plainest moments.
- I can't listen. Levels were checked by measurement only: speech −17 dBFS RMS, score −25…−30 in the gaps, master −14 LUFS.

## Rebuild
npm i · python prep_frames.py <app/frames> · npx remotion render src/index.ts Film out.mp4 --gl=swangle (picture), then the audio steps in RECORDING_GUIDE.md.
