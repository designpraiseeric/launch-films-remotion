import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {C, SERIF, SANS} from './theme';

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ramp = (f: number, a: number, b: number) => clamp((f - a) / Math.max(1, b - a));
export const eo = (t: number) => 1 - Math.pow(1 - clamp(t), 3);          // ease-out cubic
export const eio = (t: number) => { t = clamp(t); return t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2; };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const fr = (n: string) => staticFile(`frames/${n}.jpg`);
export const ui = (n: string) => staticFile(`ui/${n}`);

// Full-bleed photographic frame with a slow, linear push (pure function of frame).
export const Plate: React.FC<{src: string; from?: number; dur?: number; z0?: number; z1?: number; x?: number; y?: number; style?: React.CSSProperties; filter?: string; origin?: string}> =
({src, from = 0, dur = 90, z0 = 1.0, z1 = 1.06, x = 0, y = 0, style, filter, origin = '50% 50%'}) => {
  const f = useCurrentFrame();
  const s = lerp(z0, z1, clamp((f - from) / dur));
  return <AbsoluteFill style={{overflow: 'hidden', ...style}}>
    <Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `translate(${x}px,${y}px) scale(${s})`, transformOrigin: origin, filter}} />
  </AbsoluteFill>;
};

// THE LENS: one circle that carries the film. r = radius in px; p = draw-on progress 0..1.
export const Ring: React.FC<{cx?: number; cy?: number; r: number; color?: string; w?: number; p?: number; rot?: number; opacity?: number; glow?: boolean; dash?: string}> =
({cx = 960, cy = 540, r, color = C.red, w = 3, p = 1, rot = -90, opacity = 1, glow = false, dash}) => {
  const L = 2 * Math.PI * r;
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity}}>
    {glow && <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={w * 6} opacity={0.12} style={{filter: 'blur(14px)'}} />}
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={w}
      strokeDasharray={dash ?? `${L * clamp(p)} ${L}`} transform={`rotate(${rot} ${cx} ${cy})`} strokeLinecap="round" />
  </svg>;
};

// Circular aperture: shows children only inside the circle (the iris transition).
export const Iris: React.FC<{cx?: number; cy?: number; r: number; children: React.ReactNode}> = ({cx = 960, cy = 540, r, children}) =>
  <AbsoluteFill style={{clipPath: `circle(${Math.max(0, r)}px at ${cx}px ${cy}px)`}}>{children}</AbsoluteFill>;

export const Kicker: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({children, color = C.mute, style}) =>
  <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 22, letterSpacing: '0.28em', textTransform: 'uppercase', color, ...style}}>{children}</div>;

export const Title: React.FC<{children: React.ReactNode; size?: number; italic?: boolean; color?: string; style?: React.CSSProperties}> = ({children, size = 120, italic, color = C.ink, style}) =>
  <div style={{fontFamily: SERIF, fontWeight: italic ? 400 : 600, fontStyle: italic ? 'italic' : 'normal', fontSize: size, lineHeight: 1.04, letterSpacing: '-0.01em', color, ...style}}>{children}</div>;

// Word-by-word reveal tied to absolute cue frames (each word fades/rises at its own cue).
export const Reveal: React.FC<{words: string[]; cues: number[]; style?: React.CSSProperties; dur?: number}> = ({words, cues, style, dur = 8}) => {
  const f = useCurrentFrame();
  return <span style={style}>{words.map((w, i) => { const t = eo(ramp(f, cues[i] ?? cues[cues.length - 1], (cues[i] ?? 0) + dur));
    return <span key={i} style={{display: 'inline-block', opacity: t, transform: `translateY(${(1 - t) * 18}px)`, marginRight: '0.26em'}}>{w}</span>; })}</span>;
};

// Fade helper: in at a..a+d, out at b-d..b
export const fade = (f: number, a: number, b: number, d = 8) => Math.min(eo(ramp(f, a, a + d)), 1 - ramp(f, b - d, b));

// Dark scrim for legibility behind type
export const Scrim: React.FC<{o?: number; dir?: string}> = ({o = 0.6, dir = 'to top'}) =>
  <AbsoluteFill style={{background: `linear-gradient(${dir}, rgba(5,5,7,${o}) 0%, rgba(5,5,7,${o * 0.5}) 35%, rgba(5,5,7,0) 70%)`}} />;

// Cursor: a crisp vector arrow; click = small ring pulse.
export const Cursor: React.FC<{x: number; y: number; click?: number; scale?: number}> = ({x, y, click = -1, scale = 1}) => {
  const f = useCurrentFrame(); const c = click >= 0 ? ramp(f, click, click + 12) : 0; const pressed = click >= 0 && f >= click && f < click + 5;
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    {click >= 0 && f >= click && <circle cx={x} cy={y} r={10 + 34 * eo(c)} fill="none" stroke="#fff" strokeWidth={2} opacity={1 - c} />}
    <g transform={`translate(${x},${y}) scale(${scale * (pressed ? 0.9 : 1)})`}>
      <path d="M0 0 L0 34 L9 26 L15 40 L21 37 L15 24 L27 24 Z" fill="#fff" stroke="#000" strokeWidth={1.6} strokeLinejoin="round" />
    </g>
  </svg>;
};

// A UI capture treated as an object: rounded, hairline border, soft shadow, cropped by source rect.
export const UICrop: React.FC<{src: string; sw: number; sh: number; crop: [number, number, number, number]; x: number; y: number; w: number; radius?: number; style?: React.CSSProperties}> =
({src, sw, sh, crop, x, y, w, radius = 18, style}) => {
  const [cx, cy, cw, ch] = crop; const k = w / cw; const h = ch * k;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', borderRadius: radius, border: `1px solid ${C.line}`, boxShadow: '0 30px 80px rgba(0,0,0,.55)', background: C.p1, ...style}}>
    <Img src={src} style={{position: 'absolute', left: -cx * k, top: -cy * k, width: sw * k, height: sh * k, maxWidth: 'none'}} />
  </div>;
};

export const hexA = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
export const mix = (h1: string, h2: string, t: number) => { const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16);
  const r = Math.round(lerp(a >> 16, b >> 16, t)), g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, t)), bl = Math.round(lerp(a & 255, b & 255, t));
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1); };
