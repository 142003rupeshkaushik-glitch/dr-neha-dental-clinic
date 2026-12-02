"use client";

import { useFrame } from "@react-three/fiber";
import { ContactShadows, Float, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { createToothGeometry } from "@/lib/three/toothGeometry";
import { createEnamelMaterial } from "./materials";
import { StudioLights } from "./StudioLights";
import { LazyCanvas } from "./LazyCanvas";
import { bindPointer, pointer } from "@/lib/pointer";

const damp = THREE.MathUtils.damp;

function HeroTooth({ reduce }: { reduce: boolean }) {
  const geo = useMemo(() => createToothGeometry(), []);
  const { material } = useMemo(() => createEnamelMaterial(), []);
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const intro = useRef(0);

  useFrame((state, dt) => {
    if (!group.current || !spin.current) return;
    intro.current = Math.min(1, intro.current + dt * 0.7);
    const e = 1 - Math.pow(1 - intro.current, 3);
    group.current.scale.setScalar(THREE.MathUtils.lerp(0.6, 1, e));
    group.current.position.y = THREE.MathUtils.lerp(-0.8, 0.12, e);
    if (!reduce) spin.current.rotation.y += dt * 0.28;
    group.current.rotation.x = damp(group.current.rotation.x, -pointer.y * 0.28 + 0.12, 3, dt);
    group.current.rotation.z = damp(group.current.rotation.z, -pointer.x * 0.12, 3, dt);
    group.current.position.x = damp(group.current.position.x, pointer.x * 0.18, 2.5, dt);
  });

  return (
    <group ref={group}>
      <group ref={spin} rotation={[0.1, -0.6, 0]}>
        <mesh geometry={geo} material={material} scale={1.45} />
      </group>
    </group>
  );
}

function OrbitingTeeth({ reduce }: { reduce: boolean }) {
  const geo = useMemo(() => createToothGeometry(), []);
  const { material } = useMemo(() => createEnamelMaterial(), []);
  const ref = useRef<THREE.Group>(null);
  const teeth = useMemo(
    () => [
      { p: [-2.15, 1.15, -0.6], s: 0.34, r: [0.4, 0.8, -0.3] },
      { p: [2.2, 1.45, -1.2], s: 0.26, r: [-0.3, -0.5, 0.5] },
      { p: [2.0, -1.35, 0.2], s: 0.3, r: [0.6, 1.4, 0.2] },
      { p: [-1.9, -1.55, -1.0], s: 0.22, r: [-0.8, 0.2, 0.9] },
    ] as const,
    []
  );
  useFrame((_, dt) => {
    if (!ref.current || reduce) return;
    ref.current.rotation.y += dt * 0.05;
    ref.current.children.forEach((c, i) => {
      c.rotation.y += dt * (0.3 + i * 0.08);
      c.rotation.x += dt * 0.12;
    });
  });
  return (
    <group ref={ref}>
      {teeth.map((t, i) => (
        <Float key={i} speed={reduce ? 0 : 1.4 + i * 0.3} floatIntensity={0.6} rotationIntensity={0.4}>
          <mesh geometry={geo} material={material} position={t.p as unknown as THREE.Vector3Tuple} rotation={t.r as unknown as THREE.Vector3Tuple} scale={t.s} />
        </Float>
      ))}
    </group>
  );
}

function DentalRing({ reduce }: { reduce: boolean }) {
  const ring = useRef<THREE.Group>(null);
  const bead = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    if (!ring.current) return;
    if (!reduce) ring.current.rotation.z += dt * 0.15;
    const t = state.clock.elapsedTime * (reduce ? 0 : 0.5);
    if (bead.current) bead.current.position.set(Math.cos(t) * 2.35, Math.sin(t) * 2.35, 0);
  });
  return (
    <group rotation={[Math.PI / 2.35, 0.25, 0]} position={[0, 0.1, 0]}>
      <group ref={ring}>
        <mesh>
          <torusGeometry args={[2.35, 0.012, 16, 200]} />
          <meshBasicMaterial color="#00AEEF" transparent opacity={0.85} />
        </mesh>
        <mesh rotation={[0, 0, 1]}>
          <torusGeometry args={[2.62, 0.005, 8, 200, Math.PI * 1.2]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.25} />
        </mesh>
        <mesh ref={bead}>
          <sphereGeometry args={[0.07, 24, 24]} />
          <meshBasicMaterial color="#FFF000" />
        </mesh>
      </group>
    </group>
  );
}

export function HeroSceneContent({ reduce }: { reduce: boolean }) {
  useEffect(() => bindPointer(), []);
  return (
    <>
      <StudioLights />
      <HeroTooth reduce={reduce} />
      <OrbitingTeeth reduce={reduce} />
      <DentalRing reduce={reduce} />
      <Sparkles count={70} scale={[6, 5, 3]} size={2.4} speed={reduce ? 0 : 0.35} color="#00AEEF" opacity={0.75} />
      <Sparkles count={14} scale={[5, 4, 2]} size={3.5} speed={reduce ? 0 : 0.25} color="#FFF000" opacity={0.9} />
      <ContactShadows position={[0, -2.05, 0]} opacity={0.32} scale={7} blur={2.8} far={3} color="#003a52" />
    </>
  );
}

export default function HeroScene({ reduce = false, className = "" }: { reduce?: boolean; className?: string }) {
  return (
    <LazyCanvas className={className} camera={{ position: [0, 0, 8.4], fov: 38 }} rootMargin="0px">
      <HeroSceneContent reduce={reduce} />
    </LazyCanvas>
  );
}
