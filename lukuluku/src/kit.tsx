import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import beats from "./beats.json";

/* ---------- look-dev bible: palette (each colour has one job) ---------- */
export const C = {
  ink: "#0E0E0F", // the void
  bone: "#E8E6E3", // words
  ash: "#8D8A86", // secondary words, empty slots
  amber: "#D9A441", // the only pointer: active choice, ring, cursor
  rim: "#46AACD", // only ever light, never type
};
export const SANS = "Inter, sans-serif";
export const MONO = "JetBrains Mono, monospace";

loadFont({ family: "Inter", url: staticFile("fonts/inter-latin-400-normal.woff2"), weight: "400" });
loadFont({ family: "Inter", url: staticFile("fonts/inter-latin-600-normal.woff2"), weight: "600" });
loadFont({ family: "JetBrains Mono", url: staticFile("fonts/jetbrains-mono-latin-500-normal.woff2"), weight: "500" });

export const B = beats as unknown as Record<string, number> & {
  words: { w: string; f: number; line: string }[];
  lines: { id: string; from: number; to: number; text: string }[];
};

/* ---------- geometry: the face never moves ---------- */
// The 1536x768 plate is placed so the head centre (plate 784,240) lands on x=960.
export const PIC = { x: 176, y: 96, w: 1536, h: 768 };
export const CROP = { top: (768 - 1536 / 2.39) / 2, h: 1536 / 2.39 }; // 2.39:1 window inside the plate
export const FACE = { x: 960, y: 96 + 240, r: 180 };

/* ---------- timing helpers ---------- */
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const ramp = (f: number, a: number, b: number, from = 0, to = 1, ease = OUT) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
/** latest entry whose start frame <= f */
export function pick<T>(f: number, list: [number, T][]): T {
  let cur = list[0][1];
  for (const [s, v] of list) if (f >= s) cur = v;
  return cur;
}
export const look = (n: string) => staticFile(`looks/${n}.png`);

/* ---------- the picture: a plate in the fixed 2.39 window ---------- */
export const Pic: React.FC<{ src: string; opacity?: number; clip?: string; brightness?: number }> = ({
  src, opacity = 1, clip, brightness = 1,
}) => (
  <div
    style={{
      position: "absolute", left: PIC.x, top: PIC.y + CROP.top, width: PIC.w, height: CROP.h,
      overflow: "hidden", opacity, clipPath: clip, filter: brightness !== 1 ? `brightness(${brightness})` : undefined,
    }}
  >
    <Img src={src} style={{ position: "absolute", left: 0, top: -CROP.top, width: PIC.w, height: PIC.h }} />
  </div>
);

/** Post-process wipe: the new look is laid over the old one behind an amber hairline. */
export const Wipe: React.FC<{ f: number; at: number; from: string; to: string; dur?: number }> = ({ f, at, from, to, dur = 10 }) => {
  const p = ramp(f, at, at + dur, 0, 1, INOUT);
  if (f < at) return <Pic src={from} />;
  if (p >= 1) return <Pic src={to} />;
  const x = PIC.x + PIC.w * p;
  return (
    <>
      <Pic src={from} />
      <Pic src={to} clip={`inset(0 ${100 - p * 100}% 0 0)`} />
      <div style={{ position: "absolute", left: x - 1, top: PIC.y + CROP.top, width: 2, height: CROP.h, background: C.amber }} />
    </>
  );
};

/** Text that rises 14px out of a mask over 10 frames. */
export const Rise: React.FC<{ f: number; at: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ f, at, style, children }) => (
  <div style={{ position: "absolute", overflow: "hidden", ...style }}>
    <div style={{ translate: `0px ${ramp(f, at, at + 10, 14, 0)}px`, opacity: ramp(f, at, at + 8) }}>{children}</div>
  </div>
);

/** Amber ring: the lens / logo ring. Content inside is clipped to the ring when `clipChildren`. */
export const Ring: React.FC<{ r: number; cx?: number; cy?: number; width?: number; opacity?: number }> = ({
  r, cx = FACE.x, cy = FACE.y, width = 3, opacity = 1,
}) => (
  <div
    style={{
      position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: "50%",
      border: `${width}px solid ${C.amber}`, boxSizing: "border-box", opacity,
    }}
  />
);

export const Ink: React.FC = () => <AbsoluteFill style={{ backgroundColor: C.ink }} />;

export const CODE_HERO = "L10·O6·H1·K1·D1·C1·M2·2.39";
