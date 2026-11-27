import React from 'react';
import {AbsoluteFill} from 'remotion';
import {eio, eo, lerp, clamp} from './kit';
// Transition grammar (all from the mark): dot = the white lens-dot grows into the next shot; iris = a lens opens from centre;
// wheel = a hue-wheel sweep (the C drawing on); slide = a push with a hairline seam; cut = on the word.
export const Reveal: React.FC<{type: string; p: number; children: React.ReactNode; x?: number; y?: number}> = ({type, p, children, x = 960, y = 540}) => {
  if (type === 'cut' || p >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const t = eio(p);
  if (type === 'dot' || type === 'iris') {
    const r = lerp(type === 'dot' ? 20 : 0, 1250, t);
    return <AbsoluteFill>
      <AbsoluteFill style={{clipPath: `circle(${r}px at ${x}px ${y}px)`}}>{children}</AbsoluteFill>
      <svg width={1920} height={1080} style={{position: 'absolute'}}><circle cx={x} cy={y} r={r} fill="none" stroke="#f4f4f5" strokeWidth={lerp(4, 1, t)} opacity={1 - t} /></svg>
    </AbsoluteFill>;
  }
  if (type === 'wheel') {
    const deg = 360 * t; const m = `conic-gradient(from -33deg at 50% 50%, #000 0deg, #000 ${deg}deg, transparent ${deg + 0.5}deg)`;
    return <AbsoluteFill style={{WebkitMaskImage: m, maskImage: m} as any}>{children}</AbsoluteFill>;
  }
  if (type === 'slide') {
    const dx = (1 - t) * 1920;
    return <AbsoluteFill style={{transform: `translateX(${dx}px)`}}>{children}<div style={{position: 'absolute', left: -2, top: 0, bottom: 0, width: 2, background: '#e31837', opacity: 1 - t}} /></AbsoluteFill>;
  }
  return <AbsoluteFill>{children}</AbsoluteFill>;
};
// what happens to the outgoing shot underneath
export const outStyle = (type: string, p: number): React.CSSProperties => {
  if (p <= 0) return {};
  const t = eio(clamp(p));
  if (type === 'slide') return {transform: `translateX(${-t * 640}px) scale(${1 - 0.06 * t})`, filter: `brightness(${1 - 0.6 * t})`};
  if (type === 'cut') return {};
  return {transform: `scale(${1 + 0.05 * t})`, filter: `brightness(${1 - 0.55 * t})`};
};
