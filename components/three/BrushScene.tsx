"use client";

import { useFrame } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { createToothGeometry } from "@/lib/three/toothGeometry";
import { createEnamelMaterial } from "./materials";
import { StudioLights } from "./StudioLights";
import { LazyCanvas } from "./LazyCanvas";

const { clamp, smoothstep, lerp } = THREE.MathUtils;
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

// Choreography (scroll progress 0 → 1)
const SWEEP_START = 0.26;
const SWEEP_END = 0.7;
const TOOTH_SCALE = 1.5;
const X_FROM = -1.0;
const X_TO = 1.0;
const FACE_Z = 0.55 * TOOTH_SCALE; // front surface of the crown

function sweepX(p: number) {
  return lerp(X_FROM, X_TO, seg(p, SWEEP_START, SWEEP_END));
}

function Toothbrush({ progress }: { progress: MotionValue<number> }) {
  const g = useRef<THREE.Group>(null);
  const bristles = useRef<THREE.InstancedMesh>(null);

  const handleMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: "#00AEEF", roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 }),
    []
  );
  const whiteMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.35, clearcoat: 0.6 }), []);
  const gripMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#000000", roughness: 0.7 }), []);
  const bristleGeo = useMemo(() => new THREE.CylinderGeometry(0.022, 0.026, 0.34, 8), []);
  const bristleMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.5 }), []);

  // 4 × 9 tufts; outer rows tinted blue
  const tufts = useMemo(() => {
    const arr: { x: number; y: number; blue: boolean }[] = [];
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 9; c++) arr.push({ x: -0.36 + c * 0.09, y: -0.135 + r * 0.09, blue: r === 0 || r === 3 });
    return arr;
  }, []);

  const ready = useRef(false);
  useFrame(() => {
    if (bristles.current && !ready.current) {
      const m = new THREE.Matrix4();
      const blue = new THREE.Color("#00AEEF");
      const white = new THREE.Color("#ffffff");
      tufts.forEach((t, i) => {
        m.makeRotationX(Math.PI / 2);
        m.setPosition(t.x, t.y, -0.2);
        bristles.current!.setMatrixAt(i, m);
        bristles.current!.setColorAt(i, t.blue ? blue : white);
      });
      bristles.current.instanceMatrix.needsUpdate = true;
      if (bristles.current.instanceColor) bristles.current.instanceColor.needsUpdate = true;
      ready.current = true;
    }

    if (!g.current) return;
    const p = progress.get();
    const enter = ease(seg(p, 0.12, SWEEP_START));
    const exit = ease(seg(p, SWEEP_END + 0.02, 0.86));
    const x = sweepX(p);
    const scrub = Math.sin(p * 140) * 0.16 * (p > SWEEP_START && p < SWEEP_END ? 1 : 0);
    // enter from the right, sweep, then lift away up-right
    g.current.position.set(
      lerp(4.2, x, enter) + exit * 3.5,
      0.48 * TOOTH_SCALE - 0.05 + scrub + exit * 2.2,
      FACE_Z + 0.34
    );
    g.current.rotation.set(0.12, -0.18 + scrub * 0.3, -0.18 + exit * 0.5);
    g.current.visible = enter > 0.001 && exit < 0.999;
  });

  return (
    <group ref={g}>
      {/* head */}
      <RoundedBox args={[0.92, 0.38, 0.12]} radius={0.06} smoothness={4} material={whiteMat} />
      <instancedMesh ref={bristles} args={[bristleGeo, bristleMat, tufts.length]} />
      {/* neck + handle extend to the right */}
      <mesh material={handleMat} position={[0.95, 0.02, 0.06]} rotation={[0, 0, Math.PI / 2 - 0.04]}>
        <capsuleGeometry args={[0.07, 1.1, 8, 24]} />
      </mesh>
      <mesh material={handleMat} position={[2.25, 0.08, 0.1]} rotation={[0, 0, Math.PI / 2 - 0.04]}>
        <capsuleGeometry args={[0.14, 1.6, 8, 24]} />
      </mesh>
      <mesh material={gripMat} position={[2.05, 0.07, 0.24]} rotation={[0, 0, Math.PI / 2 - 0.04]} scale={[1, 1, 0.4]}>
        <capsuleGeometry args={[0.09, 0.7, 6, 16]} />
      </mesh>
    </group>
  );
}

function Foam({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = 140;
  const geo = useMemo(() => new THREE.SphereGeometry(1, 14, 10), []);
  const mat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.15, transmission: 0, transparent: true, opacity: 0.85, clearcoat: 1, sheen: 1, sheenColor: new THREE.Color("#bfeaff") }),
    []
  );
  const bubbles = useMemo(() => {
    let s = 7;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    return Array.from({ length: count }, () => {
      const t = SWEEP_START + rnd() * (SWEEP_END - SWEEP_START);
      return {
        t,
        x: sweepX(t) + (rnd() - 0.5) * 0.5,
        y: 0.48 * TOOTH_SCALE - 0.05 + (rnd() - 0.5) * 0.55,
        z: FACE_Z + 0.02 + rnd() * 0.12,
        r: 0.012 + Math.pow(rnd(), 2.2) * 0.05,
        w: rnd() * Math.PI * 2,
      };
    });
  }, []);
  const m = useMemo(() => new THREE.Matrix4(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const v = useMemo(() => new THREE.Vector3(), []);
  const sc = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    if (!ref.current) return;
    const p = progress.get();
    const fadeOut = 1 - smoothstep(p, 0.74, 0.86);
    const time = state.clock.elapsedTime;
    bubbles.forEach((b, i) => {
      const grow = smoothstep(p, b.t, b.t + 0.05);
      const s = b.r * grow * fadeOut;
      v.set(b.x + Math.sin(time * 1.5 + b.w) * 0.01, b.y + Math.cos(time + b.w) * 0.012, b.z);
      sc.setScalar(Math.max(s, 0.0001));
      m.compose(v, q, sc);
      ref.current!.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={ref} args={[geo, mat, count]} />;
}

function CleaningTooth({ progress, reduce }: { progress: MotionValue<number>; reduce: boolean }) {
  const geo = useMemo(() => createToothGeometry(), []);
  const { material, uniforms } = useMemo(() => createEnamelMaterial({ stain: true }), []);
  const g = useRef<THREE.Group>(null);

  useFrame((state, dt) => {
    if (!g.current) return;
    const p = reduce ? 1 : progress.get();
    const appear = ease(seg(p, 0, 0.12));
    g.current.scale.setScalar(lerp(0.75, 1, appear));
    // stain wipes away exactly where the brush head has passed
    uniforms.uClean.value = p >= SWEEP_END ? 3 : p < SWEEP_START ? -3 : sweepX(p) / TOOTH_SCALE;
    // final polish: glossier enamel and a celebratory turn
    const polish = smoothstep(p, 0.82, 0.95);
    material.roughness = lerp(0.3, 0.12, polish);
    material.envMapIntensity = lerp(0.95, 1.5, polish);
    const target = -0.28 + polish * Math.PI * 2 * 0.25;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, target, 4, dt);
    g.current.position.y = -0.5 + Math.sin(state.clock.elapsedTime * 1.1) * 0.03;
  });

  return (
    <group ref={g} rotation={[0.08, -0.28, 0]}>
      <mesh geometry={geo} material={material} scale={TOOTH_SCALE} />
    </group>
  );
}

export function BrushSceneContent({ progress, reduce }: { progress: MotionValue<number>; reduce: boolean }) {
  return (
    <>
      <StudioLights />
      <group position={[0, 0, 0]}>
        <CleaningTooth progress={progress} reduce={reduce} />
        <group position={[0, -0.5, 0]} rotation={[0.08, -0.28, 0]}>
          {!reduce && <Foam progress={progress} />}
          {!reduce && <Toothbrush progress={progress} />}
        </group>
      </group>
      <ContactShadows position={[0, -2.4, 0]} opacity={0.28} scale={6} blur={2.6} far={3} color="#003a52" />
    </>
  );
}

export default function BrushScene({ progress, reduce, className = "" }: { progress: MotionValue<number>; reduce: boolean; className?: string }) {
  return (
    <LazyCanvas className={className} camera={{ position: [0, 0.2, 7], fov: 36 }}>
      <BrushSceneContent progress={progress} reduce={reduce} />
    </LazyCanvas>
  );
}
