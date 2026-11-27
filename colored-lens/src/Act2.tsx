import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame, spring} from 'remotion';
import {C, HUE, SANS, SERIF} from './theme';
import {Plate, Ring, Iris, Kicker, Title, Reveal, fade, eo, eio, ramp, lerp, fr, ui, clamp, Scrim, hexA, Cursor} from './kit';
import {Wheel, HUE_LIST} from './Wheel';
import {Mark} from './Mark';
import {cue} from './tl';
import data from './appdata.json';
import REFFILES from './reffiles.json';
const D: any = data;

const BigNum: React.FC<{n: string; label: string; x: number; y: number; t: number; color?: string; size?: number}> = ({n, label, x, y, t, color = C.ink, size = 240}) =>
  <div style={{position: 'absolute', left: x, top: y, opacity: t, transform: `translateY(${(1 - t) * 30}px)`}}>
    <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: size, lineHeight: 0.9, color}}>{n}</div>
    <Kicker color={C.soft} style={{marginTop: size * 0.16, fontSize: 24}}>{label}</Kicker>
  </div>;

// ---------- c3: what's inside ----------
export const Inside: React.FC = () => {
  const f = useCurrentFrame();
  const th = cue('c3', ['thirteen', '13']), hues = cue('c3', 'hues'), ten = cue('c3', ['ten', '10']), tw = cue('c3', ['twelve', '12']);
  const t22 = cue('c3', 'twentytwo'), films = cue('c3', 'film'), whole = cue('c3', 'whole'), skin = cue('c3', 'skin');
  // 3a — wheel becomes a lens; hues cycle inside
  if (f < ten) {
    const mv = eio(ramp(f, th - 16, th + 4));
    const cx = lerp(1051, 600, mv), cy = lerp(372, 540, mv), r = lerp(22, 330, mv);
    const leave = ramp(f, th - 16, th - 6);
    const span = Math.max(13, ten - 4 - hues); const idx = f < hues ? 0 : Math.min(12, Math.floor((f - hues) / (span / 13)));
    const h = HUE_LIST[idx]; const irisR = r - 16;
    return <AbsoluteFill style={{background: C.bg}}>
      {leave < 1 && <AbsoluteFill style={{opacity: 1 - leave}}><Mark cy={372} R={124} dot={0} />
        <div style={{position: 'absolute', top: 560, width: 1920, textAlign: 'center'}}><Title size={172}>Colored Lens</Title></div></AbsoluteFill>}
      <svg width={1920} height={1080} style={{position: 'absolute'}}><circle cx={cx} cy={cy} r={Math.max(0, r - 14)} fill="#f4f4f5" opacity={1 - mv} /></svg>
      <Iris cx={cx} cy={cy} r={Math.max(0, (r - 16) * clamp(mv * 1.6))}><Plate src={fr('psy-' + h.id)} from={0} dur={1} z0={1.02} z1={1.02} /></Iris>
      <Wheel cx={cx} cy={cy} r={r} w={10} p={eo(ramp(f, th - 8, th + 8))} gap={0} hi={f >= hues ? idx : -1} dimOthers={0.28} opacity={clamp(mv * 2)} />
      <BigNum n="13" label="hues" x={1100} y={190} t={eo(ramp(f, th, th + 10))} />
      <div style={{position: 'absolute', left: 1104, top: 560, width: 740, opacity: eo(ramp(f, hues, hues + 8))}}>
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 72, color: h.id === 'black' ? C.soft : h.hex, lineHeight: 1.05}}>{h.name.split(' (')[0]}</div>
        <div style={{fontFamily: SANS, fontSize: 32, color: C.soft, marginTop: 18, lineHeight: 1.4}}>{h.tag}</div>
      </div>
    </AbsoluteFill>;
  }
  // 3b — ten palette structures: the app's real palettes as swatch columns
  if (f < tw) {
    const pals = D.PALS;
    return <AbsoluteFill style={{background: C.bg}}>
      <BigNum n="10" label="palette structures" x={152} y={70} size={170} t={eo(ramp(f, ten, ten + 8))} />
      {pals.map((p: any, i: number) => {
        const t = eo(ramp(f, ten + 2 + i * 1.6, ten + 12 + i * 1.6));
        return <div key={p.id} style={{position: 'absolute', left: 152 + i * 164, top: 420 + (1 - t) * 60, width: 140, opacity: t}}>
          {p.pal.map((hx: string, j: number) => <div key={j} style={{height: 64, background: hx, borderRadius: j === 0 ? '10px 10px 0 0' : j === 4 ? '0 0 10px 10px' : 0}} />)}
          <div style={{fontFamily: SANS, fontSize: 17, color: C.soft, marginTop: 16, lineHeight: 1.3}}>{p.n}</div>
        </div>;
      })}
    </AbsoluteFill>;
  }
  // 3c — twelve narrative devices: filmstrip
  if (f < t22) {
    const nar = D.NARR; const files = ['nar-location-coding', 'nar-character-leitmotif', 'nar-color-transfer-between-characters', 'nar-emotional-thermometer', 'nar-omen-foreshadowing', 'nar-withholding-a-color', 'nar-temporal-evolution', 'nar-timeline-reality-coding', 'nar-chapter-point-of-view-coding', 'nar-wardrobe-arc', 'nar-color-as-ideology', 'nar-format-and-aspect-shift'];
    const nameOf = (file: string) => { const k = file.replace('nar-', '').replace(/-/g, ' '); return (nar.find((n: any) => n.n.toLowerCase().replace(/[^a-z ]/g, '').replace(/ +/g, ' ').startsWith(k.split(' ')[0])) || {n: k}).n; };
    const x0 = 760 - (f - tw) * 24;
    return <AbsoluteFill style={{background: C.bg}}>
      <BigNum n="12" label="ways colour carries a story" x={152} y={70} size={170} t={eo(ramp(f, tw, tw + 8))} />
      {files.map((fl, i) => <div key={fl} style={{position: 'absolute', left: x0 + i * 500 - 200, top: 430, width: 470}}>
        <div style={{width: 470, height: 264, borderRadius: 12, overflow: 'hidden', border: `1px solid ${C.line}`}}><Img src={fr(fl)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 30, color: C.ink, marginTop: 16}}>{nameOf(fl)}</div>
      </div>)}
    </AbsoluteFill>;
  }
  // 3d-1 — twenty-two auteurs mosaic
  if (f < films) {
    const auts = D.AUTS; const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]+/g, '-').replace(/-$/, '');
    return <AbsoluteFill style={{background: C.bg}}><AbsoluteFill style={{transform: `perspective(1800px) rotateX(${lerp(16, 3, eo(ramp(f, t22 - 4, films)))}deg) scale(${lerp(1.08, 1, eo(ramp(f, t22 - 4, films)))})`, transformOrigin: '50% 60%'}}>
      {auts.map((a: any, i: number) => {
        const col = i % 6, row = Math.floor(i / 6); const order = (i * 7) % 22; const t = eo(ramp(f, t22 + order * 0.8, t22 + order * 0.8 + 8));
        const file = 'aut-' + slug(a.n).replace('mati-diop-wanuri-kahiu', 'mati-diop-wanuri-kahiu');
        return <div key={a.n} style={{position: 'absolute', left: 30 + col * 312, top: 150 + row * 222, width: 300, height: 210, opacity: t, transform: `scale(${0.94 + 0.06 * t})`}}>
          <div style={{width: 300, height: 169, borderRadius: 8, overflow: 'hidden', borderTop: `3px solid ${a.c}`}}><Img src={fr(file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
          <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 20, color: C.soft, marginTop: 8, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{a.n}</div>
        </div>;
      })}
      </AbsoluteFill><div style={{position: 'absolute', left: 30 + 4 * 312, top: 150 + 3 * 222 - 6}}>
        <BigNum n="22" label="cinematographers & auteurs" x={0} y={0} size={150} t={eo(ramp(f, t22 + 4, t22 + 14))} />
      </div>
      <Kicker style={{position: 'absolute', left: 30, top: 80}} color={C.mute}>Auteur & cinematographer signatures</Kicker>
    </AbsoluteFill>;
  }
  // 3d-2 — processes timeline (the app's 19 processes)
  if (f < whole) {
    const tech = D.TECH; const x0 = 1500 - (f - films) * 30;
    return <AbsoluteFill style={{background: C.bg}}>
      <Kicker style={{position: 'absolute', left: 120, top: 120, opacity: eo(ramp(f, films, films + 8))}} color={C.mute}>Processes, stocks & historical looks</Kicker>
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, height: 1, background: C.line}} />
      {tech.map((t: any, i: number) => { const x = x0 + i * 440; const o = clamp(1.25 - Math.abs(x - 760) / 900);
        return <div key={i} style={{position: 'absolute', left: x, top: 380, width: 400, opacity: o}}>
          <div style={{fontFamily: SANS, fontSize: 26, color: C.soft, letterSpacing: '0.08em'}}>{t[0]}</div>
          <div style={{fontFamily: SERIF, fontSize: 52, color: C.ink, marginTop: 14, lineHeight: 1.1, height: 120}}>{t[1]}</div>
          <div style={{position: 'absolute', left: 0, top: 176, width: 11, height: 11, borderRadius: 6, background: C.red}} />
        </div>; })}
    </AbsoluteFill>;
  }
  // 3d-3 — skin & exposure
  return <AbsoluteFill style={{background: C.bg}}>
    <Plate src={fr('aut-barry-jenkins')} from={whole} dur={120} z0={1.0} z1={1.08} origin="50% 35%" />
    <Scrim o={0.85} dir="to right" />
    <div style={{position: 'absolute', left: 120, top: 700, opacity: eo(ramp(f, skin - 6, skin + 8))}}>
      <Kicker color={C.soft}>A whole section</Kicker>
      <Title size={88} italic style={{marginTop: 14}}>Skin, exposure & equity</Title>
    </div>
  </AbsoluteFill>;
};

// ---------- c4: grounded in Nigerian worlds ----------
const CAST = [
  {n: 'Amaka', d: 'Igbo woman, early 30s', src: 'ctx-orange-elite', pos: '58% 30%', z: 1.9},
  {n: 'Tunde', d: 'Yoruba man, early 30s', src: 'ctx-red-urban', pos: '50% 30%', z: 1.6},
  {n: 'Hauwa', d: 'Hausa woman, mid 20s', src: 'ctx-teal-home', pos: '50% 35%', z: 1.7},
  {n: 'Musa', d: 'Fulani elder, 60s', src: 'ctx-bw-rural', pos: '50% 35%', z: 1.4},
  {n: 'Ekaette', d: 'Efik woman, 50s', src: 'ctx-white-elite', pos: '58% 25%', z: 2.3},
  {n: 'Obinna', d: 'Igbo titled chief, late 50s', src: 'ctx-red-rural', pos: '42% 25%', z: 2.0},
];
export const Grounded: React.FC = () => {
  const f = useCurrentFrame();
  const here = cue('c4', 'here'), and0 = cue('c4', 'and'), vill = cue('c4', 'village'), lag = cue('c4', 'lagos'), fam = cue('c4', 'family'),
    eli = cue('c4', 'elite'), plc = cue('c4', 'place'), rec = cue('c4', 'recurring');
  const worlds = [
    {a: vill, src: 'ctx-red-rural', k: 'Rural / village', c: 'New Yam festival: honour and celebration', hex: HUE.red},
    {a: lag, src: 'ctx-red-urban', k: 'Urban working-class', c: 'Alley at night: danger and violence', hex: HUE.red},
    {a: fam, src: 'ctx-yellow-home', k: 'Family home', c: 'Birthday party: domestic joy', hex: HUE.yellow},
    {a: eli, src: 'ctx-red-elite', k: 'Elite / royal', c: 'Queen mother: royal power', hex: HUE.red},
    {a: plc, src: 'ctx-blue-sacred', k: 'Place of worship', c: 'Stained-glass Mass: calm and the heavenly', hex: HUE.blue},
  ];
  if (f < rec - 4) {
    const op = eio(ramp(f, here, here + 16));
    const irisR = f < here ? 300 : lerp(300, 1250, op);
    const w = [...worlds].reverse().find(x => f >= x.a);
    return <AbsoluteFill style={{background: C.bg}}>
      <Iris r={irisR}><Plate src={fr('ext-ews')} from={and0} dur={150} z0={1.06} z1={1.16} /></Iris>
      {f < here + 16 && <Ring r={irisR} color="#f4f4f5" w={3} opacity={1 - op} />}
      {w && <AbsoluteFill><Plate src={fr(w.src)} from={w.a} dur={45} z0={1.03} z1={1.08} /><Scrim o={0.8} /><Scrim o={0.55} dir="to bottom" /></AbsoluteFill>}
      {!w && f >= here + 4 && <AbsoluteFill><Scrim o={0.6} /><div style={{position: 'absolute', left: 120, bottom: 110, opacity: eo(ramp(f, here + 4, here + 14))}}>
        <Kicker color={C.ink}>Enugu market · Nigeria</Kicker></div></AbsoluteFill>}
      {w && <>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><circle cx={1760} cy={140} r={44} fill="none" stroke={w.hex} strokeWidth={3} /><circle cx={1760} cy={140} r={10} fill={w.hex} /></svg>
        <div style={{position: 'absolute', left: 120, bottom: 104}}>
          <Kicker color={C.soft} style={{fontSize: 26}}>{w.k}</Kicker>
          <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 58, color: C.ink, marginTop: 12}}>{w.c}</div>
        </div>
        {w.hex === HUE.red && <Kicker color={C.ink} style={{position: 'absolute', left: 120, top: 112, fontSize: 28}}>Same colour, different world</Kicker>}
      </>}
    </AbsoluteFill>;
  }
  return <AbsoluteFill style={{background: C.bg}}>
    <Kicker style={{position: 'absolute', width: 1920, textAlign: 'center', top: 170, opacity: eo(ramp(f, rec, rec + 10))}} color={C.mute}>The recurring cast</Kicker>
    {CAST.map((p, i) => {
      const cx = 960 + (i - 2.5) * 290, cy = 500, r = 120; const t = eo(ramp(f, rec + i * 3, rec + i * 3 + 12));
      return <React.Fragment key={p.n}>
        <Iris cx={cx} cy={cy} r={r * t}><div style={{position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, overflow: 'hidden'}}>
          <Img src={fr(p.src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos, transform: `scale(${p.z})`, transformOrigin: p.pos}} /></div></Iris>
        <Ring cx={cx} cy={cy} r={r + 8} color={C.red} w={2} p={t} />
        <div style={{position: 'absolute', left: cx - 140, width: 280, top: cy + r + 36, textAlign: 'center', opacity: t}}>
          <div style={{fontFamily: SERIF, fontSize: 40, color: C.ink}}>{p.n}</div>
          <div style={{fontFamily: SANS, fontSize: 18, color: C.mute, marginTop: 6}}>{p.d}</div>
        </div>
      </React.Fragment>;
    })}
  </AbsoluteFill>;
};

// ---------- c5: extension study ----------
const EXT = ['ews', 'ws', 'ms', 'mcu', 'cu', 'ecu', 'low', 'high', 'overhead'];
export const Extension: React.FC = () => {
  const f = useCurrentFrame(); const ex = D.EXTS;
  const one = cue('c5', 'one'), nine = cue('c5', 'nine'), shot = cue('c5', 'shot'), angle = cue('c5', 'angle'), chg = cue('c5', 'change'), means = cue('c5', 'means');
  if (f < nine) {
    return <AbsoluteFill style={{background: C.bg}}>
      <Iris r={300}><Plate src={fr('ext-cu')} from={one} dur={60} z0={1.1} z1={1.16} origin="50% 30%" /></Iris>
      <Ring r={308} color={C.red} w={3} p={1} />
      <Kicker style={{position: 'absolute', width: 1920, textAlign: 'center', top: 900, fontSize: 30, opacity: eo(ramp(f, one - 2, one + 8))}} color={C.ink}>Extension study · one red gele</Kicker>
    </AbsoluteFill>;
  }
  const grid = (o: number, active = -1) => EXT.map((k, i) => {
    const col = i % 3, row = Math.floor(i / 3); const t = eo(ramp(f, nine + i * 2, nine + i * 2 + 8));
    return <div key={k} style={{position: 'absolute', left: 164 + col * 536, top: 92 + row * 308, width: 520, height: 292, borderRadius: 10, overflow: 'hidden', opacity: t * o, transform: `scale(${0.92 + 0.08 * t})`, outline: i === active ? `3px solid ${C.red}` : 'none'}}>
      <Img src={fr('ext-' + k)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, background: 'linear-gradient(to top, rgba(5,5,7,.85), rgba(5,5,7,0))'}} />
      <div style={{position: 'absolute', left: 16, bottom: 12, fontFamily: SANS, fontWeight: 600, fontSize: 22, letterSpacing: '0.12em', color: C.ink}}>{ex[i][1].toUpperCase()}</div>
    </div>;
  });
  if (f < shot) return <AbsoluteFill style={{background: C.bg}}>{grid(1)}</AbsoluteFill>;
  if (f < chg) {
    // flip-book: sizes on "shot size", angles on "angle"
    const seq = f < angle ? [0, 1, 2, 3, 4, 5] : [6, 7, 8];
    const a0 = f < angle ? shot : angle, a1 = f < angle ? angle : chg;
    const i = seq[Math.min(seq.length - 1, Math.floor((f - a0) / Math.max(1, (a1 - a0) / seq.length)))];
    return <AbsoluteFill style={{background: C.bg}}>
      <Plate src={fr('ext-' + EXT[i])} from={0} dur={1} z0={1} z1={1} /><Scrim o={0.7} />
      <div style={{position: 'absolute', left: 120, bottom: 100}}>
        <div style={{display: 'flex', gap: 26}}>{seq.map(j => <Kicker key={j} color={j === i ? C.ink : 'rgba(244,244,245,.35)'} style={{fontSize: 24}}>{ex[j][1].split(' · ')[f < angle ? 0 : 1] ?? ex[j][1]}</Kicker>)}</div>
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 56, color: C.ink, marginTop: 16}}>{ex[i][2]}</div>
      </div>
    </AbsoluteFill>;
  }
  return <AbsoluteFill style={{background: C.bg}}>
    {grid(1)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, background: `rgba(5,5,7,${0.55 * eo(ramp(f, chg, chg + 10))})`}} />
    <div style={{position: 'absolute', width: 1920, textAlign: 'center', top: 430, opacity: eo(ramp(f, chg, chg + 10))}}>
      <Title size={96}><Reveal words={['Same', 'red.', 'Nine', 'meanings.']} cues={[chg, chg + 5, means - 4, means]} /></Title>
      <Kicker color={C.soft} style={{marginTop: 26}}>6 shot sizes · 3 angles</Kicker>
    </div>
  </AbsoluteFill>;
};

// ---------- c6: 141 film references ----------
// One continuous camera: the wall pulls back to reveal 141, then dives into one tile, which becomes the app's real hover card.
export const References: React.FC = () => {
  const f = useCurrentFrame();
  const hund = cue('c6', 'hundred'), films = cue('c6', 'films'), each = cue('c6', 'each'), reen = cue('c6', 'reenactment'), light = cue('c6', 'light'),
    pal = cue('c6', 'palette'), rest = cue('c6', 'restaged'), hover = cue('c6', 'hover'), click = cue('c6', 'click'), real = cue('c6', 'real'), fg = cue('c6', 'filmgrab');
  const files = REFFILES as string[];
  const tile = (i: number) => { const col = i % 13, row = Math.floor(i / 13); return [28 + col * 144, 82 + row * 84]; };
  const T = Math.max(0, files.indexOf('ref-cries-and-whispers')); const [tx, ty] = tile(T); const tcx = tx + 68, tcy = ty + 38;
  const out = lerp(7, 1, eio(ramp(f, hund - 10, films + 6)));      // pull back
  const dive = eio(ramp(f, each - 14, each + 6));                    // dive into one tile
  const z = out * lerp(1, 9, dive);
  const ox = lerp(1002, tcx, dive), oy = lerp(544, tcy, dive);
  const ringT = eo(ramp(f, films - 10, films + 6)) * (1 - ramp(f, each - 16, each - 6));
  const tag = <div style={{position: 'absolute', right: 60, bottom: 46, fontFamily: SANS, fontWeight: 600, fontSize: 22, letterSpacing: '0.14em', color: '#e0b15c', textTransform: 'uppercase'}}>All film tiles: AI re-enactments</div>;
  // the real hover card from the app
  const SW = 2880, SH = 1800; const crop = [624, 672, 790, 1076];
  const k = 0.82; const cw = crop[2] * k, ch = crop[3] * k;
  const cardT = spring({frame: f - (each - 2), fps: 30, config: {damping: 16, mass: 0.9}});
  const x = 170, y = (1080 - ch) / 2;
  const tilt = lerp(10, -6, eio(ramp(f, each, fg + 30)));
  const look = 1 + 0.06 * eo(ramp(f, hover, hover + 10));
  const btn = [x + (862 - 624 + 134) * k, y + (725 - 672 + 31) * k];
  const p1 = eio(ramp(f, hover - 12, hover + 6)), p2 = eio(ramp(f, click, real));
  const cxp = lerp(lerp(1500, x + 420, p1), btn[0], p2), cyp = lerp(lerp(940, y + 320, p1), btn[1], p2);
  const pill = eio(ramp(f, real + 4, fg + 6));
  return <AbsoluteFill style={{background: C.bg}}>
    {dive < 1 && <AbsoluteFill style={{opacity: 1 - ramp(f, each - 4, each + 6)}}>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${ox}px ${oy}px`}}>
        {files.map((fl, i) => { const [tx2, ty2] = tile(i); return <div key={fl} style={{position: 'absolute', left: tx2, top: ty2, width: 136, height: 76, borderRadius: 4, overflow: 'hidden'}}><Img src={fr(fl)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>; })}
      </AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}><circle cx={960} cy={540} r={250} fill={`rgba(5,5,7,${0.88 * ringT})`} /></svg>
      <Ring r={250} color="#f4f4f5" w={3} p={ringT} opacity={ringT > 0 ? 1 : 0} />
      <div style={{position: 'absolute', width: 1920, textAlign: 'center', top: 400, opacity: ringT}}>
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 200, color: C.ink, lineHeight: 1}}>141</div>
        <Kicker color={C.soft} style={{marginTop: 14, fontSize: 26}}>films referenced</Kicker>
      </div>
    </AbsoluteFill>}
    {f >= each - 4 && <>
      <div style={{position: 'absolute', left: x, top: y, width: cw, height: ch, opacity: clamp(cardT * 1.5), transform: `perspective(1800px) rotateY(${tilt}deg) scale(${lerp(0.35, 1, cardT) * look})`, transformOrigin: '50% 30%', borderRadius: 26, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,.6)'}}>
        <Img src={ui('r_hover.jpg')} style={{position: 'absolute', left: -crop[0] * k, top: -crop[1] * k, width: SW * k, height: SH * k, maxWidth: 'none'}} />
      </div>
      <div style={{position: 'absolute', left: 980, top: 280, width: 820}}>
        <Kicker color="#e0b15c" style={{fontSize: 28, opacity: eo(ramp(f, reen - 4, reen + 8))}}>AI re-enactment</Kicker>
        <div style={{fontFamily: SERIF, fontSize: 68, color: C.ink, lineHeight: 1.12, marginTop: 18}}>
          <Reveal words={["The", "scene's", "light"]} cues={[light - 6, light - 3, light]} />
          <Reveal words={['and', 'palette,']} cues={[pal - 3, pal]} />
        </div>
        <div style={{display: 'flex', gap: 10, marginTop: 26}}>
          {['#4a0008', '#8b0a1a', '#e31837', '#f5f5f0', '#1a0a0a'].map((h, i) => { const t = spring({frame: f - (pal + i * 2), fps: 30, config: {damping: 12}});
            return <div key={i} style={{width: 96, height: 60, borderRadius: 8, background: h, border: `1px solid ${C.line}`, opacity: clamp(t), transform: `translateY(${(1 - t) * 24}px)`}} />; })}
        </div>
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 48, color: C.soft, marginTop: 34, opacity: eo(ramp(f, rest, rest + 10))}}>restaged with original Nigerian characters.</div>
      </div>
      {f >= real && <div style={{position: 'absolute', left: lerp(btn[0] - 120, 980, pill), top: lerp(btn[1] - 24, 800, pill), fontFamily: SANS, fontWeight: 600, fontSize: lerp(18, 30, pill), color: C.bg, background: C.ink, borderRadius: 40, padding: `${lerp(8, 16, pill)}px ${lerp(14, 30, pill)}px`, opacity: eo(ramp(f, real, real + 4))}}>Real frames on FILMGRAB ↗</div>}
      {f >= hover - 12 && f < fg + 20 && <Cursor x={cxp} y={cyp} click={real} scale={1.3} />}
    </>}
    {tag}
  </AbsoluteFill>;
};

// ---------- c7: readings ----------
export const Readings: React.FC = () => {
  const f = useCurrentFrame();
  const ev = cue('c7', 'every'), rd = cue('c7', 'readings'), imp = cue('c7', 'implies'), oth = cue('c7', 'other'), take = cue('c7', 'take');
  const r = (D.FREAD['2046'] as string); const [a, b] = [r.split('. ')[0] + '.', r.split('. ').slice(1).join('. ')];
  const u1 = eio(ramp(f, imp - 8, imp + 10)), u2 = eio(ramp(f, oth, take));
  return <AbsoluteFill style={{background: C.bg}}>
    <div style={{position: 'absolute', left: 110, top: 250, width: 820, height: 461, borderRadius: 16, overflow: 'hidden', opacity: eo(ramp(f, ev, ev + 10))}}>
      <Plate src={fr('ref-2046')} from={ev} dur={240} z0={1.0} z1={1.06} />
      <div style={{position: 'absolute', left: 18, bottom: 16, fontFamily: SANS, fontWeight: 600, fontSize: 18, color: '#e0b15c', background: 'rgba(5,5,7,.7)', padding: '6px 12px', borderRadius: 6}}>AI re-enactment</div>
    </div>
    <div style={{position: 'absolute', left: 1010, top: 250, width: 800}}>
      <Kicker color={C.mute} style={{opacity: eo(ramp(f, rd - 6, rd + 6))}}>Reading · 2046 (2004)</Kicker>
      <div style={{fontFamily: SERIF, fontSize: 54, lineHeight: 1.2, color: C.ink, marginTop: 24, opacity: eo(ramp(f, rd, rd + 10))}}>
        <span style={{backgroundImage: `linear-gradient(${C.red},${C.red})`, backgroundSize: `${u1 * 100}% 3px`, backgroundPosition: '0 92%', backgroundRepeat: 'no-repeat'}}>{a}</span>
      </div>
      <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 42, lineHeight: 1.3, color: lerp(0, 1, u2) > 0.5 ? C.ink : C.mute, marginTop: 30, opacity: eo(ramp(f, rd + 6, rd + 16))}}>
        <span style={{backgroundImage: `linear-gradient(${C.red},${C.red})`, backgroundSize: `${u2 * 100}% 3px`, backgroundPosition: '0 95%', backgroundRepeat: 'no-repeat'}}>{b}</span>
      </div>
      <div style={{display: 'flex', gap: 40, marginTop: 44}}>
        <Kicker color={C.soft} style={{opacity: eo(ramp(f, imp - 6, imp + 4))}}>What it implies</Kicker>
        <Kicker color={C.soft} style={{opacity: eo(ramp(f, oth - 4, oth + 6))}}>Other readings</Kicker>
      </div>
    </div>
  </AbsoluteFill>;
};
