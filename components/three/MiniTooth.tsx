"use client";

import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { createToothGeometry } from "@/lib/three/toothGeometry";
import { createEnamelMaterial } from "./materials";
import { StudioLights } from "./StudioLights";
import { LazyCanvas } from "./LazyCanvas";
import { bindPointer, pointer } from "@/lib/pointer";

function Tooth({ spin = 0.5, follow = 0.35, sparkle = true, scale = 1.25 }: { spin?: number; follow?: number; sparkle?: boolean; scale?: number }) {
  const geo = useMemo(() => createToothGeometry(), []);
  const { material } = useMemo(() => createEnamelMaterial(), []);
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  useEffect(() => bindPointer(), []);
  useFrame((state, dt) => {
    if (!outer.current || !inner.current) return;
    inner.current.rotation.y += dt * spin;
    const t = state.clock.elapsedTime;
    outer.current.position.y = Math.sin(t * 1.2) * 0.08;
    outer.current.rotation.x = THREE.MathUtils.damp(outer.current.rotation.x, -pointer.y * follow + 0.15, 3, dt);
    outer.current.rotation.z = THREE.MathUtils.damp(outer.current.rotation.z, -pointer.x * follow * 0.6, 3, dt);
  });
  return (
    <>
      <group ref={outer}>
        <group ref={inner}>
          <mesh geometry={geo} material={material} scale={scale} />
        </group>
      </group>
      {sparkle && <Sparkles count={18} scale={[3.2, 3.2, 2]} size={3} speed={0.4} color="#FFF000" opacity={0.9} />}
    </>
  );
}

export default function MiniTooth({
  className = "", spin, follow, sparkle, scale, cameraZ = 5.6,
}: { className?: string; spin?: number; follow?: number; sparkle?: boolean; scale?: number; cameraZ?: number }) {
  return (
    <LazyCanvas className={className} camera={{ position: [0, 0, cameraZ], fov: 36 }} dpr={[1, 1.5]}>
      <StudioLights />
      <Tooth spin={spin} follow={follow} sparkle={sparkle} scale={scale} />
    </LazyCanvas>
  );
}
