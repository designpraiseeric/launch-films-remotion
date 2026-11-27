import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import atlas from "./atlas.json";
import { B, C, CROP, INOUT, Ink, MONO, PIC, Pic, Rise, SANS, Wipe, look, pick, ramp } from "./kit";

/* ---------- the look code bar: eight slots, two groups ---------- */
type Slot = { label: string; val: string; name: string; at: number };
export const SLOTS: Slot[] = [
  { label: "LIGHT", val: "L10", name: "Candle", at: B.theLight },
  { label: "LENS", val: "O6", name: "85 mm", at: B.theLens + 12 },
  { label: "AIR", val: "H1", name: "Haze", at: B.theAir },
  { label: "GLASS", val: "K1", name: "Vintage", at: B.vintage },
  { label: "FILTER", val: "D1", name: "Light mist", at: B.mist },
  { label: "COLOUR", val: "C1", name: "Kodak print", at: B.print },
  { label: "STOCK", val: "M2", name: "35 mm", at: B.thirty },
  { label: "FRAME", val: "2.39", name: "Scope", at: B.gradeThen },
];
const SW = PIC.w / 8, BAR_Y = 868;

export const CodeBar: React.FC<{ f: number; opacity?: number }> = ({ f, opacity = 1 }) => {
  const groupOn = (g: number) => (g === 0 ? f >= B.set && f < B.after : f >= B.after);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity }}>
      {[0, 1].map((g) => {
        const a = g === 0 ? 0 : 3, n = g === 0 ? 3 : 5, on = groupOn(g);
        const show = ramp(f, B.choices + (g ? 10 : 0), B.choices + (g ? 22 : 12));
        return (
          <div key={g} style={{ position: "absolute", left: PIC.x + a * SW + 10, top: BAR_Y - 44, width: n * SW - 20, opacity: show,
            display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: "0.16em", color: on ? C.amber : C.ash, whiteSpace: "nowrap" }}>
              {g === 0 ? "IN CAMERA" : "AFTER THE CAMERA"}
            </div>
            <div style={{ flex: 1, height: 2, background: on ? C.amber : "#3a3936" }} />
          </div>
        );
      })}
      {SLOTS.map((s, i) => {
        const filled = f >= s.at, fresh = filled && f < s.at + 24;
        const show = ramp(f, B.choices + i * 2, B.choices + i * 2 + 10);
        return (
          <div key={s.label} style={{ position: "absolute", left: PIC.x + i * SW + 10, top: BAR_Y, width: SW - 20, opacity: show }}>
            <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.14em", color: C.ash }}>{s.label}</div>
            <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 54, lineHeight: "70px", color: filled ? (fresh ? C.amber : C.bone) : "#3a3936",
              translate: `0px ${filled ? ramp(f, s.at, s.at + 8, 10, 0) : 0}px` }}>{filled ? s.val : "—"}</div>
            <div style={{ fontFamily: SANS, fontSize: 24, color: C.ash, opacity: filled ? ramp(f, s.at + 3, s.at + 12) : 0 }}>{s.name}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- the wall of rendered plates ---------- */
const A = atlas as { cols: number; rows: number; w: number; h: number; hero: number };
const HC = A.hero % A.cols, HR = Math.floor(A.hero / A.cols);
const Wall: React.FC<{ f: number }> = ({ f }) => {
  const sFull = 1920 / (A.cols * A.w);
  const k0 = { s: PIC.w / A.w, x: PIC.x, y: PIC.y };
  const k1 = { s: 1.35, x: 960 - (A.w * 1.35) / 2, y: 470 - (A.h * 1.35) / 2 };
  const k2 = { s: sFull, x: HC * A.w * sFull, y: (1080 - A.rows * A.h * sFull) / 2 + HR * A.h * sFull };
  let a = k0, b = k1, t = 0;
  if (f < B.hundreds) { a = k0; b = k1; t = ramp(f, B.rendered, B.rendered + 40, 0, 1, INOUT); }
  else if (f < B.then) { a = k1; b = k2; t = ramp(f, B.hundreds, B.hundreds + 34, 0, 1, INOUT); }
  else { a = k2; b = k0; t = ramp(f, B.then, B.then + 26, 0, 1, INOUT); }
  const s = Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * t);
  // keep the hero tile's on-screen size/position consistent with s (interpolate its centre)
  const cx = a.x + (A.w * a.s) / 2 + ((b.x + (A.w * b.s) / 2) - (a.x + (A.w * a.s) / 2)) * t;
  const cy = a.y + (A.h * a.s) / 2 + ((b.y + (A.h * b.s) / 2) - (a.y + (A.h * a.s) / 2)) * t;
  const tx = cx - (A.w * s) / 2, ty = cy - (A.h * s) / 2;
  return (
    <>
      <Img src={staticFile("wall/atlas.jpg")} style={{ position: "absolute", left: tx - HC * A.w * s, top: ty - HR * A.h * s,
        width: A.cols * A.w * s, height: A.rows * A.h * s, maxWidth: "none" }} />
      <div style={{ position: "absolute", left: tx - 1, top: ty - 1, width: A.w * s + 2, height: A.h * s + 2,
        border: `${Math.max(2, Math.min(3, s * 2))}px solid ${C.amber}`, boxSizing: "border-box" }} />
    </>
  );
};

const COLS = ["C0", "C1", "C11", "C2", "C12", "C10", "C3", "C9", "C5", "C15", "C6", "C13", "C16", "C7", "C8", "C4", "C14"];
const MEDS: [string, string][] = [["M1", "65 mm"], ["M2", "35 mm"], ["M6", "35 mm push"], ["M3", "16 mm"], ["M4", "Super 8"], ["M5", "VHS"], ["M7", "MiniDV"], ["M8", "Early digital"], ["M9", "Smartphone"], ["M10", "CCTV"], ["M0", "Clean digital"]];

/* ---------- grade sliders (replace the code bar while grading) ---------- */
const GR: [string, number, number, number, number][] = [ // label, from, to, min, max
  ["EXPOSURE", 0.25, 0.55, -1, 1], ["BLACKS", 0, -0.25, -1, 1], ["WHITES", 0, 0.12, -1, 1], ["TEMPERATURE", 0, 0.14, -1, 1], ["SATURATION", 1, 1.15, 0, 2],
];
const Sliders: React.FC<{ f: number; e: number; opacity: number }> = ({ f, e, opacity }) => (
  <div style={{ position: "absolute", left: PIC.x, top: BAR_Y - 10, width: PIC.w, opacity, display: "flex", gap: 36 }}>
    {GR.map(([lab, a, b, mn, mx], i) => {
      const v = a + (b - a) * e, p = (v - mn) / (mx - mn), p0 = (a - mn) / (mx - mn);
      return (
        <div key={lab} style={{ flex: 1, opacity: ramp(f, B.gradeThen + i * 2, B.gradeThen + i * 2 + 10) }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 22, letterSpacing: "0.1em", color: C.ash }}>
            <span>{lab}</span><span style={{ color: e > 0.02 && e < 1 ? C.amber : C.bone }}>{(v > 0 && lab !== "SATURATION" ? "+" : "") + v.toFixed(2)}</span>
          </div>
          <div style={{ position: "relative", height: 40, marginTop: 14 }}>
            <div style={{ position: "absolute", top: 18, left: 0, right: 0, height: 3, background: "#3a3936" }} />
            <div style={{ position: "absolute", top: 18, height: 3, background: C.amber, left: `${Math.min(p, p0) * 100}%`, width: `${Math.abs(p - p0) * 100}%` }} />
            <div style={{ position: "absolute", top: 8, left: `calc(${p * 100}% - 11px)`, width: 22, height: 22, borderRadius: 11, background: C.bone }} />
          </div>
        </div>
      );
    })}
  </div>
);

export const Act2: React.FC = () => {
  const f = useCurrentFrame();
  let picture: React.ReactNode = null;
  let bar = 1;

  if (f < B.rendered) {
    const src = pick(f, [[0, "b_base"], [B.theLight, "b_light"], [B.theLens, "b_lens_O5"], [B.theLens + 4, "b_lens_O2"], [B.theLens + 8, "b_lens_O1"], [B.theLens + 12, "b_lens_O6"], [B.theAir, "b_air"]]);
    picture = <Pic src={look(src)} />;
  } else if (f < B.then + 26) {
    bar = f < B.then ? 1 - ramp(f, B.rendered, B.rendered + 10) : ramp(f, B.then + 14, B.then + 26);
    const picFade = f < B.then ? 1 - ramp(f, B.rendered, B.rendered + 12) : ramp(f, B.then + 18, B.then + 26);
    picture = (<><Wall f={f} /><Pic src={look("b_air")} opacity={picFade} /></>);
  } else if (f < B.seventeen) {
    if (f < B.vintage) picture = <Pic src={look("b_air")} />;
    else if (f < B.mist) picture = <Wipe f={f} at={B.vintage} from={look("b_air")} to={look("b_K1")} />;
    else if (f < B.print) picture = <Wipe f={f} at={B.mist} from={look("b_K1")} to={look("b_D1")} />;
    else if (f < B.thirty) picture = <Wipe f={f} at={B.print} from={look("b_D1")} to={look("b_C1")} />;
    else picture = <Wipe f={f} at={B.thirty} from={look("b_C1")} to={look(`b_M2_${Math.floor(f / 3) % 4}`)} />;
  } else if (f < B.eleven) {
    // seventeen colour sciences: same face, every LUT
    const tw = 276, th = 138, g = 14, cols = 6;
    picture = (<>{COLS.map((c, i) => {
      const r = Math.floor(i / cols), cc = i % cols, inRow = r < 2 ? cols : COLS.length - 2 * cols;
      const x0 = (1920 - (inRow * tw + (inRow - 1) * g)) / 2, y0 = 222;
      const at = B.seventeen + i;
      return (
        <div key={c} style={{ position: "absolute", left: x0 + cc * (tw + g), top: y0 + r * (th + g), width: tw, height: th,
          opacity: ramp(f, at, at + 6), outline: c === "C1" ? `3px solid ${C.amber}` : undefined, outlineOffset: 3 }}>
          <Img src={look(`col_${c}`)} style={{ width: tw, height: th }} />
        </div>
      );
    })}</>);
  } else if (f < B.gradeThen) {
    // eleven stocks as a strip: 35mm -> 65mm -> VHS
    const fw = 980, fh = 410, gap = 44;
    const idx = f < B.sixty ? 1 : f < B.vhs ? 1 - ramp(f, B.sixty, B.sixty + 12, 0, 1, INOUT) : ramp(f, B.vhs, B.vhs + 9, 0, 5, INOUT);
    const enter = ramp(f, B.eleven, B.eleven + 14, 260, 0);
    const cur = Math.round(idx);
    picture = (<>
      {MEDS.map(([m], i) => {
        const x = 960 - fw / 2 + (i - idx) * (fw + gap) + enter;
        if (x > 1960 || x + fw < -40) return null;
        return (<div key={m} style={{ position: "absolute", left: x, top: 270, width: fw, height: fh, overflow: "hidden", opacity: ramp(f, B.eleven, B.eleven + 8) * (i === cur ? 1 : 0.45) }}>
          <Img src={look(`med_${m}`)} style={{ position: "absolute", width: fw, height: fw / 2, top: -(fw / 2 - fh) / 2 }} />
        </div>);
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 270 + fh + 22, textAlign: "center", fontFamily: MONO, fontSize: 30, letterSpacing: "0.1em", color: C.amber }}>
        {MEDS[cur][1].toUpperCase()}
      </div>
    </>);
  } else {
    // grade it yourself: the image interpolates through the app's own renders as the sliders move
    const e = ramp(f, B.grade, B.grade + 60, 0, 1, INOUT);
    const fi = e * 23, i0 = Math.floor(fi), i1 = Math.min(23, i0 + 1), t = fi - i0;
    const n = (i: number) => look(`grade_${String(i).padStart(2, "0")}`);
    picture = (<><Pic src={n(i0)} /><Pic src={n(i1)} opacity={t} />
      <Sliders f={f} e={e} opacity={1 - ramp(f, B.gradeEnd + 4, B.gradeEnd + 18)} /></>);
    bar = 1 - ramp(f, B.gradeThen - 4, B.gradeThen + 4);
  }

  return (
    <AbsoluteFill>
      <Ink />
      {picture}
      {bar > 0 && <CodeBar f={f} opacity={bar} />}
    </AbsoluteFill>
  );
};
export { CROP, Rise };
