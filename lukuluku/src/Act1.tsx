import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { B, C, CROP, FACE, INOUT, Ink, MONO, OUT, PIC, Pic, Rise, Ring, SANS, look, pick, ramp } from "./kit";
import { Sphere } from "./Sphere";

/* Logo: the lit sphere inside the amber ring, the same place the face lives. */
export const Logo: React.FC<{ f: number; at: number; ringFrom?: number }> = ({ f, at, ringFrom }) => {
  const r = ringFrom != null ? ramp(f, at - 28, at, ringFrom, 210, INOUT) : 210;
  const lit = ramp(f, at, at + 26);
  return (
    <>
      {f >= at - 2 && <Sphere cx={FACE.x} cy={FACE.y} r={150} keyAngle={ramp(f, at, at + 30, 120, 42)} keyI={lit} rim={ramp(f, at + 6, at + 30)} />}
      <Ring r={r} />
    </>
  );
};

export const Wordmark: React.FC<{ f: number; at: number; sub?: string; subAt?: number }> = ({ f, at, sub, subAt }) => (
  <>
    <Rise f={f} at={at} style={{ left: 0, right: 0, top: 600, textAlign: "center" }}>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 112, letterSpacing: "0.2em", color: C.bone, paddingLeft: "0.2em" }}>LUKULUKU</div>
    </Rise>
    {sub && subAt != null && (
      <Rise f={f} at={subAt} style={{ left: 0, right: 0, top: 752, textAlign: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 400, fontSize: 46, color: C.ash }}>{sub}</div>
      </Rise>
    )}
  </>
);

const SCENES = ["S1", "S2", "S1b", "S3", "S4"]; // S1b in the middle: it becomes the frame

export const Act1: React.FC = () => {
  const f = useCurrentFrame();

  // 1. Sphere: the key swings round from behind and lands on "light"; slides to the side on "falls".
  if (f < B.hides) {
    const keyAngle = f < B.falls ? ramp(f, 8, B.light, 175, 38, INOUT) : ramp(f, B.falls, B.falls + 30, 38, 92, INOUT);
    return (
      <AbsoluteFill>
        <Ink />
        <Sphere cx={FACE.x} cy={ramp(f, 20, B.hides - 6, 540, FACE.y + 14, INOUT)} r={FACE.r * ramp(f, 0, B.hides, 0.9, 1.0, (t) => t)} keyAngle={keyAngle}
          keyI={ramp(f, 0, 40)} rim={ramp(f, B.light - 20, B.light + 14)} />
      </AbsoluteFill>
    );
  }

  // 2. Match cut to the face; four lights on four words; amber iris closes to the logo ring.
  if (f < B.title) {
    const src = pick(f, [[B.hides, "a_L2"], [B.says, "a_L7"], [B.person, "a_L10"], [B.standing, "a_L6"], [B.in_it, "a_L4"]]);
    const r = ramp(f, B.iris_out, B.title, 1100, 210, INOUT);
    const closing = f >= B.iris_out;
    return (
      <AbsoluteFill>
        <Ink />
        <Pic src={look(src)} clip={closing ? `circle(${r}px at ${FACE.x - PIC.x}px ${FACE.y - PIC.y - CROP.top}px)` : undefined}
          opacity={closing ? ramp(f, B.iris_out + 6, B.title - 2, 1, 0) : 1} />
        {closing && <Ring r={r} />}
      </AbsoluteFill>
    );
  }

  // 3. Title: the logo rebuilt in 3D.
  if (f < B.realFaces) {
    const out = ramp(f, B.realFaces - 8, B.realFaces, 1, 0);
    return (
      <AbsoluteFill>
        <Ink />
        <AbsoluteFill style={{ opacity: out }}>
          <Logo f={f} at={B.title} />
          <Wordmark f={f} at={B.title} sub="A look lab for filmmakers." subAt={B.lookLab} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // 4. Real faces: five scenes, then they collapse into the one frame. Timecode 00:00:00:00 on "frame".
  const tileW = 336, gap = 20, row = SCENES.length * tileW + (SCENES.length - 1) * gap, x0 = (1920 - row) / 2, ty = 380;
  const col = ramp(f, B.before, B.before + 24, 0, 1, INOUT);
  return (
    <AbsoluteFill>
      <Ink />
      {SCENES.map((s, i) => {
        const appear = B.realFaces + i * 3;
        const x = x0 + i * (tileW + gap);
        if (s === "S1b") {
          // tile -> fixed picture window (2.39)
          const L = x + (PIC.x - x) * col, T = ty + (PIC.y + CROP.top - ty) * col, W = tileW + (PIC.w - tileW) * col;
          const H = W / 2.39;
          return (
            <div key={s} style={{ position: "absolute", left: L, top: T, width: W, height: H, overflow: "hidden", opacity: ramp(f, appear, appear + 8) }}>
              <Img src={staticFile(`looks/scene_${s}.png`)} style={{ position: "absolute", width: W, height: W / 2, top: -(W / 2 - H) / 2 }} />
              <Img src={look("b_base")} style={{ position: "absolute", width: W, height: W / 2, top: -(W / 2 - H) / 2, opacity: ramp(f, B.before + 14, B.before + 30) }} />
            </div>
          );
        }
        return (
          <div key={s} style={{ position: "absolute", left: x, top: ty, width: tileW, height: tileW / 2.39, overflow: "hidden",
            opacity: ramp(f, appear, appear + 8) * (1 - ramp(f, B.before, B.before + 10)), translate: `0px ${ramp(f, appear, appear + 10, 16, 0)}px` }}>
            <Img src={staticFile(`looks/scene_${s}.png`)} style={{ position: "absolute", width: tileW, height: tileW / 2, top: -(tileW / 2 - tileW / 2.39) / 2 }} />
          </div>
        );
      })}
      {f >= B.frame && (
        <Rise f={f} at={B.frame} style={{ left: 0, right: 0, top: PIC.y + CROP.top + CROP.h + 26, textAlign: "center" }}>
          <div style={{ fontFamily: MONO, fontSize: 30, letterSpacing: "0.12em", color: C.amber }}>00:00:00:00</div>
        </Rise>
      )}
    </AbsoluteFill>
  );
};
export { OUT };
