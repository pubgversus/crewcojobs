document.addEventListener('visibilitychange', () => { if (document.hidden) running = false; else if (!reduce && (!btn || btn.getAttribute('aria-pressed') !== 'true')) { running = true; kick(); } });/* 3D farm scene behind the heroes (game-look pass): atmospheric Sky with sun + environment
   lighting (PMREM), bump-mapped canvas textures, soft shadows, foreground grass, corn rows,
   barn + silo, lattice windmill, tractor pulling a cultivator with dust, birds, drifting clouds,
   and MSAA anti-aliasing. Primitives only, no
   model downloads. Camera view picked by <canvas data-view="home|hire|work">. Camera dollies
   with scroll (window.fieldScroll from site.js). Respects reduced motion + the Pause button. */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/+esm';
import { mergeGeometries } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/utils/BufferGeometryUtils.js/+esm';
import { Sky } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/objects/Sky.js/+esm';

const canvas = document.getElementById('field'), hero = canvas.parentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lowPower = innerWidth < 900 || navigator.hardwareConcurrency <= 4;
let running = !reduce, renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' }); }
catch (e) { canvas.remove(); }

if (renderer) {
  renderer.setPixelRatio(lowPower ? 1 : Math.min(devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = lowPower ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .62;
  const scene = new THREE.Scene();
  const VIEWS = { home: { pos: [0, 8.5, 36], look: [0, 3.5, -16], fov: 38 }, hire: { pos: [-14, 9, 2], look: [20, 12, -34], fov: 46 }, work: { pos: [-26, 4.2, -1], look: [14, 6.5, -9], fov: 46 } };
  const view = VIEWS[canvas.dataset.view] || VIEWS.home;
  const cam = new THREE.PerspectiveCamera(view.fov, 1, 0.1, 2000);
  const basePos = new THREE.Vector3(...view.pos), baseLook = new THREE.Vector3(...view.look);
  cam.position.copy(basePos); cam.lookAt(baseLook);

  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const rnd = (a, b) => a + Math.random() * (b - a);
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: .9, metalness: 0, ...o });

  /* ---------- Canvas textures (color + bump) ---------- */
  const mkCanvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };
  const toTex = (c, rep, srgb = true) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const speckle = (ctx, w, h, n, fn) => { for (let i = 0; i < n; i++) { ctx.fillStyle = fn(); ctx.fillRect(Math.random() * w, Math.random() * h, rnd(1, 4), rnd(1, 4)); } };
  const groundC = mkCanvas(512, 512, (ctx, w, h) => { ctx.fillStyle = '#6f9a3e'; ctx.fillRect(0, 0, w, h); speckle(ctx, w, h, 14000, () => `hsl(${rnd(68, 102)},${rnd(35, 60)}%,${rnd(26, 48)}%)`); speckle(ctx, w, h, 2500, () => `hsla(${rnd(30, 45)},40%,${rnd(25, 40)}%,.5)`); });
  const groundTex = toTex(groundC, [48, 30]); const groundBump = toTex(groundC, [48, 30], false);
  const boardC = mkCanvas(512, 512, (ctx, w, h) => { ctx.fillStyle = '#9a2f27'; ctx.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { ctx.fillStyle = `hsl(${rnd(2, 8)},${rnd(52, 64)}%,${rnd(27, 36)}%)`; ctx.fillRect(x, 0, 30, h); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(x + 30, 0, 2, h); } for (let i = 0; i < 600; i++) { ctx.fillStyle = `rgba(0,0,0,${rnd(.05, .22)})`; ctx.fillRect(Math.random() * w, Math.random() * h, 1, rnd(10, 80)); } });
  const boardTex = toTex(boardC, [3, 1.5]), boardBump = toTex(boardC, [3, 1.5], false);
  const shingleC = mkCanvas(256, 256, (ctx, w, h) => { ctx.fillStyle = '#3f4448'; ctx.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { for (let x = 0; x < w; x += 32) { ctx.fillStyle = `hsl(210,6%,${rnd(20, 31)}%)`; ctx.fillRect(x + ((y / 16) % 2) * 16, y, 30, 14); } ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(0, y + 14, w, 2); } });
  const shingleTex = toTex(shingleC, [6, 3]), shingleBump = toTex(shingleC, [6, 3], false);
  const siloC = mkCanvas(256, 256, (ctx, w, h) => { ctx.fillStyle = '#d2d6db'; ctx.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 8) { ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(x, 0, 3, h); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(x + 4, 0, 2, h); } for (let y = 0; y < h; y += 64) { ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(0, y, w, 3); } });
  const siloTex = toTex(siloC, [6, 3]), siloBump = toTex(siloC, [6, 3], false);
  const soilC = mkCanvas(256, 256, (ctx, w, h) => { ctx.fillStyle = '#6b4a2e'; ctx.fillRect(0, 0, w, h); speckle(ctx, w, h, 6000, () => `hsl(${rnd(22, 32)},${rnd(30, 45)}%,${rnd(18, 36)}%)`); for (let y = 0; y < h; y += 24) { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(0, y, w, 6); } });
  const soilTex = toTex(soilC, [30, 2]), soilBump = toTex(soilC, [30, 2], false);

  /* ---------- Sky + sun + environment ---------- */
  const sky = new Sky(); sky.scale.setScalar(1500); scene.add(sky);
  const su = sky.material.uniforms; su.turbidity.value = 3.2; su.rayleigh.value = 2.2; su.mieCoefficient.value = .004; su.mieDirectionalG.value = .82;
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 38), THREE.MathUtils.degToRad(-125));
  su.sunPosition.value.copy(sunDir);
  const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(sky).texture; pmrem.dispose(); scene.remove(sky);
  // Visible sky: a vivid gradient dome (the physical sky above is used only for lighting)
  const domeTex = new THREE.CanvasTexture(mkCanvas(2, 512, (ctx) => { const g = ctx.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#0f4fb8'); g.addColorStop(.45, '#2b7ad8'); g.addColorStop(.64, '#5ea6ec'); g.addColorStop(.70, '#a9d4f7'); g.addColorStop(1, '#c4e2fb'); ctx.fillStyle = g; ctx.fillRect(0, 0, 2, 512); })); domeTex.colorSpace = THREE.SRGBColorSpace;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(1400, 32, 24), new THREE.MeshBasicMaterial({ map: domeTex, side: THREE.BackSide, fog: false, toneMapped: false })));
  const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: toTex(mkCanvas(128, 128, (ctx) => { const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,250,225,1)'); g.addColorStop(.2, 'rgba(255,238,180,.9)'); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128); }), [1, 1]), transparent: true, depthWrite: false, fog: false, toneMapped: false })); sunGlow.scale.setScalar(260); sunGlow.position.copy(sunDir).multiplyScalar(1200); scene.add(sunGlow);
  scene.fog = new THREE.FogExp2(0xa9d0f3, .0018);
  const cloudTex = toTex(mkCanvas(256, 128, (ctx, w, h) => { for (let i = 0; i < 16; i++) { const r = rnd(16, 40), x = rnd(30, w - 30), y = rnd(40, h - 30); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.55, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); } }), [1, 1]);
  cloudTex.wrapS = cloudTex.wrapT = THREE.ClampToEdgeWrapping;
  const clouds = [];
  for (let i = 0; i < 9; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: rnd(.7, .95), depthWrite: false, fog: false, toneMapped: false })); s.scale.set(rnd(90, 160), rnd(30, 50), 1); s.position.set(rnd(-260, 260), rnd(70, 120), -330 + rnd(-40, 40)); s.userData.v = rnd(.5, 1.1); scene.add(s); clouds.push(s); }

  /* ---------- Terrain + lane ---------- */
  const laneZ = -8, laneW = 2.2;
  const H = (x, z) => Math.sin(x * .09) * 1.4 + Math.sin(z * .15) * .9 + Math.sin((x + z) * .045) * 2 + Math.sin(x * .5 + z * .3) * .12 + Math.max(0, -z - 60) * .06;
  const geo = new THREE.PlaneGeometry(320, 240, lowPower ? 90 : 160, lowPower ? 60 : 120); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position; const colors = new Float32Array(pos.count * 3); geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) { const x = pos.array[i * 3], z = pos.array[i * 3 + 2]; const y = H(x, z); pos.array[i * 3 + 1] = y;
    const k = THREE.MathUtils.clamp((y + 3.5) / 8, 0, 1); tmp.set(0x79b34a).lerp(new THREE.Color(0xd9c24f), k * k * .5);
    if (z < -56) tmp.lerp(new THREE.Color(0xd8b85a), .55 + .35 * Math.sin(x * .07));  // far fields: ripe wheat strips
    tmp.lerp(new THREE.Color(0xffffff), .25); colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b; }
  geo.computeVertexNormals();
  const terrain = new THREE.Mesh(geo, std({ map: groundTex, bumpMap: groundBump, bumpScale: .25, vertexColors: true, roughness: 1 })); terrain.receiveShadow = true; scene.add(terrain);
  const lane = new THREE.Mesh(new THREE.PlaneGeometry(320, laneW * 2.3, 160, 4), std({ map: soilTex, bumpMap: soilBump, bumpScale: .3, roughness: 1 })); lane.rotateX(-Math.PI / 2);
  const lp = lane.geometry.attributes.position; for (let i = 0; i < lp.count; i++) lp.array[i * 3 + 1] = H(lp.array[i * 3], lp.array[i * 3 + 2] + laneZ) + .07; lane.geometry.computeVertexNormals(); lane.position.z = laneZ; lane.receiveShadow = true; scene.add(lane);

  /* ---------- Lights ---------- */
  const sun = new THREE.DirectionalLight(0xfff1d8, 3.2); sun.position.copy(sunDir).multiplyScalar(140); sun.castShadow = true;
  sun.shadow.mapSize.set(lowPower ? 1024 : 4096, lowPower ? 1024 : 4096); Object.assign(sun.shadow.camera, { left: -90, right: 90, top: 90, bottom: -90, near: 10, far: 320 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04; scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(0xbcd8ff, 0x4d5a2c, .5));

  /* ---------- Corn (leafy plant, instanced) ---------- */
  const leafBase = new THREE.PlaneGeometry(.3, 1.6, 1, 7);
  { const p = leafBase.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.array[i * 3 + 1] + .8; p.array[i * 3 + 2] = Math.sin(y / 1.6 * Math.PI) * .4; p.array[i * 3] *= 1 - y / 1.6 * .65; } leafBase.translate(0, .8, 0); }
  const parts = []; const stalk = new THREE.CylinderGeometry(.05, .1, 2.7, 6); stalk.translate(0, 1.35, 0); parts.push(stalk);
  for (let i = 0; i < (lowPower ? 4 : 7); i++) { const l = leafBase.clone(); l.rotateX(-1.05 - i * .03); l.rotateY(i * 2.4); l.translate(0, .45 + i * .33, 0); parts.push(l); }
  const ear = new THREE.CylinderGeometry(.09, .13, .7, 6); ear.rotateZ(.5); ear.translate(.18, 1.5, 0); parts.push(ear);
  const tassel = new THREE.ConeGeometry(.1, .8, 4); tassel.translate(0, 3.05, 0); parts.push(tassel);
  const plantGeo = mergeGeometries(parts.map(g => g.toNonIndexed()), false);
  const cornMat = std({ color: 0x4e8c2e, side: THREE.DoubleSide, roughness: .8 });
  const plants = [];
  const cz = lowPower ? 1.6 : 1.05, cx = lowPower ? 1.2 : .72;
  for (let z = -24; z <= 6; z += cz) { if (Math.abs(z - laneZ) < laneW) continue; for (let x = -80; x <= 80; x += cx) plants.push([x + rnd(-.15, .15), z + rnd(-.15, .15), rnd(.8, 1.15)]); }
  const corn = new THREE.InstancedMesh(plantGeo, cornMat, plants.length); corn.castShadow = true; corn.receiveShadow = true;
  const o = new THREE.Object3D(); const col = new THREE.Color();
  plants.forEach(([x, z, s], i) => { o.position.set(x, H(x, z) - .05, z); o.scale.set(s, s, s); o.rotation.set(0, Math.random() * 6.3, 0); o.updateMatrix(); corn.setMatrixAt(i, o.matrix); corn.setColorAt(i, col.setHSL(.24 + rnd(-.02, .03), .6, rnd(.3, .44))); });
  scene.add(corn);

  /* ---------- Foreground grass (instanced blades) ---------- */
  const bladeGeo = new THREE.PlaneGeometry(.14, 1, 1, 3); { const p = bladeGeo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.array[i * 3 + 1] + .5; p.array[i * 3] *= 1 - y * .8; p.array[i * 3 + 2] = y * y * .35; } bladeGeo.translate(0, .5, 0); }
  const grassN = lowPower ? 3500 : 26000;
  const grass = new THREE.InstancedMesh(bladeGeo, std({ color: 0x5f9a33, side: THREE.DoubleSide, roughness: .9 }), grassN); grass.receiveShadow = true;
  for (let i = 0; i < grassN; i++) { const x = rnd(-90, 90), z = rnd(7, 40); const s = rnd(.6, 1.4); o.position.set(x, H(x, z) - .05, z); o.scale.set(s, s * rnd(.8, 1.3), s); o.rotation.set(rnd(-.2, .2), rnd(0, 6.3), rnd(-.2, .2)); o.updateMatrix(); grass.setMatrixAt(i, o.matrix); grass.setColorAt(i, col.setHSL(.24 + rnd(-.03, .03), .55, rnd(.28, .45))); }
  scene.add(grass);

  /* ---------- Barn, silo, trees, fence, hay ---------- */
  const farm = new THREE.Group(); scene.add(farm);
  const cast = m => { m.castShadow = true; m.receiveShadow = true; return m; };
  const at = (m, x, y, z) => { m.position.set(x, y, z); return m; }; const rot = (m, x, y, z) => { m.rotation.set(x, y, z); return m; };
  const bx = 20, bz = -34, by = H(bx, bz);
  const barnMat = std({ map: boardTex, bumpMap: boardBump, bumpScale: .4 }), roofMat = std({ map: shingleTex, bumpMap: shingleBump, bumpScale: .35, roughness: .75 }), trimMat = std({ color: 0xf3efe4 }), dark = std({ color: 0x1b1b1b });
  farm.add(cast(at(new THREE.Mesh(new THREE.BoxGeometry(14, 6.5, 10), barnMat), bx, by + 3.25, bz)));
  const gable = new THREE.Shape(); gable.moveTo(-7, 0); gable.lineTo(7, 0); gable.lineTo(7, 1.4); gable.lineTo(0, 5.4); gable.lineTo(-7, 1.4); gable.closePath();
  farm.add(cast(at(new THREE.Mesh(new THREE.ExtrudeGeometry(gable, { depth: 10, bevelEnabled: false }), barnMat), bx, by + 6.5, bz - 5)));
  const mkRoof = (sign) => { const r = new THREE.Mesh(new THREE.BoxGeometry(8.6, .25, 11.2), roofMat); r.rotation.z = -sign * Math.atan2(4, 7); r.position.set(bx + sign * 3.6, by + 6.5 + 3.55, bz); return cast(r); };
  farm.add(mkRoof(1), mkRoof(-1));
  farm.add(cast(at(new THREE.Mesh(new THREE.BoxGeometry(3.4, 4, .3), trimMat), bx, by + 2, bz + 5.05)));
  farm.add(at(new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, .25), dark), bx, by + 8.4, bz + 5.05));
  const glassMat = std({ color: 0x8fb4c8, roughness: .15, metalness: .4 });
  [[-4.5, 3.6], [4.5, 3.6]].forEach(([dx, dy]) => farm.add(at(new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.3, .25), glassMat), bx + dx, by + dy, bz + 5.05)));
  farm.add(cast(at(new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), trimMat), bx, by + 12.4, bz)));
  farm.add(cast(at(rot(new THREE.Mesh(new THREE.ConeGeometry(1.2, 1, 4), roofMat), 0, Math.PI / 4, 0), bx, by + 13.6, bz)));
  const siloMat = std({ map: siloTex, bumpMap: siloBump, bumpScale: .25, roughness: .45, metalness: .5 });
  farm.add(cast(at(new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 13, 32), siloMat), bx + 11.5, by + 6.5, bz - 2)));
  farm.add(cast(at(new THREE.Mesh(new THREE.SphereGeometry(2.6, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), std({ color: 0x4a4f55, roughness: .5, metalness: .4 })), bx + 11.5, by + 13, bz - 2)));
  const trunkMat = std({ color: 0x5a3d2b, roughness: 1 }), pineMat = std({ color: 0x2c5e35 }), leafMat = std({ color: 0x4e8b3b });
  const tree = (x, z, kind, sc) => { const y = H(x, z), g = new THREE.Group(); g.position.set(x, y, z);
    g.add(cast(at(new THREE.Mesh(new THREE.CylinderGeometry(.35, .55, 3, 7), trunkMat), 0, 1.5, 0)));
    if (kind) { for (let i = 0; i < 3; i++) g.add(cast(at(new THREE.Mesh(new THREE.ConeGeometry(3 - i * .7, 3.2, 9), pineMat), 0, 3.2 + i * 2.1, 0))); }
    else { const c = cast(new THREE.Mesh(new THREE.IcosahedronGeometry(3.2, 2), leafMat)); const p = c.geometry.attributes.position; for (let i = 0; i < p.count; i++) { p.array[i * 3] *= rnd(.85, 1.15); p.array[i * 3 + 1] *= rnd(.8, 1.1); p.array[i * 3 + 2] *= rnd(.85, 1.15); } c.geometry.computeVertexNormals(); c.position.y = 5; g.add(c); }
    g.scale.setScalar(sc || rnd(.9, 1.4)); farm.add(g); };
  [[-44, -40, 1], [-36, -46, 0], [-28, -42, 1], [44, -44, 0], [52, -38, 1], [36, -48, 1], [-8, -48, 0], [60, -30, 0], [-58, -30, 1], [-70, -20, 0], [74, -18, 1]].forEach(a => tree(...a));
  for (let x = -150; x <= 150; x += rnd(5, 9)) tree(x, -92 + rnd(-6, 6), Math.random() < .6 ? 1 : 0, rnd(1.6, 2.6));   // distant tree line
  const postMat = std({ color: 0x8b7355, roughness: 1 });
  for (let x = -70; x <= 70; x += 4) { const y = H(x, laneZ + 3.2); farm.add(cast(at(new THREE.Mesh(new THREE.BoxGeometry(.18, 1.3, .18), postMat), x, y + .65, laneZ + 3.2))); farm.add(cast(at(new THREE.Mesh(new THREE.BoxGeometry(4, .08, .08), postMat), x + 2, y + 1.05, laneZ + 3.2))); }
  const hayMat = std({ map: toTex(mkCanvas(128, 128, (ctx, w, h) => { ctx.fillStyle = '#d3b35a'; ctx.fillRect(0, 0, w, h); speckle(ctx, w, h, 2500, () => `hsl(${rnd(40, 50)},${rnd(45, 65)}%,${rnd(45, 70)}%)`); }), [3, 1]), roughness: 1 });
  [[8, -30], [11, -30], [9.5, -27.5]].forEach(([x, z]) => farm.add(cast(at(rot(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 1.6, 18), hayMat), 0, 0, Math.PI / 2), x, H(x, z) + 1.1, z))));

  /* ---------- Windmill ---------- */
  const wm = new THREE.Group(); scene.add(wm);
  const wx = 0, wz = -44, wy = H(wx, wz), towerH = 20;
  const steel = std({ color: 0xb9bec4, roughness: .4, metalness: .7 });
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; const leg = cast(new THREE.Mesh(new THREE.CylinderGeometry(.09, .12, towerH, 5), steel)); leg.position.set(wx + Math.cos(a) * 1.35, wy + towerH / 2, wz + Math.sin(a) * 1.35); leg.lookAt(wx + Math.cos(a) * .5, wy + towerH, wz + Math.sin(a) * .5); leg.rotateX(Math.PI / 2); wm.add(leg); }
  for (let lvl = 1; lvl <= 5; lvl++) { const y = wy + lvl * towerH / 6, r = 2.2 - 1.7 * lvl / 6; const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .035, 4, 4), steel); ring.rotation.x = Math.PI / 2; ring.rotation.z = Math.PI / 4; ring.position.set(wx, y, wz); wm.add(ring); }
  const head = new THREE.Group(); head.position.set(wx, wy + towerH + .3, wz); wm.add(head);
  head.add(rot(new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 1.2, 10), dark), Math.PI / 2, 0, 0));
  const rotor = new THREE.Group(); rotor.position.z = .7; head.add(rotor);
  for (let i = 0; i < 18; i++) { const b = cast(new THREE.Mesh(new THREE.BoxGeometry(.5, 2.4, .04), steel)); b.position.y = 2.1; b.rotation.y = .4; const arm = new THREE.Group(); arm.rotation.z = (i / 18) * Math.PI * 2; arm.add(b); rotor.add(arm); }
  rotor.add(new THREE.Mesh(new THREE.TorusGeometry(3.3, .05, 6, 36), steel), new THREE.Mesh(new THREE.TorusGeometry(1, .05, 6, 24), steel));
  head.add(at(cast(new THREE.Mesh(new THREE.BoxGeometry(.05, 1.8, 2.4), steel)), 0, .2, -2.6), at(new THREE.Mesh(new THREE.BoxGeometry(.08, .08, 3), steel), 0, 0, -1.2));

  /* ---------- Tractor + cultivator ---------- */
  const tractor = new THREE.Group(); scene.add(tractor);
  const bodyMat = std({ color: css('--accent') || '#e85d1f', roughness: .35, metalness: .25 }), tireMat = std({ color: 0x1e1e1e, roughness: 1 }), rimMat = std({ color: 0xe9e4d6, roughness: .5, metalness: .3 }), glass = std({ color: 0x9fc4d8, roughness: .08, metalness: .5, transparent: true, opacity: .65 });
  const part = (geo, mat, x, y, z, r) => { const m = cast(new THREE.Mesh(geo, mat)); m.position.set(x, y, z); if (r) m.rotation.set(...r); tractor.add(m); return m; };
  part(new THREE.BoxGeometry(2.2, 1.1, 1.5), dark, 0, 1.7, 0);
  part(new THREE.BoxGeometry(2.8, 1.2, 1.7), bodyMat, 1.9, 2.3, 0);
  part(new THREE.BoxGeometry(.3, 1.1, 1.5), dark, 3.35, 2.25, 0);
  [.5, -.5].forEach(z => part(new THREE.SphereGeometry(.16, 10, 8), std({ color: 0xfff2b0, emissive: 0xffe58a, emissiveIntensity: 1.2 }), 3.5, 2.5, z));
  part(new THREE.CylinderGeometry(.11, .11, 1.7, 8), dark, 2.6, 3.6, .55);
  part(new THREE.BoxGeometry(2, 1.8, 1.9), glass, -.9, 3.5, 0);
  part(new THREE.BoxGeometry(2.2, .18, 2.1), bodyMat, -.9, 4.5, 0);
  [[0, 1], [0, -1], [-1.85, 1], [-1.85, -1]].forEach(([dx, dz]) => part(new THREE.BoxGeometry(.1, 1.8, .1), dark, .05 + dx, 3.5, dz * .92));
  part(new THREE.BoxGeometry(.9, .5, .9), dark, -1.1, 2.6, 0);
  part(new THREE.TorusGeometry(.32, .04, 6, 16), dark, -.2, 3.1, 0, [1.1, 0, 0]);
  [1.25, -1.25].forEach(z => part(new THREE.CylinderGeometry(1.95, 1.95, .9, 16, 1, false, Math.PI, Math.PI), bodyMat, -1.5, 1.8, z, [0, 0, Math.PI / 2]));
  // cultivator: hitch, toolbar, shanks, gauge wheels
  part(new THREE.BoxGeometry(2.2, .12, .12), dark, -3.1, 1.3, 0);
  part(new THREE.BoxGeometry(.16, .16, 4.4), std({ color: 0x9a1f1f, roughness: .5, metalness: .3 }), -4.2, 1.3, 0);
  for (let i = 0; i < 8; i++) { const z = -1.93 + i * .55; part(new THREE.BoxGeometry(.08, 1.25, .1), dark, -4.2, .68, z, [0, 0, .25]); part(new THREE.BoxGeometry(.4, .06, .34), steel, -4.3, .08, z, [0, 0, -.3]); }
  [2.0, -2.0].forEach(z => part(new THREE.CylinderGeometry(.45, .45, .25, 12), tireMat, -4.6, .5, z, [Math.PI / 2, 0, 0]));
  const wheels = [];
  const mkWheel = (r, w, x, z) => { const g = new THREE.Group(); g.position.set(x, r, z);
    g.add(cast(new THREE.Mesh(new THREE.TorusGeometry(r * .78, r * .24, 12, 26), tireMat)));
    for (let i = 0; i < 14; i++) { const lug = new THREE.Mesh(new THREE.BoxGeometry(r * .2, r * .22, w * .9), tireMat); const a = i / 14 * Math.PI * 2; lug.position.set(Math.cos(a) * r * .98, Math.sin(a) * r * .98, 0); lug.rotation.z = a; g.add(lug); }
    g.add(cast(rot(new THREE.Mesh(new THREE.CylinderGeometry(r * .6, r * .6, w * .7, 14), rimMat), Math.PI / 2, 0, 0)));
    g.add(rot(new THREE.Mesh(new THREE.CylinderGeometry(r * .2, r * .2, w * .8, 8), dark), Math.PI / 2, 0, 0));
    tractor.add(g); wheels.push(g); };
  mkWheel(1.75, .9, -1.5, 1.25); mkWheel(1.75, .9, -1.5, -1.25); mkWheel(1, .6, 2.3, 1.1); mkWheel(1, .6, 2.3, -1.1);
  tractor.scale.setScalar(.95);
  let tx = -46, dir = 1;
  const dustTex = toTex(mkCanvas(64, 64, (ctx) => { const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(200,175,130,.85)'); g.addColorStop(1, 'rgba(200,175,130,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64); }), [1, 1]);
  const dust = []; for (let i = 0; i < (lowPower ? 16 : 40); i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dustTex, transparent: true, opacity: 0, depthWrite: false })); s.userData.life = -1; scene.add(s); dust.push(s); }
  let dustTimer = 0;

  /* ---------- Birds ---------- */
  const birds = [];
  for (let i = 0; i < 6; i++) { const b = new THREE.Group(); const wmat = std({ color: 0x222222 }); const l = new THREE.Mesh(new THREE.BoxGeometry(1.4, .04, .3), wmat); l.position.x = -.7; const r = l.clone(); r.position.x = .7; b.add(l, r); b.userData = { a: rnd(0, 6.3), r: rnd(40, 90), h: rnd(28, 44), s: rnd(.08, .14), f: rnd(4, 7) }; scene.add(b); birds.push(b); }

  const composer = null;

  /* ---------- Theme hook ---------- */
  window.__field = { scene, sky, renderer, cam, sun, render: () => render(), get loop() { return loopOn; }, get inView() { return inView; } };
  window.recolorField = () => { bodyMat.color.set(css('--accent') || '#e85d1f'); if (!running) render(); };
  function size() { const r = hero.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); if (composer) composer.setSize(r.width, r.height); }
  addEventListener('resize', size); size();
  const render = () => composer ? composer.render() : renderer.render(scene, cam);

  /* ---------- Animation ---------- */
  let last = performance.now(), t = 0; const mouse = { x: 0, y: 0 };
  addEventListener('pointermove', e => { mouse.x = (e.clientX / innerWidth - .5); mouse.y = (e.clientY / innerHeight - .5); }, { passive: true });
  function step(dt) {
    t += dt;
    rotor.rotation.z += dt * 1.9; head.rotation.y = Math.sin(t * .12) * .3;
    tx += dir * dt * 3.6; if (tx > 56) dir = -1; if (tx < -56) dir = 1;
    const y = H(tx, laneZ) + .1; tractor.position.set(tx, y, laneZ); tractor.rotation.y = dir > 0 ? 0 : Math.PI;
    tractor.rotation.z = (H(tx + 1, laneZ) - H(tx - 1, laneZ)) * .22 * dir;
    wheels.forEach(w => w.rotation.z -= dir * dt * 2.2);
    dustTimer += dt; if (dustTimer > .07) { dustTimer = 0; const d = dust.find(s => s.userData.life < 0); if (d) { d.userData.life = 0; d.position.set(tx - dir * rnd(3, 5), y + .3, laneZ + rnd(-1.6, 1.6)); d.scale.setScalar(rnd(.8, 1.4)); d.material.opacity = .5; } }
    dust.forEach(s => { if (s.userData.life < 0) return; s.userData.life += dt; s.position.y += dt * 1.1; s.position.x -= dir * dt * .6; s.scale.addScalar(dt * 3.6); s.material.opacity = Math.max(0, .5 - s.userData.life * .28); if (s.material.opacity <= 0) s.userData.life = -1; });
    clouds.forEach(c => { c.position.x += c.userData.v * dt; if (c.position.x > 300) c.position.x = -300; });
    birds.forEach(b => { const u = b.userData; u.a += dt * u.s; b.position.set(Math.cos(u.a) * u.r, u.h + Math.sin(t * .7 + u.r) * 1.5, -70 + Math.sin(u.a) * u.r * .5); b.rotation.y = -u.a; b.children[0].rotation.z = Math.sin(t * u.f) * .6; b.children[1].rotation.z = -Math.sin(t * u.f) * .6; });
    corn.rotation.z = Math.sin(t * .8) * .006; grass.rotation.z = Math.sin(t * 1.1 + 1) * .01;
    // camera: gentle breathing, mouse parallax, scroll dolly
    const sc = (window.fieldScroll || 0) / 900;
    cam.position.set(basePos.x + mouse.x * 1.6 + Math.sin(t * .25) * .3, basePos.y - mouse.y * .8 + sc * 6, basePos.z - sc * 14);
    cam.lookAt(baseLook.x + mouse.x * 2, baseLook.y - sc * 3, baseLook.z);
  }
  let inView = true, loopOn = false, lastDraw = 0, scrolling = false, scrollT = 0;
  if (lowPower) addEventListener('scroll', () => { scrolling = true; clearTimeout(scrollT); scrollT = setTimeout(() => { scrolling = false; kick(); }, 160); }, { passive: true });
  function frame(now) {
    if (!(running && inView) || scrolling) { loopOn = false; return; }
    if (lowPower && now - lastDraw < 31) { requestAnimationFrame(frame); return; }
    lastDraw = now; const dt = Math.min((now - last) / 1000, .05); last = now; step(dt); render(); requestAnimationFrame(frame);
  }
  const kick = () => { if (!loopOn && running && inView && !scrolling) { loopOn = true; last = performance.now(); requestAnimationFrame(frame); } };
  step(0); render(); kick();
  new IntersectionObserver(es => { inView = es[0].isIntersecting; kick(); }, { threshold: .02 }).observe(hero);

  const btn = document.getElementById('motionBtn');
  if (btn) {
    const setBtn = () => { btn.setAttribute('aria-pressed', String(!running)); btn.querySelector('[data-i18n]').textContent = running ? T[lang]['a11y.pause'] : T[lang]['a11y.play']; btn.firstElementChild.textContent = running ? '❚❚' : '▶'; };
    btn.addEventListener('click', () => { running = !running; setBtn(); kick(); });
    setBtn();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) running = false; else if (!reduce && (!btn || btn.getAttribute('aria-pressed') !== 'true')) { running = true; last = performance.now(); requestAnimationFrame(frame); } });
}
