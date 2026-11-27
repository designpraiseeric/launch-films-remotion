import React from 'react';
import {clamp} from './kit';
import data from './appdata.json';
export const HUE_LIST: {id: string; name: string; hex: string; tag: string}[] = (data as any).HUES;
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};
// The colour wheel: 13 hue arcs (the app's own hue order and hexes). gap = opening for the "C" mark.
export const Wheel: React.FC<{cx?: number; cy?: number; r: number; w?: number; p?: number; gap?: number; rot?: number; hi?: number; dimOthers?: number; opacity?: number}> =
({cx = 960, cy = 540, r, w = 6, p = 1, gap = 0, rot = 0, hi = -1, dimOthers = 1, opacity = 1}) => {
  const n = HUE_LIST.length; const span = 360 - gap; const seg = span / n; const g = Math.min(2.2, seg * 0.18);
  const start = gap / 2 + rot;
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity}}>
    {HUE_LIST.map((h, i) => {
      const local = clamp(p * n - i); if (local <= 0) return null;
      const a0 = start + i * seg + g / 2, a1 = a0 + (seg - g) * local;
      const col = h.id === 'black' ? '#3f3f46' : h.hex;
      const op = hi < 0 ? 1 : i === hi ? 1 : dimOthers;
      return <path key={h.id} d={arc(cx, cy, r, a0, a1)} stroke={col} strokeWidth={i === hi ? w * 1.9 : w} fill="none" strokeLinecap="butt" opacity={op} />;
    })}
  </svg>;
};
