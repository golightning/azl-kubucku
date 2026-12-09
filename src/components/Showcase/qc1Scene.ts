// UL QC 1 als Schaustück: das Auto fährt über die Nachtstraße, die Kamera kreist langsam von selbst. Nicht steuerbar.
// Nachtfahrt-Szene ohne Bedienung, Tacho und Prüfmodus. Das Auto selbst kommt unverändert aus 3d/qc1/auto.js.
import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { buildCar } from '../../../3d/qc1/auto.js'
import { SPEED_KMH, kmh2ms } from '../../../3d/qc1/mass.js'
import { warmComposer } from '../../lib/warm.js'

export interface Qc1 { setActive(on: boolean): void; dispose(): void }

// mulberry32 wie im teardown-Kit: gleiche Kulisse bei jedem Laden
const rng = (seed: number) => {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let x = s
    x = Math.imul(x ^ (x >>> 15), x | 1)
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61)
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
}

const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  draw(c.getContext('2d')!)
  return new THREE.CanvasTexture(c)
}

/** still: weniger Bewegung gewünscht → Auto steht, Kamera fest, nur ein Bild pro Größenänderung */
export async function startQc1(canvas: HTMLCanvasElement, accent: string, still: boolean): Promise<Qc1> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  const scene = new THREE.Scene()
  const BG = 0x0a0a0b
  scene.background = new THREE.Color(BG)
  scene.fog = new THREE.Fog(BG, 25, 140)

  // Neon-Umgebung für die Spiegelungen im schwarzen Lack: Akzentgrün links, kühles Weiß rechts und oben
  const env = new THREE.Scene()
  env.add(new THREE.Mesh(new THREE.BoxGeometry(60, 20, 60), new THREE.MeshBasicMaterial({ color: 0x05060a, side: THREE.BackSide })))
  const strip = (color: THREE.Color, w: number, h: number, x: number, y: number, z: number, ry = 0, rx = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }))
    m.position.set(x, y, z); m.rotation.set(rx, ry, 0); env.add(m)
  }
  for (const z of [-18, -6, 6, 18]) strip(new THREE.Color(0xe8eeff).multiplyScalar(5), 1.2, 7, 0, 9.5, z, 0, Math.PI / 2)
  strip(new THREE.Color(accent).multiplyScalar(2.2), 30, 1.2, -29, 3, 0, Math.PI / 2)
  strip(new THREE.Color(0xdfe6ff).multiplyScalar(1.6), 30, 1.2, 29, 3.5, 0, -Math.PI / 2)
  strip(new THREE.Color(accent).multiplyScalar(1.2), 40, 1, 0, 2.5, -29)
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(env, 0.03).texture
  scene.environmentIntensity = 0.9

  scene.add(new THREE.HemisphereLight(0x3a4a7a, 0x090a0f, 0.45))
  const rim = new THREE.DirectionalLight(0x9fd0ff, 0.6); rim.position.set(4, 5, -8); scene.add(rim)
  const key = new THREE.DirectionalLight(0xf0f2ff, 0.6); key.position.set(-5, 6, 4); scene.add(key)
  const head = new THREE.SpotLight(0xfff6ea, 18, 40, 0.5, 0.6, 1.2)
  head.position.set(0, 0.65, 2.0); head.target.position.set(0, 0, 14); scene.add(head, head.target)
  const lamps = [0, 1].map(() => { const l = new THREE.PointLight(0xe4ecff, 26, 22, 1.6); scene.add(l); return l })

  // Straße: Leinwand, rollt per Texturversatz
  const R = rng(997)
  const roadTex = canvasTex(1024, 2048, (g) => {
    g.fillStyle = '#16181c'; g.fillRect(0, 0, 1024, 2048)
    for (let i = 0; i < 26000; i++) { const v = 18 + R() * 26; g.fillStyle = `rgb(${v},${v},${v + 3})`; g.fillRect(R() * 1024, R() * 2048, 2, 2) }
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${0.15 + R() * 0.2})`; g.beginPath(); g.ellipse(R() * 1024, R() * 2048, 30 + R() * 90, 60 + R() * 200, 0, 0, 7); g.fill() }
    const px = (m: number) => 512 + (m / 40) * 1024 // 40 m Breite
    g.fillStyle = '#d8d8d0'
    for (const x of [-5.4, 5.4]) g.fillRect(px(x) - 4, 0, 8, 2048)
    for (let y = 0; y < 2048; y += 228) g.fillRect(px(1.8) - 4, y, 8, 114)
    for (let y = 0; y < 2048; y += 228) g.fillRect(px(-1.8) - 4, y + 60, 8, 114)
  })
  roadTex.colorSpace = THREE.SRGBColorSpace; roadTex.wrapS = roadTex.wrapT = THREE.RepeatWrapping; roadTex.anisotropy = 8
  roadTex.repeat.set(1, 300 / 54)
  const road = new THREE.Mesh(new THREE.PlaneGeometry(40, 300), new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.55, metalness: 0, envMapIntensity: 0.25 }))
  road.rotation.x = -Math.PI / 2; road.position.z = 20; scene.add(road)
  const shadowTex = canvasTex(128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 8, 64, 64, 64)
    gr.addColorStop(0, 'rgba(0,0,0,0.9)'); gr.addColorStop(1, 'rgba(0,0,0,0)')
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128)
  })
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 5.4), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }))
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.005; scene.add(shadow)

  // Laternen und Häuser wandern mit der Strecke (Modulo 240 m)
  const LOOP = 240, movers: { g: THREE.Object3D; base: number }[] = []
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6 })
  const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xeef3ff).multiplyScalar(4) })
  for (let i = 0; i < 16; i++) {
    const s = i % 2 ? 1 : -1, g = new THREE.Group()
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 7, 8), poleMat); pole.position.y = 3.5
    const arm = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 0.1), poleMat); arm.position.set(-s * 1.15, 7, 0)
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.3), lampMat); lamp.position.set(-s * 2.1, 6.93, 0)
    g.add(pole, arm, lamp); g.position.x = s * 7.2
    scene.add(g); movers.push({ g, base: Math.floor(i / 2) * 30 + (s > 0 ? 15 : 0) })
  }
  const winTex = [0, 1, 2].map(() => {
    const t = canvasTex(128, 256, (g) => {
      g.fillStyle = '#05070c'; g.fillRect(0, 0, 128, 256)
      const tint = ['#e9eeff', '#9fd8ff', '#ffe9c4', accent]
      for (let y = 8; y < 256; y += 16) for (let x = 6; x < 128; x += 14) if (R() < 0.32) { g.fillStyle = tint[Math.floor(R() * (R() < 0.85 ? 1 : 4))]; g.globalAlpha = 0.4 + R() * 0.6; g.fillRect(x, y, 8, 9) }
    })
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping
    return t
  })
  for (let i = 0; i < 26; i++) {
    const s = i % 2 ? 1 : -1, w = 8 + R() * 10, h = 8 + R() * 30, d = 10 + R() * 12
    const t = winTex[i % 3].clone(); t.needsUpdate = true; t.repeat.set(w / 12, h / 24)
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: 0x0b0d14, roughness: 0.8, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 1.4 }))
    m.position.set(s * (16 + w / 2 + R() * 10), h / 2, 0); scene.add(m)
    movers.push({ g: m, base: (i / 26) * LOOP + R() * 8 })
  }

  const car = buildCar()
  scene.add(car.root)

  // Kamera kreist um das Auto; Hochformat: weiter weg, damit das ganze Auto ins Bild passt
  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 400)
  const TGT = new THREE.Vector3(0, 0.55, 0.15), RADIUS = 6.2
  // Kamera pendelt nur vor dem Auto: 0 = genau von vorn, hier zwischen etwa 10° und 37° seitlich
  const BASE = -0.41, SWING = 0.24
  let ang = BASE, swingT = 0, far = 1

  const composer = new EffectComposer(renderer)
  composer.addPass(new RenderPass(scene, camera))
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.5, 1.0))
  composer.addPass(new OutputPass())

  const st = { roll: 0, speed: still ? 0 : kmh2ms(SPEED_KMH), doorL: 0, doorR: 0, front: 0, engine: 0, lights: 1 }
  const place = () => {
    camera.position.set(TGT.x + Math.sin(ang) * RADIUS * far, 0.85 + 0.18 * Math.sin(ang * 0.7), TGT.z + Math.cos(ang) * RADIUS * far)
    camera.lookAt(TGT)
  }
  const draw = (dt: number) => {
    st.roll += st.speed * dt
    car.update(st)
    roadTex.offset.y = -st.roll / 54
    for (const m of movers) m.g.position.z = ((((m.base - st.roll) % LOOP) + LOOP) % LOOP) - LOOP * 0.35
    lamps.forEach((l, i) => { const z = ((((i * 15 - st.roll) % 30) + 30) % 30) - 8; l.position.set(i ? 2.5 : -2.5, 6.2, z) })
    place()
    composer.render(dt)
  }
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2))
    renderer.setSize(w, h, false); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h)
    camera.aspect = w / h; camera.fov = w < h ? 46 : 32
    // Auf breiten Screens steht links der Text: Auto ins rechte Drittel schieben
    if (w / h > 1.3) camera.setViewOffset(w, h, -w * 0.15, 0, w, h)
    else if (w < h) camera.setViewOffset(w, h, 0, h * 0.14, w, h) // Hochformat: Text liegt unten, Auto nach oben
    else camera.clearViewOffset()
    camera.updateProjectionMatrix()
    far = w < h ? 1.45 : 1
    if (still || !raf) draw(0)
  }
  const ro = new ResizeObserver(resize)

  let raf = 0, last = 0, active = false, dead = false
  const loop = (t: number) => {
    const dt = last ? Math.min((t - last) / 1000, 0.05) : 0
    last = t
    swingT += dt
    ang = BASE + SWING * Math.sin(swingT * 0.22)
    draw(dt)
    raf = requestAnimationFrame(loop)
  }

  resize()
  await warmComposer(renderer, composer, scene, camera).catch(() => {})
  ro.observe(canvas)
  draw(0)

  return {
    setActive(on) {
      active = on
      if (dead || still) return
      if (active && !raf) { last = 0; raf = requestAnimationFrame(loop) }
      if (!active && raf) { cancelAnimationFrame(raf); raf = 0 }
    },
    dispose() {
      dead = true; cancelAnimationFrame(raf); raf = 0; ro.disconnect()
      composer.dispose(); pmrem.dispose(); renderer.dispose()
      if (!renderer.getContext().isContextLost()) renderer.forceContextLoss()
    },
  }
}
