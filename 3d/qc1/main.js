// UL QC 1 – Porsche 911 (997) auf endloser Nachtstraße. Ein Eingang treibt alles: die Geschwindigkeit (Straße, Räder,
// Laternen, Tacho). Teile öffnen nur im Stand. Gebaut mit dem teardown-Kit (warm.js), three.js.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {warmComposer} from 'teardown-kit/warm.js';
import {rng, easeInOutCubic} from 'teardown-kit/util.js';
import {buildCar} from './auto.js';
import {SPEED_KMH, kmh2ms} from './mass.js';

document.documentElement.lang = 'de';
document.title = 'UL QC 1 · CK Performance';
const app = document.getElementById('app');
app.innerHTML = `
<canvas id="gl"></canvas>
<header class="q-top">
  <div class="q-brand"><b>UL QC 1</b><span>Porsche 911 (997) · CK Performance</span></div>
  <nav class="q-tools" aria-label="Steuerung">
    <button data-a="drive" aria-pressed="true">Fahren</button>
    <button data-a="doors" aria-pressed="false">Türen</button>
    <button data-a="front" aria-pressed="false">Fronthaube</button>
    <button data-a="engine" aria-pressed="false">Motordeckel</button>
    <button data-a="inside" aria-pressed="false">Innenraum</button>
    <button data-a="home">Ansicht</button>
  </nav>
</header>
<div class="q-speedo" aria-live="off"><span id="q-kmh">0</span><small>km/h</small></div>
<div id="q-hint" class="q-hint">Ziehen = drehen · Scrollen = zoomen · Tür oder Haube anklicken</div>
<div id="q-load" class="q-load">Lade Modell …</div>`;
const $ = (s) => app.querySelector(s);
// Prüfansicht für den Formvergleich mit den Fotos: ?pruef=front|f34|side|rear
const PRUEF = new URLSearchParams(location.search).get('pruef');
const VIEWS = { // [Kamera, Ziel, fov]; ref-* entsprechen den Referenzfotos in reference/qc1/
  front: [[0, 0.7, 7.5], [0, 0.55, 0], 24], f34: [[3.0, 1.9, 6.4], [0, 0.55, 0.2], 24], side: [[7.8, 0.7, 0], [0, 0.55, 0], 24], rear: [[0, 0.95, -7.5], [0, 0.55, 0], 24],
  // Referenzfotos zeigen die rechte Fahrzeugseite (−x) bzw. von vorn die linke (+x)
  'ref-front': [[1.45, 1.85, 4.6], [0.05, 0.5, 0.7], 40], 'ref-rear': [[-1.05, 1.15, -2.7], [-0.5, 0.88, -2.1], 58],
  'ref-rear-high': [[-1.45, 2.45, -4.4], [-0.2, 0.75, -1.1], 42],
  'ref-rear-low': [[-3.0, 1.0, -5.6], [-0.15, 0.62, -0.3], 34], 'ref-front-left': [[-1.75, 1.45, 5.4], [0.05, 0.5, 0.8], 38],
};
const VIEW = VIEWS[PRUEF] ?? VIEWS.f34;

// ---------- Bühne ----------
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({canvas, antialias: true, powerPreference: 'high-performance'});
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
const scene = new THREE.Scene();
const BG = 0x070a12;
scene.background = new THREE.Color(BG);
scene.fog = new THREE.Fog(BG, 25, 140);

// Neon-Umgebung für die Spiegelungen im schwarzen Lack
const env = new THREE.Scene();
env.add(new THREE.Mesh(new THREE.BoxGeometry(60, 20, 60), new THREE.MeshBasicMaterial({color: 0x05060a, side: THREE.BackSide})));
const strip = (color, w, h, x, y, z, ry = 0, rx = 0) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color, side: THREE.DoubleSide}));
  m.position.set(x, y, z); m.rotation.set(rx, ry, 0); env.add(m);
};
for (const z of [-18, -6, 6, 18]) strip(new THREE.Color(0xffa040).multiplyScalar(6), 1.2, 7, 0, 9.5, z, 0, Math.PI / 2);
strip(new THREE.Color(0x22e4ff).multiplyScalar(2), 30, 1.2, -29, 3, 0, Math.PI / 2);
strip(new THREE.Color(0xff2e93).multiplyScalar(2), 30, 1.2, 29, 3.5, 0, -Math.PI / 2);
strip(new THREE.Color(0x9fb4ff).multiplyScalar(1.2), 40, 1, 0, 2.5, -29);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(env, 0.03).texture;
scene.environmentIntensity = 0.9;

const hemi = new THREE.HemisphereLight(0x3a4a7a, 0x090a0f, 0.45); scene.add(hemi);
const rim = new THREE.DirectionalLight(0x6aa8ff, 0.6); rim.position.set(4, 5, -8); scene.add(rim);
const key = new THREE.DirectionalLight(0xffe2c0, 0.6); key.position.set(-5, 6, 4); scene.add(key);
const head = new THREE.SpotLight(0xfff1dc, 18, 40, 0.5, 0.6, 1.2);
head.position.set(0, 0.65, 2.0); head.target.position.set(0, 0, 14); scene.add(head, head.target);
const lamps = [0, 1].map(() => { const l = new THREE.PointLight(0xff9a3c, 30, 22, 1.6); scene.add(l); return l; });

// Straße (Leinwand, rollt per Texturversatz)
const R = rng(997);
const roadTex = (() => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 2048;
  const g = c.getContext('2d');
  g.fillStyle = '#16181c'; g.fillRect(0, 0, 1024, 2048);
  for (let i = 0; i < 26000; i++) { const v = 18 + R() * 26; g.fillStyle = `rgb(${v},${v},${v + 3})`; g.fillRect(R() * 1024, R() * 2048, 2, 2); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${0.15 + R() * 0.2})`; g.beginPath(); g.ellipse(R() * 1024, R() * 2048, 30 + R() * 90, 60 + R() * 200, 0, 0, 7); g.fill(); }
  const px = (m) => 512 + (m / 40) * 1024; // 40 m Breite
  g.fillStyle = '#d8d8d0';
  for (const x of [-5.4, 5.4]) g.fillRect(px(x) - 4, 0, 8, 2048);
  for (let y = 0; y < 2048; y += 228) g.fillRect(px(1.8) - 4, y, 8, 114); // Leitlinie 6 m / Lücke 6 m
  for (let y = 0; y < 2048; y += 228) g.fillRect(px(-1.8) - 4, y + 60, 8, 114);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  t.repeat.set(1, 300 / 54);
  return t;
})();
const road = new THREE.Mesh(new THREE.PlaneGeometry(40, 300), new THREE.MeshStandardMaterial({map: roadTex, roughness: 0.55, metalness: 0, envMapIntensity: 0.25}));
road.rotation.x = -Math.PI / 2; road.position.z = 20;
scene.add(road);
// Kontaktschatten
const shadowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 8, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,0.9)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
})();
const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 5.4), new THREE.MeshBasicMaterial({map: shadowTex, transparent: true, depthWrite: false}));
shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.005; scene.add(shadow);

// Laternen und Häuser, wandern mit der Strecke (Modulo 240 m)
const LOOP = 240, movers = [];
const poleMat = new THREE.MeshStandardMaterial({color: 0x2a2d33, roughness: 0.6});
const lampMat = new THREE.MeshBasicMaterial({color: new THREE.Color(0xffb060).multiplyScalar(4)});
for (let i = 0; i < 16; i++) {
  const s = i % 2 ? 1 : -1, g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 7, 8), poleMat); pole.position.y = 3.5;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 0.1), poleMat); arm.position.set(-s * 1.15, 7, 0);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.3), lampMat); lamp.position.set(-s * 2.1, 6.93, 0);
  g.add(pole, arm, lamp); g.position.x = s * 7.2;
  scene.add(g); movers.push({g, base: Math.floor(i / 2) * 30 + (s > 0 ? 15 : 0)});
}
const winTex = [0, 1, 2].map(() => {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#05070c'; g.fillRect(0, 0, 128, 256);
  const tint = ['#ffcf8a', '#9fd8ff', '#ffe9c4', '#ff8fc8'];
  for (let y = 8; y < 256; y += 16) for (let x = 6; x < 128; x += 14) if (R() < 0.32) { g.fillStyle = tint[Math.floor(R() * (R() < 0.85 ? 1 : 4))]; g.globalAlpha = 0.4 + R() * 0.6; g.fillRect(x, y, 8, 9); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
});
for (let i = 0; i < 26; i++) {
  const s = i % 2 ? 1 : -1, w = 8 + R() * 10, h = 8 + R() * 30, d = 10 + R() * 12;
  const t = winTex[i % 3].clone(); t.needsUpdate = true; t.repeat.set(w / 12, h / 24);
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({color: 0x0b0d14, roughness: 0.8, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 1.4}));
  m.position.set(s * (16 + w / 2 + R() * 10), h / 2, 0); scene.add(m);
  movers.push({g: m, base: (i / 26) * LOOP + R() * 8});
}

// ---------- Auto ----------
const car = buildCar();
scene.add(car.root);

// ---------- Kamera ----------
const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 400);
const controls = new OrbitControls(camera, canvas);
Object.assign(controls, {enableDamping: true, dampingFactor: 0.08, minDistance: 2.6, maxDistance: 14, maxPolarAngle: Math.PI * 0.49, autoRotateSpeed: 0.6, enablePan: false});
const HOME = {pos: new THREE.Vector3(-3.9, 0.85, 5.0), tgt: new THREE.Vector3(0, 0.55, 0.15)};
const HOME_DIR = HOME.pos.clone().sub(HOME.tgt); // Hochformat: gleiche Blickrichtung, weiter weg, damit das ganze Auto ins Bild passt
const INSIDE = {pos: new THREE.Vector3(0.37, 1.02, -0.36), tgt: new THREE.Vector3(0.37, 0.985, -0.31)};
camera.position.copy(HOME.pos); controls.target.copy(HOME.tgt);
let tween = null;
function flyTo(v, inside) {
  tween = {t: 0, p0: camera.position.clone(), t0: controls.target.clone(), v, inside};
  controls.enabled = false;
}

// ---------- Postprocessing ----------
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.5, 1.0);
composer.addPass(bloom);
composer.addPass(new OutputPass());
function resize() {
  const w = app.clientWidth, h = app.clientHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h);
  camera.aspect = w / h; camera.fov = want.inside ? (w < h ? 85 : 62) : PRUEF ? VIEW[2] : w < h ? 46 : 32; camera.updateProjectionMatrix();
  HOME.pos.copy(HOME.tgt).addScaledVector(HOME_DIR, w < h ? 1.7 : 1);
}
addEventListener('resize', resize);

// ---------- Zustand ----------
const st = {roll: 0, speed: 0, doorL: 0, doorR: 0, front: 0, engine: 0, lights: 1};
const want = {drive: !PRUEF && !matchMedia('(prefers-reduced-motion: reduce)').matches, doorL: 0, doorR: 0, front: 0, engine: 0, inside: false};
resize();
camera.position.copy(HOME.pos);
if (PRUEF) { // neutrales Studio: graues Licht, keine Kulisse, kein Bloom, Lichter aus, feste Kamera
  app.classList.add('q-pruef');
  scene.background = new THREE.Color(0xa7abb1); scene.fog = null;
  for (const o of [road, head, rim, key, hemi, ...lamps, ...movers.map((m) => m.g)]) o.visible = false;
  const studio = new THREE.Scene();
  studio.add(new THREE.Mesh(new THREE.BoxGeometry(40, 20, 40), new THREE.MeshBasicMaterial({color: 0x55585e, side: THREE.BackSide})));
  for (const [x, z, ry] of [[0, 0, 0], [-12, 8, 0.6], [12, -8, -0.6]]) {
    const box = new THREE.Mesh(new THREE.PlaneGeometry(10, 4), new THREE.MeshBasicMaterial({color: new THREE.Color(0xffffff).multiplyScalar(2), side: THREE.DoubleSide}));
    box.position.set(x, 9.5, z); box.rotation.set(Math.PI / 2, 0, ry); studio.add(box);
  }
  scene.environment = pmrem.fromScene(studio, 0.04).texture;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x5a5d63, 1.3));
  const sun = new THREE.DirectionalLight(0xffffff, 1.5); sun.position.set(4, 8, 5); scene.add(sun);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({color: 0x8e9298, roughness: 0.95}));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  bloom.enabled = false; st.lights = 0;
  if (new URLSearchParams(location.search).has('matt')) car.matte(); // ?pruef=side&matt: Form ohne Lackreflexe
  camera.position.set(...VIEW[0]); controls.target.set(...VIEW[1]);
  controls.maxPolarAngle = Math.PI / 2;
}
const PARTS = ['doorL', 'doorR', 'front', 'engine'];
const anyOpen = () => PARTS.some((p) => want[p]);
function sync() {
  const set = (a, on) => $(`[data-a="${a}"]`).setAttribute('aria-pressed', String(on));
  set('drive', want.drive); set('doors', !!(want.doorL || want.doorR)); set('front', !!want.front); set('engine', !!want.engine); set('inside', want.inside);
  $('#q-hint').textContent = want.inside ? 'Ziehen = umsehen · „Ansicht“ = zurück'
    : want.drive ? 'Ziehen = drehen · Scrollen = zoomen · Tür oder Haube anklicken hält an' : 'Ziehen = drehen · Scrollen = zoomen · Tür oder Haube anklicken';
}
function toggle(part, on = !want[part]) {
  want[part] = on ? 1 : 0;
  if (on) want.drive = false; // öffnen nur im Stand
  sync();
}
function act(a) {
  if (a === 'drive') { want.drive = !want.drive; if (want.drive) for (const p of PARTS) want[p] = 0; }
  else if (a === 'doors') { const on = !(want.doorL || want.doorR); toggle('doorL', on); toggle('doorR', on); }
  else if (a === 'front' || a === 'engine') toggle(a);
  else if (a === 'inside') { want.inside = !want.inside; flyTo(want.inside ? INSIDE : HOME, want.inside); resize(); }
  else if (a === 'home') { want.inside = false; flyTo(HOME, false); resize(); }
  sync();
}
$('.q-tools').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { act(b.dataset.a); idle = 0; } });

// Klick aufs Auto: Teil umschalten
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let down = null, idle = 0;
canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; idle = 0; controls.autoRotate = false; });
canvas.addEventListener('pointerup', (e) => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5 || want.inside) return;
  const r = canvas.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(car.pickable, false)[0];
  const part = hit && car.pick(hit.object);
  if (part) toggle(part);
});
addEventListener('wheel', () => { idle = 0; controls.autoRotate = false; }, {passive: true});

// ---------- Schleife ----------
const clock = new THREE.Timer();
const kmhEl = $('#q-kmh');
let shown = -1;
function frame() {
  clock.update(); const dt = Math.min(clock.getDelta(), 0.05);
  const target = want.drive && !anyOpen() ? kmh2ms(SPEED_KMH) : 0;
  st.speed += (target - st.speed) * (1 - Math.exp(-dt * 0.8));
  if (Math.abs(st.speed - target) < 0.01) st.speed = target;
  st.roll += st.speed * dt;
  const k = 1 - Math.exp(-dt * 4);
  for (const p of PARTS) st[p] += (want[p] - st[p]) * k;
  car.update(st);

  roadTex.offset.y = -st.roll / 54;
  for (const m of movers) m.g.position.z = ((((m.base - st.roll) % LOOP) + LOOP) % LOOP) - LOOP * 0.35;
  lamps.forEach((l, i) => { const z = ((((i * 15 - st.roll) % 30) + 30) % 30) - 8; l.position.set(i ? 2.5 : -2.5, 6.2, z); });

  const kmh = Math.round(st.speed * 3.6);
  if (kmh !== shown) { kmhEl.textContent = kmh; shown = kmh; }

  if (tween) {
    tween.t = Math.min(1, tween.t + dt / 1.3);
    const e = easeInOutCubic(tween.t);
    camera.position.lerpVectors(tween.p0, tween.v.pos, e);
    controls.target.lerpVectors(tween.t0, tween.v.tgt, e);
    if (tween.t === 1) {
      const ins = tween.inside;
      Object.assign(controls, ins ? {minDistance: 0.01, maxDistance: 0.1, rotateSpeed: -0.35, enableZoom: false, maxPolarAngle: Math.PI}
        : {minDistance: 2.6, maxDistance: 14, rotateSpeed: 1, enableZoom: true, maxPolarAngle: Math.PI * 0.49});
      controls.enabled = true; tween = null;
    }
  }
  idle += dt;
  if (idle > 25 && !want.inside && !tween && !PRUEF) controls.autoRotate = true;
  if (controls.enabled) controls.update(dt);
  composer.render(dt);
  requestAnimationFrame(frame);
}

window.__qc = {camera, controls, act, st, want}; // Prüfhilfe für Screenshots
sync();
warmComposer(renderer, composer, scene, camera).catch(() => {}).finally(() => {
  $('#q-load').hidden = true;
  frame();
});
