import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill } from "remotion";
import * as THREE from "three";
import pts from "./lut_points.json";
import { toWorld } from "./Sphere";

/* The real exported LUT (hero look, graded), 17^3 samples: position = input colour, colour = output colour. */
export const Lattice: React.FC<{ f: number; cx: number; cy: number; size: number; reveal: number; spin: number }> = ({
  cx, cy, size, reveal, spin,
}) => {
  const [x, y] = toWorld(cx, cy);
  const S = size / (1080 / (2 * 10 * Math.tan((15 * Math.PI) / 180)));
  const { geo, edges, dot } = useMemo(() => {
    const P = pts as number[][];
    const pos = new Float32Array(P.length * 3), col = new Float32Array(P.length * 3);
    P.forEach((p, i) => {
      pos.set([p[0] - 0.5, p[1] - 0.5, p[2] - 0.5], i * 3);
      const c = new THREE.Color(p[3], p[4], p[5]).convertSRGBToLinear(); // display values -> linear for three
      col.set([c.r, c.g, c.b], i * 3);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const e = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
    const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d")!;
    x.fillStyle = "#fff"; x.beginPath(); x.arc(32, 32, 28, 0, Math.PI * 2); x.fill();
    const dot = new THREE.CanvasTexture(cv);
    return { geo: g, edges: e, dot };
  }, []);
  // reveal: points grow from the black corner outwards (draw range by distance order is costly; use scale+opacity)
  return (
    <AbsoluteFill><ThreeCanvas
      width={1920}
      height={1080}
      camera={{ fov: 30, position: [0, 0, 10], near: 0.1, far: 100 }}
      gl={{ toneMapping: THREE.NoToneMapping, antialias: true }}
    >
      <group position={[x, y, 0]} rotation={[0.42, spin, 0]} scale={S}>
        <points geometry={geo}>
          <pointsMaterial size={0.1} vertexColors sizeAttenuation transparent alphaMap={dot} alphaTest={0.4} opacity={reveal} />
        </points>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color="#D9A441" transparent opacity={0.9 * reveal} />
        </lineSegments>
      </group>
    </ThreeCanvas></AbsoluteFill>
  );
};
