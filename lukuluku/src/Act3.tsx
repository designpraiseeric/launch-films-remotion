import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import prompt from "./hero_prompt.json";
import { B, C, CODE_HERO, CROP, FACE, INOUT, Ink, MONO, PIC, Pic, Rise, Ring, SANS, look, ramp } from "./kit";
import { Lattice } from "./Lattice";
import { Logo, Wordmark } from "./Act1";

const DECODE = "Candle · 85 mm · Haze · Vintage glass · Light mist · Kodak print · 35 mm · Scope";
const MONT: [string, string][] = [
  ["mont_00", "L6·O4·H0·K0·D0·C9·M0·2.39"], ["mont_01", "L5·O3·H0·K0·D0·C5·M0·2.39"], ["mont_02", "L5·O2·H0·K0·D0·C16·M3·2.39"],
  ["mont_03", "L10·O7·H0·K0·D0·C8·M2·2.39"], ["mont_04", "L2·O6·H0·K0·D0·C4·M6·2.39"], ["mont_05", "L9·O1·H0·K0·D0·C6·M8·2.39"],
  ["mont_06", "L3·O6·H0·K0·D2·C7·M0·2.39"], ["mont_07", "L11·O5·H0·K0·D0·C12·M5·2.39"], ["mont_08", "L1·O6·H0·K0·D4·C3·M0·2.39"],
  ["mont_09", "L4·O3·H0·K0·D0·C2·M2·2.39"], ["mont_10", "L6·O6·H0·K0·D0·C10·M4·2.39"], ["mont_11", "L7·O4·H0·K2·D0·C11·M0·2.39"],
];
/* the prompt, trimmed to what fits, with the phrases that came from the code */
const PROMPT_LINES = (prompt as { prompt: string }).prompt.split("\n").slice(0, 6);
const KEYS = ["Medium close-up", "slow push-in", "Practical-only (candle / tungsten)", "Portrait 85mm T1.4", "light haze", "vintage glass", "light mist", "Kodak print film", "35 mm"];

const Typed: React.FC<{ f: number }> = ({ f }) => {
  const a = B.code, b = B.loud + 10, n = CODE_HERO.length;
  const shown = Math.max(0, Math.min(n, Math.floor(((f - a) / (b - a)) * n) + 1));
  return (
    <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 96, letterSpacing: "0.01em", whiteSpace: "pre" }}>
      {CODE_HERO.split("").map((ch, i) => (
        <span key={i} style={{ color: i >= shown ? "transparent" : i === shown - 1 && f < b ? C.amber : ch === "·" ? C.ash : C.bone }}>{ch}</span>
      ))}
    </div>
  );
};

function highlight(line: string, f: number, li: number) {
  // split out key phrases; each lights amber in reading order
  const parts: React.ReactNode[] = []; let rest = line; let k = 0;
  while (rest.length) {
    let best = -1, key = "";
    for (const kk of KEYS) { const i = rest.toLowerCase().indexOf(kk.toLowerCase()); if (i >= 0 && (best < 0 || i < best)) { best = i; key = kk; } }
    if (best < 0) { parts.push(rest); break; }
    parts.push(rest.slice(0, best));
    const ki = KEYS.findIndex((x) => x === key), at = B.orAI + 8 + ki * 6;
    parts.push(<span key={`${li}-${k++}`} style={{ color: f >= at ? C.amber : C.bone }}>{rest.slice(best, best + key.length)}</span>);
    rest = rest.slice(best + key.length);
  }
  return parts;
}

export const Act3: React.FC = () => {
  const f = useCurrentFrame();

  // 1. The code, said out loud.
  if (f < B.hand) {
    return (
      <AbsoluteFill>
        <Ink />
        <Pic src={look("hero_graded")} brightness={ramp(f, B.act3, B.act3 + 14, 1, 0.16)} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 420, textAlign: "center", opacity: f >= B.code ? 1 : 0 }}><Typed f={f} /></div>
        <Rise f={f} at={B.loud} style={{ left: 0, right: 0, top: 560, textAlign: "center" }}>
          <div style={{ fontFamily: SANS, fontSize: 36, color: C.ash }}>{DECODE}</div>
        </Rise>
      </AbsoluteFill>
    );
  }

  // 2. LUT: the real exported cube, then the prompt.
  if (f < B.sameFace) {
    const isLut = f < B.orAI;
    return (
      <AbsoluteFill>
        <Ink />
        <div style={{ position: "absolute", left: 0, right: 0, top: 96, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 40, color: C.bone,
          translate: `0px ${ramp(f, B.hand, B.hand + 12, 30, 0)}px`, opacity: ramp(f, B.hand, B.hand + 10) }}>
          {CODE_HERO.split("·").map((s, i, a) => <span key={i}>{s}{i < a.length - 1 && <span style={{ color: C.ash }}>·</span>}</span>)}
        </div>
        {isLut ? (
          <>
            <Lattice f={f} cx={960} cy={490} size={380} reveal={ramp(f, B.hand + 2, B.hand + 20)} spin={-0.6 + (f - B.hand) * 0.018} />
            <Rise f={f} at={B.lut} style={{ left: 0, right: 0, top: 870, textAlign: "center" }}>
              <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 36, color: C.amber }}>lukuluku_L10_O6_H1_K1_D1_C1_M2_2.39.cube</div>
              <div style={{ fontFamily: MONO, fontSize: 24, color: C.ash, marginTop: 10, letterSpacing: "0.08em" }}>33³ LUT · LOGC3 IN · REC.709 OUT</div>
            </Rise>
          </>
        ) : (
          <div style={{ position: "absolute", left: 210, width: 1500, top: 300, fontFamily: MONO, fontSize: 30, lineHeight: 1.55, color: C.bone,
            opacity: ramp(f, B.orAI, B.orAI + 8), translate: `0px ${ramp(f, B.orAI, B.orAI + 10, 16, 0)}px` }}>
            {PROMPT_LINES.map((l, i) => <div key={i} style={{ marginBottom: 14 }}>{highlight(l, f, i)}</div>)}
          </div>
        )}
      </AbsoluteFill>
    );
  }

  // 3. Same face. Same light. Every film you can imagine.
  if (f < B.endIris) {
    const n = MONT.length, a = B.everyFilm, b = B.imagine + 12;
    const times = MONT.map((_, j) => Math.round(a + (b - a) * Math.pow(j / n, 0.7)));
    let src = "hero_graded", code = CODE_HERO;
    if (f >= a && f < b) { const j = times.filter((t) => f >= t).length - 1; src = MONT[j][0]; code = MONT[j][1]; }
    return (
      <AbsoluteFill>
        <Ink />
        <Pic src={look(src)} />
        <div style={{ position: "absolute", left: 0, right: 0, top: PIC.y + CROP.top + CROP.h + 40, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 40,
          color: src === "hero_graded" ? C.ash : C.amber, opacity: ramp(f, B.sameFace + 6, B.sameFace + 16) }}>{code}</div>
      </AbsoluteFill>
    );
  }

  // 4. Back to the sphere: the logo, and where to get it.
  const r = ramp(f, B.endIris, B.endTitle, 1100, 210, INOUT);
  const fade = 1 - ramp(f, B.total - 22, B.total - 2);
  return (
    <AbsoluteFill>
      <Ink />
      <AbsoluteFill style={{ opacity: fade }}>
        {f < B.endTitle && (
          <>
            <Pic src={look("hero_graded")} clip={`circle(${r}px at ${FACE.x - PIC.x}px ${FACE.y - PIC.y - CROP.top}px)`} opacity={ramp(f, B.endIris + 6, B.endTitle - 2, 1, 0)} />
            <Ring r={r} />
          </>
        )}
        {f >= B.endTitle - 2 && <Logo f={f} at={B.endTitle} />}
        <Wordmark f={f} at={B.endTitle} />
        <Rise f={f} at={B.free} style={{ left: 0, right: 0, top: 760, textAlign: "center" }}>
          <div style={{ fontFamily: SANS, fontSize: 46, color: C.bone }}>Free on the web and Android</div>
        </Rise>
        <Rise f={f} at={B.free + 8} style={{ left: 0, right: 0, top: 836, textAlign: "center" }}>
          <div style={{ fontFamily: MONO, fontSize: 34, color: C.amber }}>designpraiseeric.github.io/lukuluku</div>
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
