import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill } from "remotion";
import * as THREE from "three";

/* Camera: fov 30, z = 10 -> 1080 px span 2*10*tan(15deg) world units. */
const PX = 1080 / (2 * 10 * Math.tan((15 * Math.PI) / 180));
export const toWorld = (x: number, y: number): [number, number] => [(x - 960) / PX, -(y - 540) / PX];

/**
 * The deep-brown sphere: a face reduced to a form that light falls on.
 * keyAngle: degrees around the vertical axis from the camera (0 = front, 90 = side, 180 = behind), viewer-left.
 */
export const Sphere: React.FC<{
  cx: number; cy: number; r: number; keyAngle: number; keyI: number; rim: number; keyLift?: number;
}> = ({ cx, cy, r, keyAngle, keyI, rim, keyLift = 0.45 }) => {
  const [x, y] = toWorld(cx, cy);
  const R = r / PX;
  const a = (keyAngle * Math.PI) / 180;
  const d = 6;
  const keyPos: [number, number, number] = [x - Math.sin(a) * d, y + keyLift * d, Math.cos(a) * d];
  const rimPos: [number, number, number] = [x + 4.2, y + 1.6, -4.5];
  return (
    <AbsoluteFill><ThreeCanvas
      width={1920}
      height={1080}
      camera={{ fov: 30, position: [0, 0, 10], near: 0.1, far: 100 }}
      gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.0, antialias: true }}
    >
      <pointLight position={keyPos} intensity={keyI * 3.2} color="#ffc78f" decay={0} />
      <pointLight position={rimPos} intensity={rim * 2.6} color="#46AACD" decay={0} />
      <ambientLight intensity={0.012} />
      <mesh position={[x, y, 0]}>
        <sphereGeometry args={[R, 160, 160]} />
        <meshPhysicalMaterial
          color="#4a2a1b" roughness={0.5} sheen={0.45} sheenColor="#e0a878" sheenRoughness={0.5}
          clearcoat={0.18} clearcoatRoughness={0.45}
        />
      </mesh>
    </ThreeCanvas></AbsoluteFill>
  );
};
