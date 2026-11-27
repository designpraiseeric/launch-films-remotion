import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame} from 'remotion';
import {C, HUE, SANS, SERIF} from './theme';
import {Plate, Ring, Iris, Kicker, Title, Reveal, fade, eo, eio, ramp, lerp, fr, clamp, Scrim} from './kit';
import {Mark} from './Mark';
import {Mark3D} from './Mark3D';
import {cue} from './tl';
const sp = (f: number, at: number, damping = 14, mass = 0.8) => spring({frame: f - at, fps: 30, config: {damping, mass}});

// ACT I — Hook (c1): the white dot of the mark is a lens; it opens onto colour and names it.
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const every = cue('c1', 'every'), on = cue('c1', 'on'), dec = cue('c1', 'decision'), most = cue('c1', 'most'), inst = cue('c1', 'instinct');
  const shots = [
    {a: every, src: 'ext-ecu', hue: 'Red', hex: HUE.red},
    {a: on, src: 'psy-teal', hue: 'Teal / Cyan', hex: HUE.teal},
    {a: dec, src: 'ctx-amber-elite', hue: 'Amber / Gold', hex: '#e0b15c'},
    {a: most, src: 'ctx-grey-rural', hue: 'Grey', hex: '#a8a8a0'},
  ];
  const ci = shots.reduce((k, s, i) => (f >= s.a ? i : k), 0); const cur = shots[ci];
  const dotIn = sp(f, 4, 12);
  const irisR = f < every ? 0 : lerp(26, 1250, eio(ramp(f, every, every + 16)));
  const ringR = 290;
  const ringIn = eo(ramp(f, every + 8, every + 20));
  const pulse = f >= dec ? Math.exp(-(f - dec) / 6) : 0;
  const broken = eo(ramp(f, inst, inst + 16));
  const L = 2 * Math.PI * ringR;
  return <AbsoluteFill style={{background: C.bg}}>
    {f < every + 16 && <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <circle cx={960} cy={540} r={70 * dotIn} fill="#fff" opacity={0.10} style={{filter: 'blur(30px)'}} />
      <circle cx={960} cy={540} r={26 * dotIn * (1 + 0.04 * Math.sin(f / 5))} fill="#f4f4f5" /></svg>}
    <Iris r={irisR}>
      {shots.map((s, i) => i === ci && <Plate key={s.src} src={fr(s.src)} from={s.a} dur={36} z0={1.12} z1={1.04}
        filter={s.src === 'ctx-grey-rural' ? `saturate(${1 - 0.7 * broken}) brightness(${1 - 0.3 * broken})` : undefined} />)}
      <Scrim o={0.6} />
    </Iris>
    {f >= every + 6 && <>
      <Ring r={ringR * (1 + 0.03 * pulse)} color={cur.hex} w={3 + 6 * pulse} opacity={ringIn} glow={pulse > 0.05}
        dash={broken > 0 ? `${L / 36 * (1 - 0.75 * broken)} ${L / 36 * (0.0001 + 0.75 * broken)}` : undefined} rot={-90 + 30 * broken} />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 540 + ringR + 40, textAlign: 'center', opacity: ringIn * (1 - broken * 0.7)}}>
        <Kicker color={C.ink} style={{fontSize: 30, textShadow: '0 2px 24px rgba(0,0,0,.9)'}}>{cur.hue}<span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 11, background: cur.hex, margin: '0 14px 0 26px', verticalAlign: '-2px', boxShadow: '0 0 0 2px rgba(255,255,255,.8)'}} />{cur.hex.toUpperCase()}</Kicker>
      </div>
    </>}
  </AbsoluteFill>;
};

// Title (c2): the real mark, built in 3D, turns face-on and becomes the flat logo; the title lands on the beat.
export const TitleScene: React.FC = () => {
  const f = useCurrentFrame();
  const col = cue('c2', 'colored'), lens = cue('c2', 'lens'), turns = cue('c2', 'turns'), work = cue('c2', 'working'), lang = cue('c2', 'language');
  const a = col - 30;
  const draw = eio(ramp(f, a, a + 26));
  const turn = eio(ramp(f, a, col + 4));
  const rise = eio(ramp(f, col - 8, col + 14));
  const flat = ramp(f, col + 14, col + 22);   // hand-off from 3D to the crisp 2D mark
  // 3D: R=1 unit = 336 px at z=0 (fov 30, camera z 6). Final 2D mark: centre (960,372), R=124 px.
  const S = lerp(1.0, 124 / 336, rise), Y = lerp(0, (540 - 372) / 336, rise);
  const dot = sp(f, a + 20, 10);
  return <AbsoluteFill style={{background: C.bg}}>
    <AbsoluteFill style={{opacity: 1 - ramp(f, a - 2, a + 8)}}>
      <Plate src={fr('ctx-grey-rural')} from={a - 40} dur={40} z0={1.04} z1={1.04} filter="saturate(.3) brightness(.7)" />
    </AbsoluteFill>
    {flat < 1 && <AbsoluteFill style={{opacity: 1 - flat}}>
      <Mark3D rx={lerp(0.9, 0, turn)} ry={lerp(-1.25, 0, turn)} rz={lerp(-0.6, 0, turn)} z={lerp(-4, 0, turn)} y={Y} s={S} p={draw} dot={dot} />
    </AbsoluteFill>}
    {flat > 0 && <Mark cy={372} R={124} opacity={flat} glow={0.5} />}
    <div style={{position: 'absolute', top: 560, width: 1920, textAlign: 'center'}}>
      <Title size={172}><Reveal words={['Colored', 'Lens']} cues={[col + 12, Math.max(lens, col + 18)]} dur={10} /></Title>
    </div>
    <div style={{position: 'absolute', top: 790, width: 1920, textAlign: 'center', opacity: fade(f, work - 2, 99999, 12)}}>
      <Kicker color={C.soft} style={{fontSize: 30}}>The cinematic colour encyclopedia</Kicker>
    </div>
    <div style={{position: 'absolute', top: 846, width: 1920, textAlign: 'center', opacity: fade(f, lang, 99999, 12)}}>
      <Kicker color={C.mute} style={{fontSize: 22, letterSpacing: '0.34em'}}>by DesignPraise Studio</Kicker>
    </div>
  </AbsoluteFill>;
};
