import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {STOPS} from './Mark';

const hexRGB = (h: string) => new THREE.Color(h);
const colAt = (deg: number) => { for (let i = 0; i < STOPS.length - 1; i++) { const [a, ca] = STOPS[i], [b, cb] = STOPS[i + 1];
  if (deg <= a && deg >= b) return hexRGB(ca).lerp(hexRGB(cb), (a - deg) / (a - b)); } return hexRGB(deg > -33 ? STOPS[0][1] : STOPS[STOPS.length - 1][1]); };

// Extruded "C": same proportions as the 2D mark (R=1 mid radius), vertex-coloured by angle.
const useCGeometry = (p: number) => useMemo(() => {
  const span = 294 * Math.max(0.002, p) * Math.PI / 180, start = -33 * Math.PI / 180; const ro = 1 + 0.181, ri = 1 - 0.181;
  const s = new THREE.Shape(); const N = 160;
  for (let i = 0; i <= N; i++) { const a = start - span * i / N; const x = ro * Math.cos(a), y = -ro * Math.sin(a); i ? s.lineTo(x, y) : s.moveTo(x, y); }
  for (let i = N; i >= 0; i--) { const a = start - span * i / N; s.lineTo(ri * Math.cos(a), -ri * Math.sin(a)); }
  const g = new THREE.ExtrudeGeometry(s, {depth: 0.22, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.035, bevelSegments: 6, curveSegments: 4});
  g.translate(0, 0, -0.11);
  const pos = g.attributes.position; const cols = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i); let d = Math.atan2(-y, x) * 180 / Math.PI; if (d > 0) d -= 360; const c = colAt(Math.max(-327, Math.min(-33, d))); cols.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3)); g.computeVertexNormals(); return g;
}, [Math.round(p * 400)]);

const Env: React.FC = () => { const {gl, scene} = useThree();
  useMemo(() => { const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; }, [gl, scene]); return null; };

export const Mark3D: React.FC<{rx: number; ry: number; rz?: number; z: number; p?: number; dot?: number; x?: number; y?: number; s?: number}> = ({rx, ry, rz = 0, z, p = 1, dot = 1, x = 0, y = 0, s = 1}) => {
  const geo = useCGeometry(p);
  return <ThreeCanvas width={1920} height={1080} camera={{position: [0, 0, 6], fov: 30}} gl={{antialias: true}}>
    <Env />
    <ambientLight intensity={0.25} />
    <directionalLight position={[-3, 4, 5]} intensity={1.6} />
    <directionalLight position={[4, -2, -3]} intensity={1.2} color="#ff5a7a" />
    <group position={[x, y, z]} rotation={[rx, ry, rz]} scale={s}>
      <mesh geometry={geo}><meshPhysicalMaterial vertexColors roughness={0.28} metalness={0.05} clearcoat={1} clearcoatRoughness={0.12} envMapIntensity={0.9} /></mesh>
      {dot > 0 && <mesh position={[0.732, 0, 0]} scale={dot}><sphereGeometry args={[0.18, 64, 64]} /><meshPhysicalMaterial color="#f4f4f5" roughness={0.15} clearcoat={1} emissive="#ffffff" emissiveIntensity={0.15} /></mesh>}
    </group>
  </ThreeCanvas>;
};
