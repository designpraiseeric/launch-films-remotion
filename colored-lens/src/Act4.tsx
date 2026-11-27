import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame, spring, useVideoConfig} from 'remotion';
import {C, HUE, SANS, SERIF} from './theme';
import {Plate, Ring, Iris, Kicker, Title, Reveal, fade, eo, eio, ramp, lerp, fr, ui, clamp, Scrim, Cursor} from './kit';
import {Mark} from './Mark';
import {Browser} from './Act3';
import {cue} from './tl';
const URL = 'designpraiseeric.github.io/chroma-encyclopedia';

const Phone: React.FC<{x: number; y: number; h: number; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, h, children, style}) => {
  const w = h * 0.4615; const b = h * 0.022;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: h * 0.075, background: '#1c1c22', padding: b, boxShadow: '0 40px 100px rgba(0,0,0,.6)', border: '1px solid #2c2c34', ...style}}>
    <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: h * 0.06, overflow: 'hidden', background: C.bg}}>{children}</div>
  </div>;
};
const Screen: React.FC<{src: string}> = ({src}) => <Img src={src} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top'}} />;
// The C mark as a home-screen icon
const AppIcon: React.FC<{s: number}> = ({s}) => <div style={{width: s, height: s, borderRadius: s * 0.23, background: C.bg, border: '1px solid #2c2c34', position: 'relative', overflow: 'hidden'}}>
  <svg width={s} height={s} viewBox="0 0 100 100">{Array.from({length: 13}).map((_, i) => { const n = 13, gap = 52, span = 360 - gap, seg = span / n; const a0 = (gap / 2 + i * seg + 1) * Math.PI / 180, a1 = (gap / 2 + (i + 1) * seg - 1) * Math.PI / 180;
    const cols = ['#e31837', '#ff6a00', '#ffd100', '#2ecc40', '#0074d9', '#8a2be2', '#ff1493', '#b8860b', '#00b3b3', '#f5f5f0', '#3f3f46', '#7a7a7a', '#d4d4d4'];
    return <path key={i} d={`M ${50 + 30 * Math.cos(a0)} ${50 + 30 * Math.sin(a0)} A 30 30 0 0 1 ${50 + 30 * Math.cos(a1)} ${50 + 30 * Math.sin(a1)}`} stroke={cols[i]} strokeWidth={8} fill="none" />; })}</svg></div>;

const Icon: React.FC<{k: string; s?: number}> = ({k, s = 64}) => {
  const st = {fill: 'none', stroke: C.ink, strokeWidth: 2.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return <svg width={s} height={s} viewBox="0 0 64 64">
    {k === 'set' && <><rect x="8" y="24" width="48" height="30" rx="3" {...st} /><path d="M8 24 L12 12 L56 12 L52 24 M20 12 L16 24 M32 12 L28 24 M44 12 L40 24" {...st} /></>}
    {k === 'class' && <><rect x="8" y="10" width="48" height="32" rx="3" {...st} /><path d="M20 54 L32 42 L44 54 M18 22 H40 M18 30 H34" {...st} /></>}
    {k === 'any' && <><circle cx="32" cy="32" r="22" {...st} /><path d="M10 32 H54 M32 10 C22 22 22 42 32 54 C42 42 42 22 32 10" {...st} /></>}
    {k === 'plane' && <path d="M30 6 C34 6 34 12 34 14 L34 26 L56 38 L56 44 L34 36 L34 48 L41 54 L41 58 L32 55 L23 58 L23 54 L30 48 L30 36 L8 44 L8 38 L30 26 L30 14 C30 12 30 6 30 6 Z" {...st} />}
  </svg>;
};

const REPO = 'github.com/designpraiseeric/chroma-encyclopedia';
const Route: React.FC<{k: string; url: string; t: number; hl?: boolean; size?: number}> = ({k, url, t, hl, size = 36}) =>
  <div style={{opacity: t, transform: `translateY(${(1 - t) * 24}px)`, display: 'flex', alignItems: 'baseline', gap: 28}}>
    <div style={{width: 250, fontFamily: SANS, fontWeight: 600, fontSize: 22, letterSpacing: '0.2em', textTransform: 'uppercase', color: hl ? '#e31837' : C.mute}}>{k}</div>
    <div style={{fontFamily: SANS, fontWeight: 500, fontSize: size, color: C.ink, letterSpacing: '-0.01em'}}>{url}</div>
  </div>;

export const GetIt: React.FC = () => {
  const f = useCurrentFrame();
  const free = cue('c10', 'free'), web = cue('c10', 'web'), andr = cue('c10', 'android'), inst = cue('c10', 'install'), chrome = cue('c10', 'chrome'), dl = cue('c10', 'download'),
    iph = cue('c10', 'iphone'), saf = cue('c10', 'safari'), add = cue('c10', 'add'), homeS = cue('c10', 'home'), once = cue('c10', 'once'), offl = cue('c10', 'offline'),
    set = cue('c10', 'set'), cls = cue('c10', 'class'), anyw = cue('c10', 'anywhere'), phone = cue('c10', 'phone'), tap = cue('c10', 'tap'), swipe = cue('c10', 'swipe');
  const sp = (at: number) => spring({frame: f - at, fps: 30, config: {damping: 15}});
  if (f < once - 2) {
    const act = f < andr ? 0 : f < iph ? 1 : 2;
    const X = [90, 720, 1330];
    const op = (i: number) => (i === act ? 1 : 0.32) * clamp(sp(free - 10 + i * 4) * 1.3);
    const lift = (i: number) => (i === act ? -14 : 0) * eo(ramp(f, [free, andr, iph][i] - 4, [free, andr, iph][i] + 8));
    const menuT = eio(ramp(f, chrome - 6, chrome + 6)); const shareT = eio(ramp(f, saf, saf + 10)); const homeT = sp(homeS);
    return <AbsoluteFill style={{background: C.bg}}>
      {['Web', 'Android', 'iPhone'].map((h, i) => <div key={h} style={{position: 'absolute', left: X[i], top: 96, opacity: op(i) > 0.5 ? 1 : 0.45}}>
        <Kicker color={i === act ? C.ink : C.mute} style={{fontSize: 30}}>{h}</Kicker></div>)}
      <div style={{opacity: op(0), transform: `translateY(${lift(0)}px)`}}>
        <Browser x={X[0]} y={180} w={560} src={ui('hero.jpg')} url="…github.io/chroma-encyclopedia" urlP={ramp(f, free - 6, web + 6)} />
        <div style={{position: 'absolute', left: X[0], top: 590, width: 560, fontFamily: SANS, fontWeight: 500, fontSize: 30, lineHeight: 1.35, color: C.ink}}>designpraiseeric.github.io<br />/chroma-encyclopedia</div>
        <div style={{position: 'absolute', left: X[0], top: 700, fontFamily: SANS, fontWeight: 600, fontSize: 24, color: C.bg, background: C.ink, padding: '8px 22px', borderRadius: 30, opacity: eo(ramp(f, free, free + 8))}}>Free</div>
      </div>
      <div style={{opacity: op(1), transform: `translateY(${lift(1)}px)`}}>
        <Phone x={X[1]} y={180} h={660}>
          <Screen src={ui('m_top.jpg')} />
          <div style={{position: 'absolute', right: 8, top: 8, width: 190, borderRadius: 12, background: '#24242c', padding: '8px 0', transform: `scale(${menuT})`, transformOrigin: 'top right', opacity: menuT}}>
            {['New tab', 'Bookmarks', 'History', 'Install app', 'Settings'].map(m => <div key={m} style={{fontFamily: SANS, fontSize: 17, color: C.ink, padding: '8px 16px', background: m === 'Install app' && f >= inst ? 'rgba(227,24,55,.4)' : 'none'}}>{m}</div>)}
          </div>
        </Phone>
        <div style={{position: 'absolute', left: X[1] + 325, top: 220, width: 240, fontFamily: SANS, fontSize: 25, lineHeight: 1.4, color: C.soft, opacity: eo(ramp(f, inst, inst + 8))}}>Chrome ⋮<br />→ Install app</div>
        <div style={{position: 'absolute', left: X[1] + 325, top: 360, width: 240, opacity: eo(ramp(f, dl - 2, dl + 8))}}>
          <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 22, color: C.bg, background: C.ink, padding: '8px 18px', borderRadius: 30, display: 'inline-block'}}>or the APK</div>
          <div style={{fontFamily: SANS, fontSize: 22, lineHeight: 1.4, color: C.ink, marginTop: 14}}>GitHub → Releases</div>
        </div>
        <div style={{position: 'absolute', left: X[1], top: 920, width: 1200, fontFamily: SANS, fontWeight: 500, fontSize: 30, color: C.ink, opacity: eo(ramp(f, dl, dl + 10))}}>{REPO}<span style={{color: '#e31837'}}>/releases</span></div>
      </div>
      <div style={{opacity: op(2), transform: `translateY(${lift(2)}px)`}}>
        <Phone x={X[2]} y={180} h={660}>
          {f < homeS ? <Screen src={ui('m_top.jpg')} /> :
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#1b2433,#0c0c10)'}}>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, padding: '60px 18px'}}>
                {Array.from({length: 11}).map((_, i) => <div key={i} style={{width: 56, height: 56, borderRadius: 14, background: '#2a2f3a'}} />)}
                <div style={{transform: `scale(${homeT})`, textAlign: 'center'}}><Img src={ui('icon.png')} style={{width: 56, height: 56, borderRadius: 14}} /><div style={{fontFamily: SANS, fontSize: 9, color: C.ink, marginTop: 4}}>Colored Lens</div></div>
              </div>
            </div>}
          {f < homeS && <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 250, background: '#24242c', borderRadius: '18px 18px 0 0', transform: `translateY(${(1 - shareT) * 260}px)`, padding: '16px 0'}}>
            {['Copy', 'Add to Reading List', 'Add Bookmark', 'Add to Home Screen ⊕', 'Find on Page'].map(m => <div key={m} style={{fontFamily: SANS, fontSize: 16, color: C.ink, padding: '9px 18px', background: m.startsWith('Add to Home') && f >= add ? 'rgba(227,24,55,.4)' : 'none'}}>{m}</div>)}
          </div>}
        </Phone>
        <div style={{position: 'absolute', left: X[2] + 325, top: 220, width: 240, fontFamily: SANS, fontSize: 25, lineHeight: 1.4, color: C.soft, opacity: eo(ramp(f, saf, saf + 8))}}>Safari ⬆ Share<br />→ Add to Home Screen</div>
      </div>
    </AbsoluteFill>;
  }
  if (f < phone - 2) {
    const t = sp(once - 4); const o = eo(ramp(f, offl - 6, offl + 6));
    const items = [{k: 'set', n: 'On set', a: set}, {k: 'class', n: 'In class', a: cls}, {k: 'any', n: 'Anywhere', a: anyw}];
    return <AbsoluteFill style={{background: C.bg}}>
      <Ring cy={360} r={110} color="#f4f4f5" w={3} p={clamp(t)} />
      <div style={{position: 'absolute', left: 960 - 50, top: 310, opacity: clamp(t), transform: `rotate(${lerp(-25, 0, clamp(t))}deg)`}}><Icon k="plane" s={100} /></div>
      <div style={{position: 'absolute', width: 1920, textAlign: 'center', top: 520, opacity: o}}><Title size={96}>Works fully offline.</Title></div>
      {items.map((it, i) => { const tt = sp(it.a - 4); return <div key={it.k} style={{position: 'absolute', left: 960 + (i - 1) * 380 - 100, width: 200, top: 730, textAlign: 'center', opacity: clamp(tt), transform: `translateY(${(1 - tt) * 24}px)`}}>
        <Icon k={it.k} s={72} /><Kicker color={C.soft} style={{marginTop: 14, fontSize: 26}}>{it.n}</Kicker></div>; })}
    </AbsoluteFill>;
  }
  const h = 940, x = 960 - h * 0.4615 / 2, y = 70; const sw = h * 0.4615 - 2 * h * 0.022;
  const up = eio(ramp(f, tap + 4, tap + 16));
  const s1 = eio(ramp(f, swipe, swipe + 10)), s2 = eio(ramp(f, swipe + 22, swipe + 32));
  const off = -(s1 + s2) * sw; const sheetH = sw * (1500 / 1170);
  const finger = f >= tap - 6 && f < tap + 4 ? [0.27, 0.62] : null;
  const fx = s1 > 0 && s1 < 1 ? 0.8 - 0.6 * s1 : s2 > 0 && s2 < 1 ? 0.8 - 0.6 * s2 : -1;
  const pt = sp(phone - 6);
  return <AbsoluteFill style={{background: C.bg}}>
    <Phone x={x} y={y + (1 - pt) * 200} h={h} style={{opacity: clamp(pt * 1.5)}}>
      <Screen src={ui('m_tiles.jpg')} />
      <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${0.5 * up})`}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, width: sw, height: sheetH, transform: `translateY(${(1 - up) * sheetH * 1.05}px)`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: off, top: 0, display: 'flex'}}>{[0, 1, 2].map(i => <Img key={i} src={ui(`m_sheetel${i}.png`)} style={{width: sw, flex: 'none'}} />)}</div>
      </div>
      {finger && <div style={{position: 'absolute', left: `${finger[0] * 100}%`, top: `${finger[1] * 100}%`, width: 46, height: 46, marginLeft: -23, marginTop: -23, borderRadius: '50%', background: 'rgba(255,255,255,.55)', border: '2px solid #fff', transform: `scale(${1 - 0.2 * ramp(f, tap - 2, tap + 2)})`}} />}
      {fx > 0 && <div style={{position: 'absolute', left: `${fx * 100}%`, top: '78%', width: 46, height: 46, marginLeft: -23, borderRadius: '50%', background: 'rgba(255,255,255,.55)', border: '2px solid #fff'}} />}
    </Phone>
    <div style={{position: 'absolute', left: 140, top: 470, opacity: eo(ramp(f, tap, tap + 8))}}><Kicker color={C.soft} style={{fontSize: 30}}>Tap a frame</Kicker></div>
    <div style={{position: 'absolute', right: 140, top: 470, opacity: eo(ramp(f, swipe, swipe + 8))}}><Kicker color={C.soft} style={{fontSize: 30}}>Swipe →</Kicker></div>
  </AbsoluteFill>;
};

// End: the real mark, the line, and the three routes held long enough to read.
export const End: React.FC = () => {
  const f = useCurrentFrame(); const {durationInFrames: DUR} = useVideoConfig();
  const col = cue('c11', 'colored'), see = cue('c11', 'see'), say = cue('c11', 'saying');
  const a = col - 24;
  const draw = eio(ramp(f, a + 2, col + 10));
  const dot = spring({frame: f - (col + 4), fps: 30, config: {damping: 9}});
  const up = eio(ramp(f, say + 2, say + 22));
  const sp = (at: number) => spring({frame: f - at, fps: 30, config: {damping: 16}});
  return <AbsoluteFill style={{background: C.bg}}>
    <AbsoluteFill style={{opacity: 0.16 * eo(ramp(f, see, see + 40)) * (1 - 0.6 * up)}}><Plate src={fr('ext-ecu')} from={see} dur={260} z0={1.05} z1={1.14} filter="blur(3px)" /></AbsoluteFill>
    <AbsoluteFill style={{transform: `translateY(${-120 * up}px)`}}>
      <Mark cy={300} R={lerp(130, 100, up)} p={draw} dot={dot} glow={0.6} />
      <div style={{position: 'absolute', top: 470, width: 1920, textAlign: 'center'}}><Title size={150}><Reveal words={['Colored', 'Lens']} cues={[col, col + 8]} dur={12} /></Title></div>
      <div style={{position: 'absolute', top: 650, width: 1920, textAlign: 'center', opacity: eo(ramp(f, see - 2, see + 12))}}><Title size={54} italic color={C.soft}>See what your colours are saying.</Title></div>
    </AbsoluteFill>
    <div style={{position: 'absolute', left: 460, top: 690, display: 'flex', flexDirection: 'column', gap: 22}}>
      <Route k="Web · free" url="designpraiseeric.github.io/chroma-encyclopedia" t={clamp(sp(say + 14))} hl />
      <Route k="Android APK" url={REPO + '/releases'} t={clamp(sp(say + 20))} />
      <Route k="Source" url={REPO} t={clamp(sp(say + 26))} />
    </div>
    <div style={{position: 'absolute', bottom: 60, width: 1920, textAlign: 'center', opacity: eo(ramp(f, say + 30, say + 44))}}><Kicker color={C.mute} style={{fontSize: 20}}>by DesignPraise Studio · works offline on web, Android & iPhone</Kicker></div>
    <AbsoluteFill style={{background: C.bg, opacity: ramp(f, DUR - 22, DUR - 1)}} />
  </AbsoluteFill>;
};
