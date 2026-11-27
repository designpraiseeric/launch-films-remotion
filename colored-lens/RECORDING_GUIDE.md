# Recording your own narration for the Colored Lens film

You don't have to match the guide voice. Read naturally; the film re-times itself to your words.

## Before you record
- A quiet, soft room (a wardrobe full of clothes works). Phone or USB mic 15–20 cm from your mouth, slightly off-axis.
- Record WAV or the highest-quality setting your app has (48 kHz if offered). One continuous take is easiest; pauses between paragraphs are fine.
- Wear headphones if you play the prompter's guide audio, so it doesn't bleed into your mic. Or mute it and just read along with the highlighted words.

## How to use the prompter
- `Colored_Lens_VO_Prompter.mp4` shows each paragraph. Three red dots count you in; each word lights up at the guide's pace and the next paragraph is shown below.
- The guide pace is only a reference. Slower or faster is fine. Keep the breath between paragraphs; that's where the film changes scenes.
- Say "gele" as you naturally would (GEH-leh); say "AI re-enactment" clearly.

## Then send me the file
I run `voice_pipeline/align_recording.py`. It transcribes your take, maps every script word to your timing and writes a new `src/timeline.json`. Every cut, title and sound effect is tied to those words, so one re-render puts everything on your beats. The score and effects are regenerated to the new length with `audio/music2.py`, `audio/sfx.py` and `audio/mix2.sh`.

If you would rather keep the current cut timings exactly, I can instead nudge each of your phrases onto the existing cue points with small time-stretches. That's less natural, but the picture stays frame-identical.
