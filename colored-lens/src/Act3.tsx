import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame, spring} from 'remotion';
import {C, HUE, SANS, SERIF} from './theme';
import {Plate, Ring, Iris, Kicker, Title, Reveal, fade, eo, eio, ramp, lerp, fr, ui, clamp, Scrim, Cursor, hexA} from './kit';
import {cue} from './tl';
import data from './appdata.json';
const D: any = data;
const TEAL = HUE.teal;

// Browser window (generic, unbranded) holding a real capture of the app.
export const Browser: React.FC<{x: number; y: number; w: number; src: string; url?: string; urlP?: number; style?: React.CSSProperties}> = ({x, y, w, src, url = '', urlP = 1, style}) => {
  const h = w * 0.625; const bar = Math.max(30, w * 0.045);
  const shown = url.slice(0, Math.round(url.length * clamp(urlP)));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h + bar, borderRadius: 14, overflow: 'hidden', border: `1px solid ${C.line}`, background: C.p2, boxShadow: '0 40px 100px rgba(0,0,0,.55)', ...style}}>
    <div style={{height: bar, display: 'flex', alignItems: 'center', gap: bar * 0.22, padding: `0 ${bar * 0.4}px`}}>
      {[0, 1, 2].map(i => <div key={i} style={{width: bar * 0.26, height: bar * 0.26, borderRadius: '50%', background: '#3f3f46'}} />)}
      <div style={{flex: 1, marginLeft: bar * 0.4, height: bar * 0.62, borderRadius: bar, background: C.p1, color: C.soft, fontFamily: SANS, fontSize: bar * 0.36, display: 'flex', alignItems: 'center', padding: `0 ${bar * 0.4}px`}}>{shown}{urlP < 1 && <span style={{width: 2, height: bar * 0.4, background: C.ink, marginLeft: 2}} />}</div>
    </div>
    <Img src={src} style={{width: w, height: h, objectFit: 'cover', objectPosition: 'top'}} />
  </div>;
};

// ---------- c8: run-through ----------
export const RunThrough: React.FC = () => {
  const f = useCurrentFrame();
  const here = cue('c8', ['heres', 'here']), proj = cue('c8', 'project'), start = cue('c8', 'start'), feel = cue('c8', 'feeling'), film = cue('c8', 'film'), admire = cue('c8', 'admire'), filt = cue('c8', 'filter'),
    open = cue('c8', 'open'), craft = cue('c8', 'craft'), clk = cue('c8', 'click'), copy = cue('c8', 'copy'), grade = cue('c8', 'grade'), deck = cue('c8', 'deck'),
    then = cue('c8', 'then'), pstruct = cue('c8', 'structure'), narr = cue('c8', 'narrative'), so = cue('c8', 'so'), across = cue('c8', 'across'), filmEnd = cue('c8', 'film', 1);
  // 8a
  if (f < start - 2) {
    const t = eo(ramp(f, here - 4, here + 14)); const bt = spring({frame: f - (here - 6), fps: 30, config: {damping: 15}});
    return <AbsoluteFill style={{background: C.bg}}>
      <div style={{position: 'absolute', left: 120, top: 360, opacity: t}}>
        <Kicker color={C.red}>Run-through</Kicker>
        <Title size={104} style={{marginTop: 18}}>On a<br />project.</Title>
      </div>
      <Browser x={760} y={220} w={1060} src={ui('hero.jpg')} url="designpraiseeric.github.io/chroma-encyclopedia" style={{opacity: clamp(bt * 1.4), transform: `perspective(2000px) rotateY(${lerp(-18, -6, bt) + 3 * eo(ramp(f, here, start))}deg) translateX(${(1 - bt) * 200}px)`, transformOrigin: '0% 50%'}} />
    </AbsoluteFill>;
  }
  // 8b — feeling / film / filter
  if (f < open - 2) {
    const feelings = ['dread', 'longing', 'hope', 'power', 'memory'];
    const typed = Math.min(7, Math.max(0, Math.floor((f - filt) / 3) + 1));
    const done = f >= filt + 26;
    const qk = 2.0; // sidebar capture is 580 wide (2x); crop the filter box region
    return <AbsoluteFill style={{background: C.bg}}>
      <Kicker color={C.mute} style={{position: 'absolute', left: 120, top: 140, fontSize: 26}}>1 · Start with a feeling or a film</Kicker>
      {feelings.map((w, i) => { const t = eo(ramp(f, feel + i * 3, feel + i * 3 + 10)) * (1 - ramp(f, film - 4, film + 4));
        return <div key={w} style={{position: 'absolute', left: 140 + i * 300, top: 250 + (i % 2) * 50, opacity: t, transform: `translateY(${(1 - t) * 30}px)`, fontFamily: SERIF, fontStyle: 'italic', fontSize: 72, color: C.soft}}>{w}</div>; })}
      <div style={{position: 'absolute', left: 140, top: 270, opacity: eo(ramp(f, film, film + 10)) * (1 - ramp(f, filt, filt + 8))}}>
        <div style={{fontFamily: SERIF, fontSize: 64, color: C.ink}}>Blade Runner 2049 <span style={{fontFamily: SANS, fontSize: 28, color: C.mute}}>· Roger Deakins</span></div>
      </div>
      {/* the app's real filter box, enlarged */}
      <div style={{position: 'absolute', left: 140, top: 470, width: 490 * qk, height: 96 * qk, overflow: 'hidden', borderRadius: 18, opacity: eo(ramp(f, admire - 2, admire + 10)), boxShadow: '0 30px 80px rgba(0,0,0,.6)'}}>
        <Img src={ui(`q_${f < filt ? 0 : typed}.png`)} style={{position: 'absolute', left: -40 * qk, top: -140 * qk, width: 580 * qk, maxWidth: 'none'}} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 660, opacity: eo(ramp(f, filt + 22, filt + 32))}}>
        <Kicker color={C.soft}>Index filtered to every entry that cites Deakins</Kicker>
      </div>
      {done && <div style={{position: 'absolute', left: 1080, top: 300, width: 700, height: 394, borderRadius: 14, overflow: 'hidden', opacity: eo(ramp(f, filt + 26, filt + 36))}}>
        <Plate src={fr('aut-roger-deakins')} from={filt + 26} dur={90} z0={1} z1={1.05} />
        <div style={{position: 'absolute', left: 18, bottom: 14, fontFamily: SERIF, fontSize: 34, color: C.ink, textShadow: '0 2px 12px #000'}}>Roger Deakins</div>
      </div>}
    </AbsoluteFill>;
  }
  // 8c — hue card, craft notes, swatch, toast, grade & deck
  if (f < then - 2) {
    const SWW = 1276, k = 1.25;
    const cardT = eo(ramp(f, open - 2, open + 12));
    const swY = 560;
    const s3x = 120 + (659 - 401) * 2 / 2 * k + 60 * k, s3y = swY + 29 * k;
    const cur = [lerp(1300, s3x, eio(ramp(f, clk - 14, clk))), lerp(900, s3y, eio(ramp(f, clk - 14, clk)))];
    const fly = eio(ramp(f, grade - 8, grade + 8));
    const gradeT = eo(ramp(f, grade, grade + 18));
    const deckT = eo(ramp(f, deck - 4, deck + 10));
    const leaving = eio(ramp(f, grade - 10, grade + 4));
    return <AbsoluteFill style={{background: C.bg}}>
      <Kicker color={C.mute} style={{position: 'absolute', left: 120, top: 120, fontSize: 26}}>2 · Open the hue · read · copy</Kicker>
      <AbsoluteFill style={{opacity: 1 - leaving * 0.85, transform: `translateX(${-leaving * 120}px)`}}>
        <div style={{position: 'absolute', left: 120, top: 200, display: 'flex', alignItems: 'center', gap: 28, opacity: cardT}}>
          <div style={{width: 74, height: 74, borderRadius: '50%', background: TEAL, boxShadow: `0 0 50px ${hexA(TEAL, .6)}`}} />
          <div><Title size={72}>Teal / Cyan</Title><Kicker color={TEAL} style={{fontSize: 20, marginTop: 6}}>Technology / Cold modernity / The sea</Kicker></div>
        </div>
        <div style={{position: 'absolute', left: 120, top: 360, width: 1276 / 2 * k * 1.2, opacity: eo(ramp(f, craft - 6, craft + 6))}}>
          <Img src={ui('teal_craft.png')} style={{width: 1276 / 2 * 1.75, borderRadius: 8, outline: f >= craft ? `2px solid ${hexA(TEAL, .5)}` : 'none'}} />
        </div>
        <div style={{position: 'absolute', left: 120, top: swY, opacity: eo(ramp(f, craft + 6, craft + 16))}}>
          <Img src={ui('teal_sw.png')} style={{width: SWW / 2 * k}} />
        </div>
        {f >= clk + 3 && <div style={{position: 'absolute', left: 120, top: swY + 120, opacity: eo(ramp(f, clk + 3, clk + 9))}}><Img src={ui('toast.png')} style={{width: 296 * 1.1}} /></div>}
        {f >= clk - 16 && f < grade && <Cursor x={cur[0]} y={cur[1]} click={clk} scale={1.3} />}
      </AbsoluteFill>
      {/* the hex travels into a grade and a deck */}
      {f >= grade - 8 && <div style={{position: 'absolute', left: lerp(130, 1010, fly), top: lerp(swY + 130, 236, fly), fontFamily: 'ui-monospace, monospace', fontSize: 30, color: C.bg, background: TEAL, borderRadius: 8, padding: '8px 16px', opacity: 1 - ramp(f, deck + 30, deck + 40)}}>#00B3B3</div>}
      {f >= grade - 6 && <div style={{position: 'absolute', left: 1010, top: 300, width: 800, height: 450, borderRadius: 14, overflow: 'hidden', opacity: eo(ramp(f, grade - 6, grade + 4))}}>
        <Plate src={fr('ctx-teal-rural')} from={grade} dur={150} z0={1} z1={1.05} filter={`saturate(${lerp(0.25, 1.05, gradeT)}) contrast(${lerp(.9, 1.05, gradeT)})`} />
        <div style={{position: 'absolute', inset: 0, background: TEAL, mixBlendMode: 'soft-light', opacity: 0.55 * gradeT}} />
        <Kicker color={C.ink} style={{position: 'absolute', left: 20, bottom: 18, fontSize: 18}}>Grade · shadows → #00B3B3</Kicker>
      </div>}
      {f >= deck - 4 && <div style={{position: 'absolute', left: 1010, top: 790, width: 800, height: 170, borderRadius: 12, background: C.p2, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', opacity: deckT, transform: `translateY(${(1 - deckT) * 30}px)`}}>
        <div style={{fontFamily: SERIF, fontSize: 34, color: C.ink, width: 260}}>Look deck<br /><span style={{fontFamily: SANS, fontSize: 18, color: C.mute}}>Act II · night</span></div>
        {D.HUES.find((h: any) => h.id === 'teal').pal.map((h: string, i: number) => <div key={i} style={{width: 76, height: 100, borderRadius: 8, background: h}} />)}
      </div>}
    </AbsoluteFill>;
  }
  // 8d — palette structure, narrative devices, the arc across the film
  if (f < so - 2) {
    const pT = eo(ramp(f, then - 2, then + 12)), nT = eo(ramp(f, narr - 4, narr + 10));
    const A = 200; // complementary: teal vs orange on the wheel
    return <AbsoluteFill style={{background: C.bg}}>
      <Kicker color={C.mute} style={{position: 'absolute', left: 120, top: 120, fontSize: 26}}>3 · Plan the structure</Kicker>
      <div style={{position: 'absolute', left: 120, top: 220, width: 820, height: 461, borderRadius: 14, overflow: 'hidden', opacity: pT}}><Plate src={fr('pal-comp')} from={pstruct} dur={120} /></div>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: pT}}>
        <circle cx={830} cy={850} r={56} fill="none" stroke={C.line} strokeWidth={2} />
        <line x1={774} y1={850} x2={886} y2={850} stroke={C.soft} strokeWidth={1.5} strokeDasharray="4 6" />
        <circle cx={774} cy={850} r={12} fill={TEAL} /><circle cx={886} cy={850} r={12} fill={HUE.orange} />
      </svg>
      <div style={{position: 'absolute', left: 120, top: 820, opacity: pT}}><Title size={44} italic>Complementary</Title></div>
      <div style={{position: 'absolute', left: 1000, top: 220, width: 800, height: 450, borderRadius: 14, overflow: 'hidden', opacity: nT, transform: `translateY(${(1 - nT) * 30}px)`}}><Plate src={fr('nar-emotional-thermometer')} from={narr} dur={120} /></div>
      <div style={{position: 'absolute', left: 1000, top: 700, opacity: nT}}><Kicker color={C.soft}>Narrative device</Kicker><Title size={44} italic style={{marginTop: 10}}>Emotional thermometer</Title></div>
    </AbsoluteFill>;
  }
  // 8e — "so the colour has somewhere to go across the film": an arc drawn over a film's timeline
  const strip = ['ctx-teal-rural', 'ctx-teal-home', 'psy-teal', 'ctx-blue-urban', 'ctx-teal-elite', 'pal-mono', 'ctx-orange-elite'];
  const draw = eio(ramp(f, so, filmEnd + 10));
  const pts = [[0, .78], [.16, .7], [.33, .55], [.5, .32], [.66, .2], [.83, .5], [1, .86]];
  const X = (t: number) => 160 + t * 1600, Y = (v: number) => 290 + v * 260;
  const path = pts.map((p, i) => `${i ? 'L' : 'M'} ${X(p[0])} ${Y(p[1])}`).join(' ');
  return <AbsoluteFill style={{background: C.bg}}>
    <Kicker color={C.mute} style={{position: 'absolute', left: 160, top: 160, fontSize: 26}}>Teal across the film · saturation by act</Kicker>
    {strip.map((s, i) => <div key={s} style={{position: 'absolute', left: 160 + i * 232, top: 640, width: 216, height: 122, borderRadius: 6, overflow: 'hidden', opacity: eo(ramp(f, so - 2 + i * 2, so + 8 + i * 2))}}>
      <Img src={fr(s)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: `saturate(${1.25 - pts[i][1]})`}} /></div>)}
    {['Act I', 'Act II', 'Act III'].map((a, i) => <Kicker key={a} color={C.mute} style={{position: 'absolute', left: 160 + i * 560, top: 800, fontSize: 18}}>{a}</Kicker>)}
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <path d={path} fill="none" stroke={TEAL} strokeWidth={4} strokeDasharray={`${2400 * draw} 3000`} strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => draw * 6 >= i && <circle key={i} cx={X(p[0])} cy={Y(p[1])} r={7} fill={C.bg} stroke={TEAL} strokeWidth={3} />)}
    </svg>
  </AbsoluteFill>;
};

// ---------- c9: three tips ----------
export const Tips: React.FC = () => {
  const f = useCurrentFrame();
  const three = cue('c9', ['three', '3']), pick = cue('c9', 'pick'), hold = cue('c9', 'hold'), matters = cue('c9', 'matters'), test = cue('c9', 'test'), world = cue('c9', 'world'), theory = cue('c9', 'theory'),
    use = cue('c9', 'use'), brief = cue('c9', 'brief'), dp = cue('c9', ['dp', 'd']), des = cue('c9', 'designer'), colr = cue('c9', ['colorist', 'colourist']), lang = cue('c9', 'language');
  if (f < pick - 2) {
    return <AbsoluteFill style={{background: C.bg}}>
      {[0, 1, 2].map(i => { const t = eo(ramp(f, three - 4 + i * 4, three + 8 + i * 4)); const cx = 960 + (i - 1) * 300;
        return <React.Fragment key={i}><Ring cx={cx} cy={520} r={100} color={i === 0 ? C.red : C.line} w={3} p={t} />
          <div style={{position: 'absolute', left: cx - 100, width: 200, top: 452, textAlign: 'center', fontFamily: SERIF, fontSize: 120, lineHeight: 1, color: C.ink, opacity: t}}>{i + 1}</div></React.Fragment>; })}
      <Kicker color={C.soft} style={{position: 'absolute', width: 1920, textAlign: 'center', top: 700, opacity: eo(ramp(f, three + 6, three + 14))}}>Three tips</Kicker>
    </AbsoluteFill>;
  }
  const head = (n: string, t: string, a: number) => <div style={{position: 'absolute', left: 120, bottom: 110, opacity: eo(ramp(f, a, a + 10))}}>
    <Kicker color={C.red} style={{fontSize: 24}}>Tip {n}</Kicker><Title size={84} style={{marginTop: 12}}>{t}</Title></div>;
  if (f < test - 2) {
    const col = eo(ramp(f, matters - 4, matters + 10));
    return <AbsoluteFill style={{background: C.bg}}>
      <Plate src={fr('pal-select-grey')} from={pick} dur={200} z0={1.0} z1={1.08} origin="46% 53%" />
      <AbsoluteFill style={{opacity: col}}><Plate src={fr('pal-select')} from={pick} dur={200} z0={1.0} z1={1.08} origin="46% 53%" /></AbsoluteFill>
      <Scrim o={0.85} />
      <Ring cx={890} cy={570} r={lerp(230, 165, col)} color={C.red} w={3} p={col} />
      {head('1', 'Own one colour.', pick)}
      <Kicker color={C.soft} style={{position: 'absolute', left: 120, bottom: 62, opacity: eo(ramp(f, hold, hold + 10))}}>Hold it back until it matters</Kicker>
    </AbsoluteFill>;
  }
  if (f < use - 2) {
    const strike = eio(ramp(f, theory - 2, theory + 10));
    const trio = ['ctx-red-rural', 'ctx-red-urban', 'ctx-red-elite'];
    return <AbsoluteFill style={{background: C.bg}}>
      <div style={{position: 'absolute', left: 120, top: 170, opacity: 1 - 0.65 * strike}}>
        <Kicker color={C.mute}>In theory</Kicker>
        <div style={{display: 'flex', gap: 10, marginTop: 20}}>{D.HUES[0].pal.map((h: string, i: number) => <div key={i} style={{width: 88, height: 260, borderRadius: 8, background: h}} />)}</div>
        <div style={{position: 'absolute', left: -10, top: 190, width: 500 * strike, height: 3, background: C.ink}} />
      </div>
      {trio.map((s, i) => { const t = eo(ramp(f, world - 6 + i * 4, world + 6 + i * 4));
        return <div key={s} style={{position: 'absolute', left: 700 + i * 380, top: 200 + (1 - t) * 30, width: 360, height: 360, borderRadius: 12, overflow: 'hidden', opacity: t}}>
          <Img src={fr(s)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>; })}
      <Kicker color={C.soft} style={{position: 'absolute', left: 700, top: 590, opacity: eo(ramp(f, world, world + 10))}}>In your world · village · street · palace</Kicker>
      {head('2', 'Test it in your world.', test)}
    </AbsoluteFill>;
  }
  const roles = [{n: 'D.P.', a: dp, x: 1380, y: 250}, {n: 'Designer', a: des, x: 1440, y: 470}, {n: 'Colourist', a: colr, x: 1380, y: 690}];
  const cardX = 560, cardY = 150, cw = 1170 * 0.55, ch = 1500 * 0.55;
  return <AbsoluteFill style={{background: C.bg}}>
    <div style={{position: 'absolute', left: cardX, top: cardY, width: cw, height: ch * 0.82, overflow: 'hidden', borderRadius: 22, boxShadow: '0 40px 100px rgba(0,0,0,.6)', opacity: eo(ramp(f, use - 2, use + 10))}}>
      <Img src={ui('m_sheetel0.png')} style={{width: cw}} />
    </div>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {roles.map(r => { const t = eio(ramp(f, r.a - 4, r.a + 8)); const x0 = cardX + cw, y0 = cardY + 380;
        return <g key={r.n} opacity={t > 0 ? 1 : 0}><line x1={x0} y1={y0} x2={lerp(x0, r.x - 20, t)} y2={lerp(y0, r.y + 30, t)} stroke={C.red} strokeWidth={2} /><circle cx={r.x - 20} cy={r.y + 30} r={6 * t} fill={C.red} /></g>; })}
    </svg>
    {roles.map(r => <div key={r.n} style={{position: 'absolute', left: r.x, top: r.y, fontFamily: SERIF, fontSize: 60, color: C.ink, opacity: eo(ramp(f, r.a, r.a + 8))}}>{r.n}</div>)}
    <div style={{position: 'absolute', left: 120, top: 200, width: 400, opacity: eo(ramp(f, use, use + 10))}}>
      <Kicker color={C.red} style={{fontSize: 24}}>Tip 3</Kicker><Title size={72} style={{marginTop: 12}}>Brief with the readings.</Title>
      <Kicker color={C.soft} style={{marginTop: 30, opacity: eo(ramp(f, lang - 4, lang + 8))}}>One language</Kicker>
    </div>
  </AbsoluteFill>;
};
