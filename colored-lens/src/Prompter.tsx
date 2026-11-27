import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {C, SANS, SERIF} from './theme';
import {allLines, TOTAL} from './tl';
import {eo, ramp, clamp} from './kit';
// Recording prompter: read along with the guide. Each word lights as the guide says it; three dots count you in to every paragraph.
export const PROMPT_TOTAL = TOTAL + 60;
const clean = (w: string) => w.replace('gay-lay', 'gele').replace('A.I.', 'AI').replace('ree-enactment', 're-enactment');
export const Prompter: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30; const L = allLines();
  const idx = Math.max(0, L.findIndex((l: any, i: number) => t < (L[i + 1]?.start ?? 1e9) - 0.9));
  const cur = L[idx], nxt = L[idx + 1];
  const toks = (l: any) => { const s = l.text.split(/\s+/); return s.length === l.words.length ? s : l.words.map((w: any) => w.w); };
  const ct = toks(cur);
  const count = cur.start - t; // seconds until this paragraph starts
  const mm = Math.floor(t / 60), ss = (t % 60).toFixed(1).padStart(4, '0');
  return <AbsoluteFill style={{background: C.bg, padding: '90px 140px', fontFamily: SANS}}>
    <Audio src={staticFile('guide.wav')} />
    <div style={{display: 'flex', justifyContent: 'space-between', color: C.mute, fontSize: 26, letterSpacing: '0.2em', textTransform: 'uppercase'}}>
      <span>Colored Lens · VO prompter · paragraph {idx + 1} / {L.length}</span><span>{mm}:{ss}</span></div>
    <div style={{display: 'flex', gap: 18, marginTop: 50, height: 30}}>
      {[3, 2, 1].map(k => <div key={k} style={{width: 26, height: 26, borderRadius: 13, background: count > 0 && count <= k ? '#e31837' : '#24242c'}} />)}
      <span style={{color: C.soft, fontSize: 24, marginLeft: 12}}>{count > 0 ? 'get ready…' : 'read'}</span>
    </div>
    <div style={{fontFamily: SERIF, fontSize: 72, lineHeight: 1.32, marginTop: 40, maxWidth: 1640}}>
      {cur.words.map((w: any, i: number) => { const on = t >= w.t - 0.02; const next = cur.words[i + 1]; const active = on && (!next || t < next.t);
        return <span key={i} style={{color: on ? C.ink : '#4a4a55', borderBottom: active ? '4px solid #e31837' : '4px solid transparent', marginRight: '0.24em', display: 'inline-block'}}>{clean(ct[i])}</span>; })}
    </div>
    {nxt && <div style={{position: 'absolute', left: 140, right: 140, bottom: 90, fontSize: 32, lineHeight: 1.4, color: '#5a5a66'}}>
      <span style={{fontSize: 20, letterSpacing: '0.2em', color: C.mute}}>NEXT · </span>{toks(nxt).map(clean).join(' ')}</div>}
  </AbsoluteFill>;
};
