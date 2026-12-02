/**
 * Procedural, anatomically-inspired molar.
 *
 * The tooth is described as a signed distance field (crown with four cusps,
 * occlusal fissures, cervical neck and two tapered roots, blended with smooth
 * unions) and meshed at runtime with a "surface nets" polygoniser. Normals come
 * from the SDF gradient, so the surface stays perfectly smooth without any
 * downloaded model file.
 */
import * as THREE from "three";

type V3 = [number, number, number];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function smin(a: number, b: number, k: number) {
  const h = clamp(0.5 + (0.5 * (b - a)) / k, 0, 1);
  return b * (1 - h) + a * h - k * h * (1 - h);
}
function smax(a: number, b: number, k: number) {
  return -smin(-a, -b, k);
}

function sdRoundBox(x: number, y: number, z: number, bx: number, by: number, bz: number, r: number) {
  const qx = Math.abs(x) - bx + r;
  const qy = Math.abs(y) - by + r;
  const qz = Math.abs(z) - bz + r;
  const mx = Math.max(qx, 0), my = Math.max(qy, 0), mz = Math.max(qz, 0);
  return Math.sqrt(mx * mx + my * my + mz * mz) + Math.min(Math.max(qx, Math.max(qy, qz)), 0) - r;
}

function sdSphere(x: number, y: number, z: number, c: V3, r: number) {
  const dx = x - c[0], dy = y - c[1], dz = z - c[2];
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r;
}

function sdCapsule(x: number, y: number, z: number, a: V3, b: V3, r: number) {
  const pax = x - a[0], pay = y - a[1], paz = z - a[2];
  const bax = b[0] - a[0], bay = b[1] - a[1], baz = b[2] - a[2];
  const h = clamp((pax * bax + pay * bay + paz * baz) / (bax * bax + bay * bay + baz * baz), 0, 1);
  const dx = pax - bax * h, dy = pay - bay * h, dz = paz - baz * h;
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r;
}

/** Tapered capsule (Inigo Quilez's round cone). */
function sdRoundCone(x: number, y: number, z: number, a: V3, b: V3, r1: number, r2: number) {
  const bax = b[0] - a[0], bay = b[1] - a[1], baz = b[2] - a[2];
  const l2 = bax * bax + bay * bay + baz * baz;
  const rr = r1 - r2;
  const a2 = l2 - rr * rr;
  const il2 = 1 / l2;
  const pax = x - a[0], pay = y - a[1], paz = z - a[2];
  const yv = pax * bax + pay * bay + paz * baz;
  const zv = yv - l2;
  const xx = pax * l2 - bax * yv, xy = pay * l2 - bay * yv, xz = paz * l2 - baz * yv;
  const x2 = xx * xx + xy * xy + xz * xz;
  const y2 = yv * yv * l2;
  const z2 = zv * zv * l2;
  const k = Math.sign(rr) * rr * rr * x2;
  if (Math.sign(zv) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - r2;
  if (Math.sign(yv) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - r1;
  return (Math.sqrt(x2 * a2 * il2) + yv * rr) * il2 - r1;
}

/** Signed distance to the molar. Units: crown width ≈ 1.2, total height ≈ 2.2 */
export function toothSDF(x: number, y: number, z: number) {
  // Crown body — slightly wider bucco-lingually at the contact bulge
  const bulge = 1 + 0.06 * Math.exp(-((y - 0.5) * (y - 0.5)) / 0.05);
  let d = sdRoundBox(x / bulge, y - 0.55, (z * 1.06) / bulge, 0.6, 0.31, 0.52, 0.27);

  // Four cusps
  const cy = 0.83;
  d = smin(d, sdSphere(x, y, z, [0.25, cy, 0.21], 0.23), 0.14);
  d = smin(d, sdSphere(x, y, z, [-0.24, cy - 0.02, 0.22], 0.22), 0.14);
  d = smin(d, sdSphere(x, y, z, [0.24, cy - 0.01, -0.21], 0.22), 0.14);
  d = smin(d, sdSphere(x, y, z, [-0.23, cy - 0.03, -0.2], 0.21), 0.14);

  // Occlusal fissures (central groove + cross groove)
  d = smax(d, -sdCapsule(x, y, z, [-0.38, 1.06, 0.0], [0.38, 1.06, 0.0], 0.075), 0.07);
  d = smax(d, -sdCapsule(x, y, z, [0.0, 1.06, -0.36], [0.0, 1.06, 0.36], 0.06), 0.07);
  d = smax(d, -sdSphere(x, y, z, [0, 1.02, 0], 0.1), 0.06);

  // Cervical neck (cemento-enamel junction)
  const neck = sdRoundBox(x, y - 0.16, z, 0.43, 0.2, 0.39, 0.16);
  d = smin(d, neck, 0.24);

  // Two roots, gently flaring with a soft distal curve
  const curve = 0.05 * Math.max(0, -y) * Math.max(0, -y);
  const zr = z * 0.92;
  const r1 = sdRoundCone(x + curve, y, zr, [0.21, 0.1, 0], [0.38, -1.05, 0.02], 0.22, 0.05);
  const r2 = sdRoundCone(x + curve, y, zr, [-0.21, 0.1, 0], [-0.33, -0.98, -0.02], 0.22, 0.05);
  const roots = smin(r1, r2, 0.1);
  d = smin(d, roots, 0.18);

  return d;
}

/** 0–1 "stain" amount: concentrated in the fissures and near the gum line. */
function stainAt(x: number, y: number, z: number) {
  const n =
    0.5 +
    0.25 * Math.sin(x * 9.1 + z * 4.3) * Math.sin(y * 7.7 - z * 3.1) +
    0.25 * Math.sin(x * 17.3 - y * 13.7 + z * 11.1);
  const gum = Math.exp(-((y - 0.2) * (y - 0.2)) / 0.02);
  const fissure = Math.exp(-((y - 1.0) * (y - 1.0)) / 0.01) * (Math.abs(x) < 0.15 || Math.abs(z) < 0.12 ? 1 : 0.35);
  const face = y > 0.15 ? 0.25 + 0.55 * n : 0;
  return clamp(face + 0.8 * gum * n + fissure, 0, 1);
}

let cache: THREE.BufferGeometry | null = null;

export function createToothGeometry(cell = 0.034): THREE.BufferGeometry {
  if (cache && cell === 0.034) return cache;

  const min: V3 = [-0.78, -1.15, -0.62];
  const max: V3 = [0.78, 1.2, 0.62];
  const nx = Math.ceil((max[0] - min[0]) / cell) + 1;
  const ny = Math.ceil((max[1] - min[1]) / cell) + 1;
  const nz = Math.ceil((max[2] - min[2]) / cell) + 1;

  const field = new Float32Array(nx * ny * nz);
  const idx = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++)
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++)
        field[idx(i, j, k)] = toothSDF(min[0] + i * cell, min[1] + j * cell, min[2] + k * cell);

  // Surface nets: one vertex per cell with a sign change
  const cellVert = new Int32Array((nx - 1) * (ny - 1) * (nz - 1)).fill(-1);
  const cidx = (i: number, j: number, k: number) => i + (nx - 1) * (j + (ny - 1) * k);
  const positions: number[] = [];
  const corners: V3[] = [
    [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1],
  ];
  const edges = [
    [0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  const vals = new Float32Array(8);

  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        let mask = 0;
        for (let c = 0; c < 8; c++) {
          const v = field[idx(i + corners[c][0], j + corners[c][1], k + corners[c][2])];
          vals[c] = v;
          if (v < 0) mask |= 1 << c;
        }
        if (mask === 0 || mask === 255) continue;
        let sx = 0, sy = 0, sz = 0, cnt = 0;
        for (const [a, b] of edges) {
          const va = vals[a], vb = vals[b];
          if (va < 0 === vb < 0) continue;
          const t = va / (va - vb);
          sx += corners[a][0] + (corners[b][0] - corners[a][0]) * t;
          sy += corners[a][1] + (corners[b][1] - corners[a][1]) * t;
          sz += corners[a][2] + (corners[b][2] - corners[a][2]) * t;
          cnt++;
        }
        cellVert[cidx(i, j, k)] = positions.length / 3;
        positions.push(min[0] + (i + sx / cnt) * cell, min[1] + (j + sy / cnt) * cell, min[2] + (k + sz / cnt) * cell);
      }

  const indices: number[] = [];
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) indices.push(a, c, b, a, d, c);
    else indices.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const inside = field[idx(i, j, k)] < 0;
        // x-edge
        if (i < nx - 1 && inside !== field[idx(i + 1, j, k)] < 0)
          quad(cellVert[cidx(i, j - 1, k - 1)], cellVert[cidx(i, j, k - 1)], cellVert[cidx(i, j, k)], cellVert[cidx(i, j - 1, k)], !inside);
        // y-edge
        if (j < ny - 1 && inside !== field[idx(i, j + 1, k)] < 0)
          quad(cellVert[cidx(i - 1, j, k - 1)], cellVert[cidx(i - 1, j, k)], cellVert[cidx(i, j, k)], cellVert[cidx(i, j, k - 1)], !inside);
        // z-edge
        if (k < nz - 1 && inside !== field[idx(i, j, k + 1)] < 0)
          quad(cellVert[cidx(i - 1, j - 1, k)], cellVert[cidx(i, j - 1, k)], cellVert[cidx(i, j, k)], cellVert[cidx(i - 1, j, k)], !inside);
      }

  // Gradient normals, stain attribute and enamel/root tint
  const count = positions.length / 3;
  const normals = new Float32Array(count * 3);
  const stain = new Float32Array(count);
  const colors = new Float32Array(count * 3);
  const e = 0.002;
  const enamel = new THREE.Color("#fbfdff");
  const root = new THREE.Color("#efe6d6");
  const tmp = new THREE.Color();
  for (let v = 0; v < count; v++) {
    const x = positions[v * 3], y = positions[v * 3 + 1], z = positions[v * 3 + 2];
    let gx = toothSDF(x + e, y, z) - toothSDF(x - e, y, z);
    let gy = toothSDF(x, y + e, z) - toothSDF(x, y - e, z);
    let gz = toothSDF(x, y, z + e) - toothSDF(x, y, z - e);
    const l = Math.hypot(gx, gy, gz) || 1;
    gx /= l; gy /= l; gz /= l;
    normals.set([gx, gy, gz], v * 3);
    stain[v] = stainAt(x, y, z);
    const t = clamp((0.12 - y) / 0.25, 0, 1);
    tmp.copy(enamel).lerp(root, t);
    colors.set([tmp.r, tmp.g, tmp.b], v * 3);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aStain", new THREE.BufferAttribute(stain, 1));
  geo.setIndex(count > 65535 ? new THREE.Uint32BufferAttribute(indices, 1) : new THREE.Uint16BufferAttribute(indices, 1));
  // Centre vertically so the tooth rotates around its visual centre
  geo.translate(0, -0.05, 0);
  geo.computeBoundingSphere();
  if (cell === 0.034) cache = geo;
  return geo;
}
