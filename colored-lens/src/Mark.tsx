import React from 'react';
import {clamp} from './kit';
// The real Colored Lens mark (assets/icon-only.png): a thick "C" with a conic hue sweep and a white dot (the lens).
// Geometry measured from the 1024px icon: ring mid-radius 312, stroke 113, gap ±33°, dot at 0.732·R, radius 0.18·R.
export const STOPS: [number, string][] = [[-33, '#ff6a00'], [-40, '#fe6701'], [-70, '#ed3721'], [-100, '#e81749'], [-130, '#f8147e'], [-160, '#d10c8c'], [-190, '#870181'],
  [-220, '#3c3cae'], [-250, '#047dc8'], [-280, '#1fb06f'], [-310, '#68cd2e'], [-327, '#b0ce18']];
const hx = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const colorAt = (deg: number) => { // deg in [-327,-33]
  for (let i = 0; i < STOPS.length - 1; i++) { const [a, ca] = STOPS[i], [b, cb] = STOPS[i + 1];
    if (deg <= a && deg >= b) { const t = (a - deg) / (a - b); const A = hx(ca), B = hx(cb); return `rgb(${A.map((v, k) => Math.round(v + (B[k] - v) * t)).join(',')})`; } }
  return deg > -33 ? STOPS[0][1] : STOPS[STOPS.length - 1][1];
};
// p: draw-on progress (sweeps from the upper end anticlockwise, like the hue order); dot: 0..1 scale of the white dot.
export const Mark: React.FC<{cx?: number; cy?: number; R: number; p?: number; dot?: number; rot?: number; opacity?: number; glow?: number; strokeK?: number}> =
({cx = 960, cy = 540, R, p = 1, dot = 1, rot = 0, opacity = 1, glow = 0, strokeK = 1}) => {
  const segs = 120; const span = 294; const sw = R * 0.362 * strokeK;
  const items = [];
  for (let i = 0; i < segs; i++) {
    const t0 = i / segs; if (t0 >= p) break;
    const a0 = -33 - span * t0, a1 = -33 - span * Math.min(p, (i + 1) / segs) - 0.35;
    const r = (d: number) => (d + rot) * Math.PI / 180;
    const x0 = cx + R * Math.cos(r(a0)), y0 = cy + R * Math.sin(r(a0)), x1 = cx + R * Math.cos(r(a1)), y1 = cy + R * Math.sin(r(a1));
    items.push(<path key={i} d={`M ${x0} ${y0} A ${R} ${R} 0 0 0 ${x1} ${y1}`} stroke={colorAt((a0 + a1) / 2)} strokeWidth={sw} fill="none" />);
  }
  const dr = R * 0.18 * clamp(dot, 0, 50); const dx = cx + R * 0.732 * Math.cos(rot * Math.PI / 180), dy = cy + R * 0.732 * Math.sin(rot * Math.PI / 180);
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity}}>
    {glow > 0 && <circle cx={cx} cy={cy} r={R} fill="none" stroke="#e81749" strokeWidth={sw * 1.6} opacity={0.18 * glow} style={{filter: 'blur(40px)'}} />}
    {items}
    {dot > 0 && <circle cx={dx} cy={dy} r={dr} fill="#f4f4f5" />}
  </svg>;
};
export const dotPos = (cx: number, cy: number, R: number, rot = 0) => [cx + R * 0.732 * Math.cos(rot * Math.PI / 180), cy + R * 0.732 * Math.sin(rot * Math.PI / 180)];
