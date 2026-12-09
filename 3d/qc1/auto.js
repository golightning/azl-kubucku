// Porsche 911 (997) „UL QC 1“ aus Code. Karosserie = Loft aus Querschnitten (mass.js), Teile per Querschnitts-Segment
// ausgeschnitten: Türen, Fronthaube, Motordeckel (mit Flügel). Anbauteile (Leuchten, Gitter, Kennzeichen) sind 2D-Umrisse,
// abgenommen von Caners Fotos (reference/qc1/), und werden per Strahl auf die Lackfläche projiziert.
// Logos nur vereinfacht: Wappen auf der Haube; Schrift nur Kennzeichen und Scheibenbanner.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import * as M from './mass.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const S = 6, NP = 14, N = NP * S; // 14 Stützpunkte im Ring, je 6 Unterteilungen
const FRONT_END = M.Z_FRONT - 0.03, REAR_END = M.Z_REAR + 0.03; // Grundriss läuft rund zu, kleine Enden schließen

// ---------- Leinwand-Texturen ----------
function canvasTex(w, h, draw, repeat = false) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const meshTex = canvasTex(64, 64, (g) => { // Wabengitter
  g.fillStyle = '#020203'; g.fillRect(0, 0, 64, 64);
  g.strokeStyle = '#2a2c30'; g.lineWidth = 3;
  for (const [x, y] of [[16, 16], [48, 16], [0, 48], [32, 48], [64, 48], [16, 80], [48, -16]]) {
    g.beginPath(); for (let i = 0; i <= 6; i++) { const a = (i / 6) * Math.PI * 2 + Math.PI / 6; g.lineTo(x + 13 * Math.cos(a), y + 13 * Math.sin(a)); } g.stroke();
  }
}, true);
const slatTex = canvasTex(64, 64, (g) => { // Lamellen Motordeckel
  g.fillStyle = '#030304'; g.fillRect(0, 0, 64, 64);
  g.fillStyle = '#26282c'; for (let y = 0; y < 64; y += 16) g.fillRect(0, y, 64, 5);
}, true);

// 997.2-Scheinwerfer von vorn (linke Fahrzeugseite +x, innen = links in der Textur): Chromschale, großer Projektor oben innen, kleiner Ring unten
function headTex(glow) {
  return canvasTex(256, 256, (g, w) => {
    const ring = (x, y, r, lw) => { g.beginPath(); g.arc(x * w, y * w, r * w, 0, 7); g.lineWidth = lw; g.stroke(); };
    g.fillStyle = '#000'; g.fillRect(0, 0, w, w);
    if (glow) { g.fillStyle = '#fff'; for (const [x, y, r] of [[0.4, 0.36, 0.13], [0.62, 0.72, 0.07]]) { g.beginPath(); g.arc(x * w, y * w, r * w, 0, 7); g.fill(); } return; }
    const bowl = g.createRadialGradient(0.45 * w, 0.42 * w, 0.05 * w, 0.5 * w, 0.5 * w, 0.5 * w);
    bowl.addColorStop(0, '#f2f3f5'); bowl.addColorStop(0.7, '#a9adb3'); bowl.addColorStop(1, '#3a3c40');
    g.fillStyle = bowl; g.beginPath(); g.arc(w / 2, w / 2, 0.47 * w, 0, 7); g.fill();
    for (const [x, y, r] of [[0.4, 0.36, 0.2], [0.62, 0.72, 0.11]]) {
      const lens = g.createRadialGradient(x * w, (y - 0.04) * w, 0, x * w, y * w, r * w);
      lens.addColorStop(0, '#c9ccd1'); lens.addColorStop(1, '#5d6066');
      g.fillStyle = lens; g.beginPath(); g.arc(x * w, y * w, r * w, 0, 7); g.fill();
      g.strokeStyle = '#f4f5f7'; ring(x, y, r, 4);
    }
    g.strokeStyle = '#111'; ring(0.5, 0.5, 0.485, 8); // Dichtung zur Karosserie
  });
}

// Wappen vereinfacht: goldener Schild, Viertel mit Rot-Schwarz-Streifen und Gold, kleines Mittelschild (kein Detailnachbau)
const crestTex = () => canvasTex(128, 160, (g, w, h) => {
  const shape = () => { g.beginPath(); g.moveTo(4, 4); g.lineTo(w - 4, 4); g.lineTo(w - 3, h * 0.58); g.quadraticCurveTo(w - 8, h * 0.84, w / 2, h - 3); g.quadraticCurveTo(8, h * 0.84, 3, h * 0.58); g.closePath(); };
  g.fillStyle = '#c9a23a'; shape(); g.fill(); g.save(); shape(); g.clip();
  for (const [x0, y0] of [[0, 20], [w / 2, h / 2 + 8]]) for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#111' : '#b3121b'; g.fillRect(x0, y0 + i * 11, w / 2, 11); }
  g.strokeStyle = '#2a1d08'; g.lineWidth = 5; for (const [x0, y0] of [[w / 2, 20], [0, h / 2 + 8]]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(x0 + 8, y0 + 12 + i * 20); for (let k = 1; k <= 4; k++) g.lineTo(x0 + 8 + k * 12, y0 + 12 + i * 20 + (k % 2 ? -7 : 0)); g.stroke(); }
  g.restore();
  g.fillStyle = '#d8b44a'; g.fillRect(w * 0.33, h * 0.36, w * 0.34, h * 0.3); g.fillStyle = '#111'; g.beginPath(); g.ellipse(w / 2, h * 0.51, w * 0.09, h * 0.1, 0, 0, 7); g.fill();
  g.fillStyle = '#111'; g.fillRect(4, 4, w - 8, 16); g.strokeStyle = '#3a2a0a'; g.lineWidth = 6; shape(); g.stroke();
});

// ---------- Materialien ----------
const MAT = {
  paint: new THREE.MeshPhysicalMaterial({color: 0x040405, roughness: 0.5, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.9}),
  glass: new THREE.MeshPhysicalMaterial({color: 0x06080b, roughness: 0.1, metalness: 0, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.6}),
  inner: new THREE.MeshStandardMaterial({color: 0x111214, roughness: 0.9, side: THREE.BackSide}),
  leatherIn: new THREE.MeshStandardMaterial({color: 0x8a4f2a, roughness: 0.6, side: THREE.BackSide}),
  hidden: new THREE.MeshBasicMaterial({visible: false}),
  leather: new THREE.MeshStandardMaterial({color: 0x8a4f2a, roughness: 0.55}),
  black: new THREE.MeshStandardMaterial({color: 0x0b0b0c, roughness: 0.55}),
  matte: new THREE.MeshStandardMaterial({color: 0x050506, roughness: 0.9, side: THREE.DoubleSide}),
  mesh: new THREE.MeshStandardMaterial({map: meshTex, roughness: 0.7}),
  slats: new THREE.MeshStandardMaterial({map: slatTex, roughness: 0.6}),
  carpet: new THREE.MeshStandardMaterial({color: 0x17130f, roughness: 1}),
  rim: new THREE.MeshStandardMaterial({color: 0xd9dbde, metalness: 1, roughness: 0.18, side: THREE.DoubleSide}),
  rimDark: new THREE.MeshStandardMaterial({color: 0xc4c7cc, metalness: 0.7, roughness: 0.3}),
  tire: new THREE.MeshStandardMaterial({color: 0x101011, roughness: 0.85, side: THREE.DoubleSide}),
  disc: new THREE.MeshStandardMaterial({color: 0x55575b, metalness: 0.9, roughness: 0.45}),
  caliper: new THREE.MeshStandardMaterial({color: 0xc4121a, roughness: 0.4}),
  alu: new THREE.MeshStandardMaterial({color: 0xb9bcc0, metalness: 0.9, roughness: 0.35, side: THREE.DoubleSide}),
  chrome: new THREE.MeshStandardMaterial({color: 0xe8e8e8, metalness: 1, roughness: 0.1, side: THREE.DoubleSide}),
  drl: new THREE.MeshStandardMaterial({color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0}),
  head: new THREE.MeshPhysicalMaterial({map: headTex(false), emissiveMap: headTex(true), emissive: 0xfff2dd, emissiveIntensity: 0, metalness: 0.5, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.03}),
  tail: new THREE.MeshPhysicalMaterial({color: 0x7a0610, roughness: 0.12, clearcoat: 1, emissive: 0xff1010, emissiveIntensity: 0}),
  tailClear: new THREE.MeshPhysicalMaterial({color: 0xd8d8dc, metalness: 0.6, roughness: 0.15, clearcoat: 1}),
  engine: new THREE.MeshStandardMaterial({color: 0x2a2c30, metalness: 0.6, roughness: 0.5}),
};

// ---------- Querschnitt ----------
function controlPoints(z) {
  const hw = M.halfW(z), b = M.archBottom(z), top = M.topY(z), c = clamp01(M.cabin(z));
  const belt = Math.max(M.beltY(z), b + 0.05), rh = Math.min(M.roofHalf(z), hw * 0.8), fenTop = Math.max(M.fenderY(z), belt + 0.03);
  const mix = (d, k) => [lerp(d[0], k[0], c), lerp(d[1], k[1], c)];
  const r = [
    [0, b], [0.8 * hw, b], [0.985 * hw, b + 0.035], [hw, Math.max(b + 0.045, lerp(b, belt, 0.7))], [0.965 * hw, belt],
    mix([0.74 * hw, fenTop], [lerp(0.94 * hw, rh, 0.8), lerp(belt, top - 0.035, 0.8)]), // Kotflügelkamm
    mix([0.56 * hw, lerp(top, fenTop, 0.2)], [rh, top - 0.035]), // Haubenkante
    [0, top],
  ];
  return [...r, ...r.slice(1, 7).reverse().map(([x, y]) => [-x, y])]; // gegen den Uhrzeigersinn von vorn gesehen
}
function ring(z) {
  const curve = new THREE.CatmullRomCurve3(controlPoints(z).map(([x, y]) => V(x, y, z)), true, 'centripetal');
  return Array.from({length: N}, (_, k) => curve.getPoint(k / N));
}

const BPILLAR = [M.DOOR.z0 - 0.05, M.DOOR.z0 + 0.02];
function classify(zm, rseg, side, inner, xm) {
  const inn = (r) => zm > r[0] && zm < r[1];
  let part = 'body';
  if (rseg >= 2 && rseg <= 4 && inn([M.DOOR.z0, M.DOOR.z1])) part = side > 0 ? 'doorL' : 'doorR';
  else if (rseg === 6 && inn([M.FRONT_LID.z0, M.FRONT_LID.z1 + 0.12 - 1.2 * xm * xm])) part = 'front'; // Vorderkante im Bogen (front-3q-high.png)
  else if (rseg === 6 && inn([M.ENGINE_LID.z0, M.ENGINE_LID.z1])) part = 'engine';
  const glass = (rseg === 4 && inn(M.GLASS.side) && !inn(BPILLAR)) || (rseg === 6 && (inn(M.GLASS.windshield) || (inn(M.GLASS.rear) && inner)));
  return {part, glass};
}

// Ende: Kante mit Radius rho runden, dann leicht gewölbte Stirnfläche bis zur Mitte
function cap(r0, dir, rho, bulge) {
  const cy = r0.ring.reduce((s, p) => s + p.y, 0) / N, out = [];
  const shrink = (d, z) => r0.ring.map((p) => { const dy = p.y - cy, L = Math.hypot(p.x, dy) || 1, s = Math.max(0, 1 - d / L); return V(p.x * s, cy + dy * s, z); });
  for (let j = 1; j <= 4; j++) { const phi = (j / 4) * Math.PI / 2, z = r0.z + dir * rho * Math.sin(phi); out.push({z, ring: shrink(rho * (1 - Math.cos(phi)), z)}); }
  const edge = out[out.length - 1];
  for (const s of [0.66, 0.33, 0]) { const z = edge.z + dir * bulge * (1 - s * s); out.push({z, ring: edge.ring.map((p) => V(p.x * s, cy + (p.y - cy) * s, z)), dome: {s, dir, bulge, cy, edge: edge.ring}}); }
  return out;
}

function buildShell() {
  const marks = [M.DOOR.z0, M.DOOR.z1, M.FRONT_LID.z0, M.FRONT_LID.z1, M.ENGINE_LID.z0, M.ENGINE_LID.z1, ...M.GLASS.side, ...M.GLASS.windshield, ...M.GLASS.rear, ...BPILLAR];
  let zs = [];
  for (let z = REAR_END; z < FRONT_END - 1e-6; z += 0.03) zs.push(z);
  zs.push(FRONT_END, ...marks.filter((z) => z > REAR_END && z < FRONT_END));
  zs.sort((a, b) => a - b);
  zs = zs.filter((z, i) => i === 0 || z - zs[i - 1] > 0.004);
  const rows = zs.map((z) => ({ring: ring(z), z}));
  const all = [...cap(rows[0], -1, 0.04, 0.03).reverse(), ...rows, ...cap(rows[rows.length - 1], 1, 0.06, 0.035)];
  const pos = new Float32Array(all.length * N * 3);
  all.forEach((r, i) => r.ring.forEach((p, k) => pos.set([p.x, p.y, p.z], (i * N + k) * 3)));
  const grid = new THREE.BufferGeometry();
  grid.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const idx = {};
  const push = (part, glass, ...v) => ((idx[part] ??= [[], []])[glass ? 1 : 0].push(...v));
  for (let i = 0; i < all.length - 1; i++) {
    const zm = (all[i].z + all[i + 1].z) / 2;
    for (let k = 0; k < N; k++) {
      const seg = Math.floor(k / S), side = seg < 7 ? 1 : -1, rseg = seg < 7 ? seg : 13 - seg;
      const a = i * N + k, b = i * N + ((k + 1) % N), c = (i + 1) * N + k, d = (i + 1) * N + ((k + 1) % N);
      const sub = k % S, {part, glass} = classify(zm, rseg, side, side > 0 ? sub >= 2 : sub <= 3, Math.abs(all[i].ring[k].x)); // Heckscheibe schmaler als das Dach
      push(part, glass, a, b, c, b, d, c);
    }
  }
  grid.setIndex(Object.values(idx).flatMap(([p, g]) => [...p, ...g]));
  grid.computeVertexNormals();
  // Stirnflächen: Normalen der Kuppel analytisch, sonst Sternfalten am Mittelpunkt
  const nrm = grid.attributes.normal;
  all.forEach((r, i) => {
    if (!r.dome) return;
    const {s, dir, bulge, cy, edge} = r.dome;
    edge.forEach((e, k) => { const rx = e.x, ry = e.y - cy, g = (2 * bulge * s) / (rx * rx + ry * ry || 1), n = V(rx * g, ry * g, dir).normalize(); nrm.setXYZ(i * N + k, n.x, n.y, n.z); });
  });
  const geos = {};
  for (const [part, [paint, glass]] of Object.entries(idx)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', grid.attributes.position);
    g.setAttribute('normal', grid.attributes.normal);
    g.setIndex([...paint, ...glass]);
    g.addGroup(0, paint.length, 0);
    g.addGroup(paint.length, glass.length, 1);
    geos[part] = g;
  }
  return {geos, grid};
}

// ---------- Projektion auf die Lackfläche ----------
const PROBE_MAT = new THREE.MeshBasicMaterial({side: THREE.DoubleSide});
function probe(grid, keepZ) { // Teilfläche für schnelle Strahltests
  const ix = grid.index.array, p = grid.attributes.position, keep = [];
  for (let i = 0; i < ix.length; i += 3) if (keepZ((p.getZ(ix[i]) + p.getZ(ix[i + 1]) + p.getZ(ix[i + 2])) / 3)) keep.push(ix[i], ix[i + 1], ix[i + 2]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', p); g.setAttribute('normal', grid.attributes.normal); g.setIndex(keep);
  return new THREE.Mesh(g, PROBE_MAT);
}
const VIEW = {
  front: {o: (u, v) => V(u, v, 4), d: V(0, 0, -1)},
  rear: {o: (u, v) => V(u, v, -4), d: V(0, 0, 1)},
  rearCorner: (s) => { const d = V(-s * 0.9, 0, 1).normalize(); return {o: (u, v) => V(u, v, -2.25).addScaledVector(d, -2), d}; }, // u,v auf der Ebene z=-2.25
  top: {o: (u, v) => V(u, 4, v), d: V(0, -1, 0)},
};
function surface(target, view) {
  const ray = new THREE.Raycaster(), cache = new Map();
  return (u, v) => {
    const key = `${u.toFixed(5)},${v.toFixed(5)}`;
    if (cache.has(key)) return cache.get(key);
    ray.set(view.o(u, v), view.d);
    const h = ray.intersectObject(target, false)[0];
    let r = null;
    if (h) { const n = h.face.normal.clone(); if (n.dot(view.d) > 0) n.negate(); r = {p: h.point, n}; } // Normale zum Betrachter
    cache.set(key, r);
    return r;
  };
}
// Sutherland-Hodgman: Polygon an achsparalleler Zelle beschneiden
function clipCell(poly, a, b, c, d) {
  const planes = [[(p) => p[0] >= a, (p, q) => [a, p[1] + ((q[1] - p[1]) * (a - p[0])) / (q[0] - p[0])]],
    [(p) => p[0] <= b, (p, q) => [b, p[1] + ((q[1] - p[1]) * (b - p[0])) / (q[0] - p[0])]],
    [(p) => p[1] >= c, (p, q) => [p[0] + ((q[0] - p[0]) * (c - p[1])) / (q[1] - p[1]), c]],
    [(p) => p[1] <= d, (p, q) => [p[0] + ((q[0] - p[0]) * (d - p[1])) / (q[1] - p[1]), d]]];
  let out = poly;
  for (const [inside, cut] of planes) {
    const src = out; out = [];
    for (let i = 0; i < src.length; i++) {
      const p = src[i], q = src[(i + 1) % src.length], pi = inside(p), qi = inside(q);
      if (pi) out.push(p);
      if (pi !== qi) out.push(cut(p, q));
    }
    if (!out.length) break;
  }
  return out;
}
const geoFrom = (pos, nor, uvs) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  if (nor) g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); else g.computeVertexNormals();
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs ?? new Array((pos.length / 3) * 2).fill(0), 2));
  return g;
};
/** Umriss (u,v) → Netz, das der Fläche folgt. lift = Abstand über dem Lack, wall = sichtbare Kante zurück zum Lack. */
function panel(surf, outline, {lift = 0.004, wall = 0, h = 0.012, uv = (u, v) => [u * 12, v * 12]} = {}) {
  const pos = [], nor = [], uvs = [];
  const tri = (pts) => {
    const s = pts.map(([u, v]) => surf(u, v));
    if (s.some((x) => !x)) return;
    const P = s.map((x) => x.p.clone().addScaledVector(x.n, lift));
    const flip = P[1].clone().sub(P[0]).cross(P[2].clone().sub(P[0])).dot(s[0].n) < 0; // Wicklung zur Flächennormale
    for (const i of flip ? [0, 2, 1] : [0, 1, 2]) { pos.push(...P[i].toArray()); nor.push(...s[i].n.toArray()); uvs.push(...uv(...pts[i])); }
  };
  const us = outline.map((p) => p[0]), vs = outline.map((p) => p[1]);
  const i0 = Math.floor(Math.min(...us) / h), i1 = Math.ceil(Math.max(...us) / h), j0 = Math.floor(Math.min(...vs) / h), j1 = Math.ceil(Math.max(...vs) / h);
  for (let i = i0; i < i1; i++) for (let j = j0; j < j1; j++) {
    const poly = clipCell(outline, i * h, (i + 1) * h, j * h, (j + 1) * h);
    for (let k = 1; k < poly.length - 1; k++) tri([poly[0], poly[k], poly[k + 1]]);
  }
  const top = geoFrom(pos, nor, uvs);
  if (!wall) return top;
  const T = [], B = [];
  for (let e = 0; e < outline.length; e++) {
    const p = outline[e], q = outline[(e + 1) % outline.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / h));
    for (let t = 0; t < n; t++) { const s = surf(lerp(p[0], q[0], t / n), lerp(p[1], q[1], t / n)); if (s) { T.push(s.p.clone().addScaledVector(s.n, lift)); B.push(s.p.clone().addScaledVector(s.n, lift - wall)); } }
  }
  const wp = [];
  for (let k = 0; k < T.length; k++) { const k2 = (k + 1) % T.length; wp.push(...T[k].toArray(), ...B[k].toArray(), ...T[k2].toArray(), ...T[k2].toArray(), ...B[k].toArray(), ...B[k2].toArray()); }
  return mergeGeometries([top, geoFrom(wp)]);
}
const mirrorU = (o) => o.map(([u, v]) => [-u, v]).reverse();
const stadium = (u0, u1, v0, v1, n = 8) => { // Kapsel
  const r = (v1 - v0) / 2, cv = (v0 + v1) / 2, out = [];
  for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + (i / n) * Math.PI; out.push([u1 - r + r * Math.cos(a), cv + r * Math.sin(a)]); }
  for (let i = 0; i <= n; i++) { const a = Math.PI / 2 + (i / n) * Math.PI; out.push([u0 + r + r * Math.cos(a), cv + r * Math.sin(a)]); }
  return out;
};
const rounded = (u0, u1, v0, v1, r, n = 4) => {
  const out = [], cs = [[u1 - r, v0 + r, -Math.PI / 2], [u1 - r, v1 - r, 0], [u0 + r, v1 - r, Math.PI / 2], [u0 + r, v0 + r, Math.PI]];
  for (const [cu, cv, a0] of cs) for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * Math.PI / 2; out.push([cu + r * Math.cos(a), cv + r * Math.sin(a)]); }
  return out;
};

// ---------- Rad (BBS-artiges Kreuzspeichen-Mehrteilrad, Achse = lokale y) ----------
const spokeGeo = (() => {
  const parts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    for (const d of [-0.2, 0.2]) {
      const r0 = 0.07, r1 = 0.228, s = [r0 * Math.cos(a), r0 * Math.sin(a)], e = [r1 * Math.cos(a + d), r1 * Math.sin(a + d)];
      const dx = e[0] - s[0], dz = e[1] - s[1], len = Math.hypot(dx, dz);
      const g = new THREE.BoxGeometry(len, 0.014, 0.011);
      g.rotateY(Math.atan2(-dz, dx));
      g.translate((s[0] + e[0]) / 2, d > 0 ? 0 : -0.005, (s[1] + e[1]) / 2);
      parts.push(g);
    }
  }
  return mergeGeometries(parts);
})();
function makeWheel(spec, side) {
  const {r, w, rim} = spec, root = new THREE.Group(), orient = new THREE.Group(), spin = new THREE.Group();
  orient.rotation.z = side > 0 ? -Math.PI / 2 : Math.PI / 2;
  root.add(orient); orient.add(spin);
  const ri = rim + 0.006, h = w / 2;
  const prof = [[ri, -h * 0.94], [r - 0.035, -h], [r - 0.008, -h * 0.86], [r, -h * 0.5], [r, h * 0.5], [r - 0.008, h * 0.86], [r - 0.035, h], [ri, h * 0.94]];
  spin.add(new THREE.Mesh(new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x, y)), 56), MAT.tire));
  spin.add(new THREE.Mesh(new THREE.CylinderGeometry(rim, rim, w * 0.92, 48, 1, true), MAT.rim));
  const lip = new THREE.Mesh(new THREE.TorusGeometry(rim + 0.002, 0.011, 10, 56), MAT.chrome);
  lip.rotation.x = Math.PI / 2; lip.position.y = h - 0.012;
  spin.add(lip);
  const face = h - 0.055 - (w - 0.235) * 0.25; // tiefes Bett, hinten tiefer
  const spokes = new THREE.Mesh(spokeGeo, MAT.rim); spokes.position.y = face; spin.add(spokes);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.226, 0.008, 6, 48), MAT.rimDark); ring.rotation.x = Math.PI / 2; ring.position.y = face; spin.add(ring);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.075, 0.035, 24), MAT.rim); hub.position.y = face + 0.008; spin.add(hub);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.012, 16), MAT.black); cap.position.y = face + 0.03; spin.add(cap);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.028, 40), MAT.disc); disc.position.y = face - 0.06; spin.add(disc);
  const cal = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.16, 0.08, 2, 0.015), MAT.caliper);
  cal.position.set(side * (face - 0.05), 0.11, -0.1); cal.rotation.x = 0.6; // hinten oben am Bremsscheibenrand
  root.add(cal);
  return {root, spin, r, side};
}

const plateTex = () => canvasTex(520, 112, (g, w, h) => {
  g.fillStyle = '#f4f4f0'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#111'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
  g.fillStyle = '#1f43a8'; g.fillRect(6, 6, 48, h - 12);
  g.fillStyle = '#ffd60a';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.beginPath(); g.arc(30 + 12 * Math.cos(a), 34 + 12 * Math.sin(a), 2.2, 0, 7); g.fill(); }
  g.fillStyle = '#fff'; g.font = '700 26px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('D', 30, 92);
  g.fillStyle = '#111'; g.font = '700 84px Inter, sans-serif'; g.textBaseline = 'middle';
  g.fillText('UL', 130, 60); g.fillText('QC 1', 390, 60);
  g.fillStyle = '#ccc'; g.beginPath(); g.arc(215, 42, 15, 0, 7); g.arc(215, 78, 15, 0, 7); g.fill();
});
const bannerTex = () => canvasTex(1024, 96, (g, w, h) => {
  g.fillStyle = '#fff'; g.font = 'italic 800 74px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('CK PERFORMANCE', w / 2, h / 2 + 4);
});
const dialTex = () => canvasTex(256, 256, (g, w) => {
  const c = w / 2;
  g.fillStyle = '#060606'; g.beginPath(); g.arc(c, c, c, 0, 7); g.fill();
  g.strokeStyle = '#9aa0a6'; g.lineWidth = 6; g.beginPath(); g.arc(c, c, c - 5, 0, 7); g.stroke();
  g.strokeStyle = '#eee'; g.lineWidth = 4;
  for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5; g.beginPath(); g.moveTo(c + Math.cos(a) * (c - 16), c + Math.sin(a) * (c - 16)); g.lineTo(c + Math.cos(a) * (c - 36), c + Math.sin(a) * (c - 36)); g.stroke(); }
  g.strokeStyle = '#ff5a1f'; g.lineWidth = 6; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(Math.PI * 0.9) * (c - 40), c + Math.sin(Math.PI * 0.9) * (c - 40)); g.stroke();
});

// Rückleuchte: Oberkante gerade, Unterkante gerade, Enden als halbe Ellipsen. (x0,t0,b0) innen, (x1,t1,b1) außen.
function lamp(x0, x1, t0, t1, b0, b1, rx0, rx1, n = 8) {
  const top = (x) => lerp(t0, t1, (x - x0) / (x1 - x0)), bot = (x) => lerp(b0, b1, (x - x0) / (x1 - x0)), out = [];
  const arc = (xc, rx, a0) => { const yt = top(xc), yb = bot(xc); for (let i = 1; i < n; i++) { const a = a0 + (i / n) * Math.PI; out.push([xc + rx * Math.cos(a), (yt + yb) / 2 + ((yt - yb) / 2) * Math.sin(a)]); } };
  for (let i = 0; i <= n; i++) { const x = lerp(x0 + rx0, x1 - rx1, i / n); out.push([x, bot(x)]); }
  arc(x1 - rx1, rx1, -Math.PI / 2);
  for (let i = 0; i <= n; i++) { const x = lerp(x1 - rx1, x0 + rx0, i / n); out.push([x, top(x)]); }
  arc(x0 + rx0, rx0, Math.PI / 2);
  return out;
}
// Blick entlang n auf c: u quer, v hoch in der Tangentialebene
function aimed(target, c, n) {
  const e1 = V(0, 1, 0).cross(n).normalize(), e2 = n.clone().cross(e1), d = n.clone().negate();
  return surface(target, {o: (u, v) => c.clone().addScaledVector(e1, u).addScaledVector(e2, v).addScaledVector(n, 1), d});
}

// ---------- Auto ----------
export function buildCar() {
  const root = new THREE.Group(), pickable = [];
  const add = (geo, mat) => { const m = new THREE.Mesh(geo, mat); root.add(m); return m; };
  const box = (w, h, d, mat, x, y, z, r = 0.01) => {
    const m = new THREE.Mesh(r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2)) : new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); root.add(m); return m;
  };

  // Karosserie + Teile mit Drehpunkten
  const {geos, grid} = buildShell();
  const pivots = {
    doorL: V(0.97 * M.halfW(M.DOOR.z1), 0, M.DOOR.z1),
    doorR: V(-0.97 * M.halfW(M.DOOR.z1), 0, M.DOOR.z1),
    front: V(0, M.topY(M.FRONT_LID.z0), M.FRONT_LID.z0),
    engine: V(0, M.topY(M.ENGINE_LID.z1), M.ENGINE_LID.z1),
  };
  const groups = {};
  for (const [part, geo] of Object.entries(geos)) {
    const holder = new THREE.Group();
    const outer = new THREE.Mesh(geo, [MAT.paint, MAT.glass]);
    const inner = new THREE.Mesh(geo, [part.startsWith('door') ? MAT.leatherIn : MAT.inner, MAT.hidden]);
    holder.add(outer, inner);
    if (pivots[part]) {
      const pv = new THREE.Group(); pv.position.copy(pivots[part]);
      holder.position.copy(pivots[part]).negate();
      pv.add(holder); root.add(pv); groups[part] = pv;
      outer.userData.part = inner.userData.part = part;
      pickable.push(outer, inner);
    } else root.add(holder);
  }
  const frontProbe = probe(grid, (z) => z > 1.55);
  const front = surface(frontProbe, VIEW.front);
  const rearProbe = probe(grid, (z) => z < -1.4), rear = surface(rearProbe, VIEW.rear);
  const corner = {1: surface(rearProbe, VIEW.rearCorner(1)), [-1]: surface(rearProbe, VIEW.rearCorner(-1))};
  const lidTop = surface(new THREE.Mesh(geos.engine, PROBE_MAT), VIEW.top);
  const both = (outline, opts, mat) => { add(panel(front, outline, opts), mat); add(panel(front, mirrorU(outline), opts), mat); };
  const gridUV = {lift: 0.002, uv: (u, v) => [u * 14, v * 14]};

  // Radhäuser + Räder
  const wheels = [];
  for (const [za, spec] of [[M.AXLE_F, M.WHEEL_F], [M.AXLE_R, M.WHEEL_R]]) {
    const R = spec.r + 0.045;
    const liner = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 1.86, 28, 1, true, 0, Math.PI), MAT.matte);
    liner.rotation.z = Math.PI / 2; liner.position.set(0, spec.r, za); root.add(liner);
    for (const side of [1, -1]) {
      const wh = makeWheel(spec, side);
      wh.root.position.set(side * (spec.track / 2), spec.r, za);
      root.add(wh.root); wheels.push(wh);
    }
  }
  box(1.2, 0.02, 3.9, MAT.black, 0, 0.13, 0, 0); // Unterboden

  // ---- Front (Schürze, Umrisse aus front-3q-high.png) ----
  add(panel(front, [[-0.36, 0.435], [0.36, 0.435], [0.33, 0.485], [-0.33, 0.485]], gridUV), MAT.mesh); // Schlitz unter der Haubenkante
  for (const x of [-0.11, 0.11]) { const s = front(x, 0.46); box(0.012, 0.045, 0.06, MAT.black, x, 0.46, s ? s.p.z - 0.01 : 2.1, 0.003); }
  add(panel(front, [[-0.42, 0.15], [0.42, 0.15], [0.38, 0.285], [-0.38, 0.285]], gridUV), MAT.mesh); // Mittelöffnung
  both([[0.48, 0.17], [0.7, 0.155], [0.79, 0.2], [0.8, 0.355], [0.5, 0.37], [0.46, 0.3]], gridUV, MAT.mesh); // Seitenöffnungen
  both(stadium(0.5, 0.77, 0.392, 0.442), {lift: 0.008, wall: 0.01}, MAT.chrome); // Tagfahrlicht-Gehäuse
  both(stadium(0.515, 0.755, 0.403, 0.431), {lift: 0.011}, MAT.drl);
  const plateMat = new THREE.MeshStandardMaterial({map: plateTex(), roughness: 0.45});
  add(panel(front, rounded(-0.26, 0.26, 0.305, 0.417, 0.008), {lift: 0.007, wall: 0.008, uv: (u, v) => [(u + 0.26) / 0.52, (v - 0.305) / 0.112]}), plateMat);
  // Frontlippe: Grundriss folgt der Karosserie, steht 5 cm vor
  const lipPts = [];
  for (let z = 1.66; z <= FRONT_END + 0.001; z += 0.04) lipPts.push([M.halfW(z) * 0.97, z]);
  const hwE = M.halfW(FRONT_END) * 0.97;
  for (let i = 1; i <= 8; i++) { const a = (i / 8) * Math.PI / 2; lipPts.push([hwE * Math.cos(a), FRONT_END + (M.Z_FRONT + 0.05 - FRONT_END) * Math.sin(a)]); }
  const lipOutline = [...lipPts, ...lipPts.slice(0, -1).reverse().map(([x, z]) => [-x, z]), [-lipPts[0][0], lipPts[0][1] - 0.06], [lipPts[0][0], lipPts[0][1] - 0.06]];
  const lip = new THREE.Shape(lipOutline.map(([x, z]) => new THREE.Vector2(x, -z)));
  const lipGeo = new THREE.ExtrudeGeometry(lip, {depth: 0.022, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.006, bevelSegments: 2});
  lipGeo.rotateX(-Math.PI / 2); lipGeo.translate(0, 0.1, 0); // Shape-y = −z, nach dem Drehen steht die Platte flach
  add(lipGeo, MAT.black);
  // Scheinwerfer: Abdeckung als Netz auf der Kotflügelfläche (kein Aufsatz), geneigtes Oval, Lage aus front-3q-high.png
  for (const s of [1, -1]) {
    const hit = front(s * 0.6, 0.62);
    if (!hit) continue;
    const surf = aimed(frontProbe, hit.p, hit.n), A = 0.12, B = 0.135, t = -s * 0.3, c = Math.cos(t), sn = Math.sin(t);
    const oval = (k) => Array.from({length: 40}, (_, i) => { const a = (i / 40) * Math.PI * 2, x = k * A * Math.cos(a), y = k * B * Math.sin(a); return [c * x - sn * y, sn * x + c * y]; });
    const uv = (u, v) => { const x = c * u + sn * v, y = -sn * u + c * v, tx = (x / A + 1) / 2; return [s > 0 ? tx : 1 - tx, (y / B + 1) / 2]; }; // Projektor innen (Textur links = innen bei +x)
    add(panel(surf, oval(1.07), {lift: 0.0015, h: 0.01}), MAT.black);
    add(panel(surf, oval(1), {lift: 0.004, h: 0.008, uv}), MAT.head);
  }

  // ---- Heck (Umrisse aus rear-wing.png: LED-Leuchte, innen schmal, außen hoch, klarer Mittelstreifen) ----
  // innen hoch und rund, nach außen schmaler um die Ecke (rear-wing.png, rear-3q-high-ig.png); klarer Streifen oben, ~55 % der Höhe
  const tailR = lamp(0.37, 0.93, 0.895, 0.868, 0.745, 0.805, 0.055, 0.03);
  const tailClearR = lamp(0.4, 0.8, 0.88, 0.865, 0.8, 0.838, 0.035, 0.02);
  for (const s of [1, -1]) {
    const m = (o) => (s > 0 ? o : mirrorU(o));
    add(panel(corner[s], m(tailR), {lift: 0.012, wall: 0.014, h: 0.01}), MAT.tail);
    add(panel(corner[s], m(tailClearR), {lift: 0.0145, h: 0.008}), MAT.tailClear);
  }
  const vent = [[0.6, 0.47], [0.84, 0.49], [0.86, 0.545], [0.63, 0.535]];
  for (const s of [1, -1]) add(panel(corner[s], s > 0 ? vent : mirrorU(vent), {lift: 0.003, wall: 0.006}), MAT.black); // Öffnungen in den Stoßfängerecken
  add(panel(rear, [[-0.42, 0.24], [0.42, 0.24], [0.4, 0.33], [-0.4, 0.33]], {lift: 0.003, uv: (u, v) => [u * 14, v * 14]}), MAT.mesh); // Diffusor
  for (const x of [-0.075, 0.075]) {
    const s = rear(x, 0.285), z = (s ? s.p.z : -2.2) + 0.02;
    const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.14, 24, 1, true), MAT.chrome);
    ex.rotation.x = Math.PI / 2; ex.position.set(x, 0.285, z); root.add(ex);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.044, 20), MAT.matte); hole.position.set(x, 0.285, z + 0.02); root.add(hole);
  }
  add(panel(rear, rounded(-0.26, 0.26, 0.43, 0.542, 0.008), {lift: 0.007, wall: 0.008, uv: (u, v) => [(0.26 - u) / 0.52, (v - 0.43) / 0.112]}), plateMat);

  // Innenraum (Cognac-Leder, LHD: Fahrer bei +x)
  box(1.5, 0.02, 2.1, MAT.carpet, 0, 0.17, -0.25, 0);
  for (const x of [0.37, -0.37]) {
    box(0.5, 0.13, 0.52, MAT.leather, x, 0.27, -0.2, 0.05);
    const back = box(0.5, 0.62, 0.13, MAT.leather, x, 0.62, -0.5, 0.05); back.rotation.x = -0.22;
    const bol = box(0.5, 0.2, 0.1, MAT.leather, x, 0.98, -0.57, 0.04); bol.rotation.x = -0.22;
  }
  box(0.22, 0.24, 1.0, MAT.black, 0, 0.3, 0.05, 0.03); // Mitteltunnel
  box(1.5, 0.16, 0.42, MAT.leather, 0, 0.72, 0.42, 0.06); // Armaturenbrett
  box(0.42, 0.28, 0.1, MAT.black, 0, 0.5, 0.32, 0.02); // Mittelkonsole
  const dt = dialTex();
  [[-0.2, 0.065], [-0.1, 0.07], [0, 0.085], [0.1, 0.07], [0.2, 0.065]].forEach(([dx, r], i) => {
    const d = new THREE.Mesh(new THREE.CircleGeometry(r, 32), new THREE.MeshBasicMaterial({map: dt}));
    d.position.set(0.37 + dx, 0.8 + (i === 2 ? 0.01 : 0), 0.205); d.rotation.y = Math.PI; root.add(d);
  });
  box(0.56, 0.12, 0.1, MAT.leather, 0.37, 0.86, 0.24, 0.04); // Hutze über den Instrumenten
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.022, 10, 40), MAT.leather);
  wheel.position.set(0.37, 0.7, 0.02); wheel.rotation.x = -0.35; root.add(wheel);
  const col = box(0.06, 0.06, 0.3, MAT.black, 0.37, 0.66, 0.16, 0.02); col.rotation.x = -0.35;
  box(1.4, 0.04, 0.4, MAT.leather, 0, 0.82, -1.05, 0.02); // Hutablage

  // Motor + Kofferraum
  box(0.9, 0.34, 0.55, MAT.engine, 0, 0.5, -1.72, 0.04);
  const plenum = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 20), MAT.alu);
  plenum.rotation.z = Math.PI / 2; plenum.position.set(0, 0.74, -1.72); root.add(plenum);
  box(1.0, 0.24, 0.7, MAT.black, 0, 0.47, 1.78, 0.04);

  // Spiegel (auf der Tür, Fuß + Gehäuse)
  for (const s of [1, -1]) {
    box(0.07, 0.035, 0.12, MAT.paint, s * 0.9, 0.875, 0.42, 0.012);
    const m = box(0.16, 0.09, 0.12, MAT.paint, s * 0.99, 0.9, 0.4, 0.04); m.rotation.y = s * -0.12;
    const g = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.065), MAT.chrome); g.position.set(s * 0.99, 0.9, 0.338); g.rotation.y = Math.PI + s * -0.12; root.add(g);
  }
  // Wischer am Fuß der Frontscheibe
  for (const [x, r] of [[0.12, 0.08], [-0.42, 0.05]]) { const w = box(0.5, 0.012, 0.018, MAT.black, x, M.topY(0.6) + 0.012, 0.6, 0.004); w.rotation.set(-0.5, r, 0); }

  // Banner oben in der Frontscheibe
  const bz = 0.14, slope = Math.atan2(M.topY(bz - 0.05) - M.topY(bz + 0.05), 0.1);
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.09), new THREE.MeshBasicMaterial({map: bannerTex(), transparent: true, depthWrite: false}));
  banner.position.set(0, M.topY(bz) + 0.004, bz + 0.002); banner.rotation.x = -(Math.PI / 2 - slope); root.add(banner);

  // ---- Motordeckel: Stufe mit Lamellen, Flügel mit tiefem Blatt, runden Endplatten und Alu-Haltern (rear-wing.png, rear-3q-low-ig.png) ----
  const extra = [];
  // Stufe: Deckel steigt hinten zur Bürzelkante an (mass.topY), dunkle Stirnfläche mit dritter Bremsleuchte darunter
  const lidY = (x, z) => lidTop(x, z)?.p.y ?? M.topY(z);
  extra.push(add(panel(lidTop, [[-0.36, -1.98], [0.36, -1.98], [0.33, -1.74], [-0.33, -1.74]], {lift: 0.003, uv: (u, v) => [u * 6, v * 9]}), MAT.slats));
  add(panel(rear, rounded(-0.5, 0.5, 0.905, 0.985, 0.03), {lift: 0.003, uv: (u, v) => [u * 9, v * 6]}), MAT.slats);
  add(panel(rear, rounded(-0.26, 0.26, 0.958, 0.972, 0.005), {lift: 0.006}), MAT.tail);
  const wingY = 1.24, wingZ = -2.0, span = 1.66, chord = 0.4;
  const foil = new THREE.Shape(); // Profil in (z, y), Nase vorn bei z=0, gewölbte Oberseite, Abrisskante hinten
  foil.moveTo(0, 0); foil.bezierCurveTo(0.0, 0.06, 0.2, 0.075, chord, 0.022); foil.lineTo(chord + 0.004, 0.05); foil.lineTo(chord + 0.014, 0.05); foil.lineTo(chord + 0.012, 0.0); foil.bezierCurveTo(0.24, 0.0, 0.05, -0.035, 0, 0);
  const wg = new THREE.ExtrudeGeometry(foil, {depth: span, bevelEnabled: false, curveSegments: 16});
  wg.rotateY(Math.PI / 2); wg.translate(-span / 2, 0, chord / 2); wg.rotateX(0.06);
  const wing = add(wg, MAT.paint); wing.position.set(0, wingY, wingZ); extra.push(wing);
  // Endplatte: abgerundetes Rechteck, ragt weit unter das Blatt (Shape-x = nach hinten)
  const ep = (x0, x1, y0, y1, r, rb) => { const e = new THREE.Shape(); e.moveTo(x0 + r, y1); e.lineTo(x1 - r, y1); e.quadraticCurveTo(x1, y1, x1, y1 - r); e.lineTo(x1, y0 + r); e.quadraticCurveTo(x1, y0, x1 - r, y0); e.lineTo(x0 + rb, y0); e.quadraticCurveTo(x0, y0, x0, y0 + rb); e.lineTo(x0, y1 - r); e.quadraticCurveTo(x0, y1, x0 + r, y1); return e; };
  const endplate = ep(-0.2, 0.22, -0.1, 0.075, 0.045, 0.08);
  for (const s of [1, -1]) {
    const eg = new THREE.ExtrudeGeometry(endplate, {depth: 0.012, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 1, curveSegments: 10}); eg.rotateY(Math.PI / 2);
    const e = add(eg, MAT.paint); e.position.set(s * (span / 2 + 0.008) - 0.006, wingY, wingZ); extra.push(e);
    // Halter: Alu-Trapez, Fuß auf der Stufe, großer Dreiecksausschnitt (Shape in (−z, y), nach rotateY in der yz-Ebene)
    const x = s * 0.36, zA = -1.72, zB = -2.0, yA = lidY(x, zA) - 0.01, yB = lidY(x, zB) - 0.01;
    const quad = [[zA, yA], [zB, yB], [wingZ - 0.1, wingY + 0.005], [wingZ + 0.06, wingY + 0.01]];
    const br = new THREE.Shape(quad.map(([z, y]) => new THREE.Vector2(-z, y)));
    const tri = [quad[0], quad[1], [(quad[2][0] + quad[3][0]) / 2, wingY]], gz = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, gy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
    br.holes.push(new THREE.Path(tri.map(([z, y]) => new THREE.Vector2(-(gz + (z - gz) * 0.62), gy + (y - gy) * 0.62))));
    const bg = new THREE.ExtrudeGeometry(br, {depth: 0.01, bevelEnabled: false}); bg.rotateY(Math.PI / 2);
    const b = add(bg, MAT.alu); b.position.x = x - 0.005; extra.push(b);
  }
  // Porsche-Wappen: klein, mittig vorn auf der Fronthaube (front-3q-left.png), vereinfacht gezeichnet
  const hoodTop = surface(new THREE.Mesh(geos.front, PROBE_MAT), VIEW.top), cz = 2.0;
  const shield = [[-0.024, cz - 0.03], [0.024, cz - 0.03], [0.025, cz + 0.01], [0.018, cz + 0.026], [0, cz + 0.036], [-0.018, cz + 0.026], [-0.025, cz + 0.01]];
  const crest = add(panel(hoodTop, shield, {lift: 0.003, wall: 0.002, h: 0.005, uv: (u, v) => [(u + 0.025) / 0.05, (cz + 0.036 - v) / 0.066]}), new THREE.MeshPhysicalMaterial({map: crestTex(), metalness: 0.6, roughness: 0.3, clearcoat: 1}));
  groups.front.attach(crest); crest.userData.part = 'front'; pickable.push(crest);
  root.updateMatrixWorld(true);
  for (const m of extra) { groups.engine.attach(m); m.userData.part = 'engine'; pickable.push(m); }

  // st: {roll (m), doorL, doorR, front, engine (0..1), lights (0..1)}
  function update(st) {
    groups.doorL.rotation.y = -1.1 * st.doorL;
    groups.doorR.rotation.y = 1.1 * st.doorR;
    groups.front.rotation.x = -1.15 * st.front;
    groups.engine.rotation.x = 0.85 * st.engine;
    for (const w of wheels) w.spin.rotation.y = w.side * st.roll / w.r;
    MAT.drl.emissiveIntensity = 1.6 * st.lights; MAT.head.emissiveIntensity = 0.8 * st.lights; MAT.tail.emissiveIntensity = 0.7 * st.lights;
  }
  const pick = (obj) => { for (let o = obj; o; o = o.parent) if (o.userData.part) return o.userData.part; return null; };
  const matte = () => Object.assign(MAT.paint, {roughness: 0.85, clearcoat: 0, envMapIntensity: 0.6}).color.set(0x8f9298); // Formprüfung ohne Lackreflexe
  return {root, pickable, pick, update, matte};
}
