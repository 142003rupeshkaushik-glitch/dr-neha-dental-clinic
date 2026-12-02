import * as THREE from "three";

export type StainUniforms = { uClean: { value: number }; uStain: { value: number } };

/**
 * Realistic enamel: clearcoated physical material with a faint cool sheen.
 * When `stain` is true, the shader mixes in a procedural stain mask
 * (per-vertex `aStain`) everywhere the brush has not yet passed (x > uClean).
 */
export function createEnamelMaterial(opts: { stain?: boolean } = {}) {
  const mat = new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    vertexColors: true,
    roughness: 0.24,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.07,
    sheen: 0.6,
    sheenRoughness: 0.5,
    sheenColor: new THREE.Color("#d8f3ff"),
    ior: 1.63,
    specularIntensity: 0.9,
    envMapIntensity: 1.1,
  });

  const uniforms: StainUniforms = { uClean: { value: -2 }, uStain: { value: opts.stain ? 1 : 0 } };

  if (opts.stain) {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uClean = uniforms.uClean;
      shader.uniforms.uStain = uniforms.uStain;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nattribute float aStain;\nvarying float vStain;\nvarying vec3 vObjPos;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvStain = aStain;\nvObjPos = position;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform float uClean;\nuniform float uStain;\nvarying float vStain;\nvarying vec3 vObjPos;")
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
          float dirty = smoothstep(uClean - 0.14, uClean + 0.14, vObjPos.x);
          float sAmt = clamp(vStain * uStain * dirty, 0.0, 1.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.58, 0.30), sAmt * 0.92);`
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `#include <roughnessmap_fragment>
          roughnessFactor = mix(roughnessFactor, 0.62, sAmt);`
        );
    };
    mat.customProgramCacheKey = () => "enamel-stain";
  }

  return { material: mat, uniforms };
}
