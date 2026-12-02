"use client";

import { Environment, Lightformer } from "@react-three/drei";

/** Offline studio lighting: no HDR download, just light panels rendered once into an env map. */
export function StudioLights({ intensity = 1 }: { intensity?: number }) {
  return (
    <>
      <ambientLight intensity={0.6 * intensity} />
      <directionalLight position={[3, 5, 4]} intensity={1.6 * intensity} color="#ffffff" />
      <directionalLight position={[-4, -1, -3]} intensity={0.8 * intensity} color="#00AEEF" />
      <pointLight position={[0, -3, 2]} intensity={0.6 * intensity} color="#ffffff" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -2]} scale={[10, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2.2} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} color="#00AEEF" />
        <Lightformer form="rect" intensity={2.6} position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[4, 6, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={1.2} position={[2, -3, 3]} scale={1.5} color="#FFF000" />
        <Lightformer form="rect" intensity={1.4} position={[0, 0, 6]} scale={[6, 2, 1]} color="#ffffff" />
      </Environment>
    </>
  );
}
