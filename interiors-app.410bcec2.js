import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const { manifest, get } = window.__XCOM_INTERIORS__;
const interiors = manifest.interiors;
const scenes = interiors.scenes || [];
const library = interiors.library || {};
let currentScene = scenes[0];

const style = document.createElement('style');
style.textContent = `
  canvas { display:block; width:100vw; height:100vh; touch-action:none; }
  .hud-top {
    position:fixed; top:max(10px, env(safe-area-inset-top)); left:12px; right:12px;
    display:flex; justify-content:space-between; align-items:flex-start; pointer-events:none; z-index:10;
  }
  .title-card {
    background:rgba(8,20,27,0.82); border:1px solid rgba(94,210,240,0.32);
    border-left:3px solid #4ad4f4; padding:7px 11px; border-radius:4px;
    backdrop-filter:blur(6px); pointer-events:auto; max-width:265px;
  }
  .eyebrow { font-size:10px; letter-spacing:.16em; text-transform:uppercase; color:#5bd4f2; font-weight:700; }
  .room-name { font-size:15px; font-weight:700; color:#f1fbff; margin-top:2px; }
  .room-meta { font-size:11px; color:#9ec2cf; margin-top:2px; }
  .hud-bottom {
    position:fixed; bottom:max(12px, env(safe-area-inset-bottom)); left:10px; right:10px;
    display:flex; flex-direction:column; gap:7px; align-items:center; pointer-events:none; z-index:10;
  }
  .btn-row { display:flex; gap:6px; flex-wrap:wrap; justify-content:center; pointer-events:auto; }
  .btn {
    background:rgba(9,23,31,0.86); color:#cdebf5; border:1px solid rgba(94,210,240,0.35);
    padding:8px 11px; border-radius:4px; font:700 11px/1 -apple-system,system-ui,sans-serif;
    letter-spacing:.1em; text-transform:uppercase; cursor:pointer; backdrop-filter:blur(6px);
  }
  .btn.active { background:#27a8c9; color:#04151c; border-color:#7ce7ff; }
  .btn:active { transform:scale(0.97); }
  #sceneSelect {
    background:rgba(9,23,31,0.86); color:#e8f6fb; border:1px solid rgba(94,210,240,0.35);
    padding:6px 8px; border-radius:4px; font-size:12px; font-weight:600;
  }
`;
document.head.appendChild(style);

const label = document.getElementById('label');

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.00;
renderer.shadowMap.enabled = false;
renderer.localClippingEnabled = true;
const cutPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 999);
let cutawayActive = true;
let activeElev = 0;
function applyCutaway(on) {
  cutawayActive = !!on;
  cutPlane.constant = cutawayActive ? (activeElev + 1.05) : 999;
}
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111a21);
scene.fog = new THREE.Fog(0x111a21, 42, 95);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.45;

const isPortrait = () => window.innerWidth / window.innerHeight < 0.85;
const camera = new THREE.PerspectiveCamera(isPortrait() ? 54 : 44, window.innerWidth / window.innerHeight, 0.08, 140);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.495;
controls.minDistance = 1.1;
controls.maxDistance = 58;

// Simple flat lighting, shared by all interiors; no shadows
const hemi = new THREE.HemisphereLight(0xe6e2da, 0xa89f90, 0.72);
scene.add(hemi);
const ambient = new THREE.AmbientLight(0xe6e2da, 0.38);
scene.add(ambient);

// Dynamic 1.5m XCOM 2 tactical grid overlay
const gridGroup = new THREE.Group();
scene.add(gridGroup);

function rebuildGrid(tilesX = 8, tilesZ = 16, tile = 1.5, originX = -6.0, originZ = -12.0, elev = 0.0) {
  while (gridGroup.children.length) gridGroup.remove(gridGroup.children[0]);
  const maxX = originX + tilesX * tile;
  const maxZ = originZ + tilesZ * tile;
  const pts = [];
  for (let i = 0; i <= tilesX; i++) {
    const x = originX + i * tile;
    pts.push(x, 0.012, originZ, x, 0.012, maxZ);
  }
  for (let j = 0; j <= tilesZ; j++) {
    const z = originZ + j * tile;
    pts.push(originX, 0.012, z, maxX, 0.012, z);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const mat = new THREE.LineBasicMaterial({ color: 0x4ad4f4, transparent: true, opacity: 0.28 });
  gridGroup.add(new THREE.LineSegments(geo, mat));

  const tickMat = new THREE.MeshBasicMaterial({ color: 0x4ad4f4, transparent: true, opacity: 0.36, side: THREE.DoubleSide });
  const ringGeo = new THREE.RingGeometry(0.05, 0.08, 4);
  ringGeo.rotateX(-Math.PI / 2);
  for (let i = 1; i < tilesX; i++) {
    for (let j = 1; j < tilesZ; j++) {
      const m = new THREE.Mesh(ringGeo, tickMat);
      m.position.set(originX + i * tile, 0.014, originZ + j * tile);
      gridGroup.add(m);
    }
  }
  gridGroup.position.y = elev;
}
rebuildGrid();

// Live Mechanic Soldier reference (1.70m)
const soldierGroup = new THREE.Group();
soldierGroup.visible = false;
scene.add(soldierGroup);
let soldierPromise = null;
let soldierMesh = null;
let soldierMinY = 0;
let soldierScale = 1;
let soldierPos = [-1.0, 0, 4.5];
let soldierRotY = -0.5;

function applySoldierTransform() {
  if (!soldierMesh) return;
  soldierMesh.position.set(soldierPos[0], -soldierMinY * soldierScale + soldierPos[1], soldierPos[2]);
  soldierMesh.rotation.y = soldierRotY;
}

function loadLiveSoldier() {
  if (soldierPromise) return soldierPromise;
  soldierPromise = (async () => {
    try {
      const mAsset = manifest.assets && manifest.assets.mechanic;
      const tAsset = manifest.assets && manifest.assets.mechanicTex;
      if (!mAsset || !tAsset) return;
      const [mr, tr] = await Promise.all([get(mAsset.path, false), get(tAsset.path, false)]);
      if (!mr || !tr) return;
      const [mBuf, tBuf] = await Promise.all([mr.res.arrayBuffer(), tr.res.arrayBuffer()]);
      const ds = new DecompressionStream('gzip');
      const raw = new Uint8Array(await new Response(new Blob([mBuf]).stream().pipeThrough(ds)).arrayBuffer());
      const dv = new DataView(raw.buffer);
      const n = dv.getUint32(0, true);
      const indexCount = dv.getUint32(4, true);
      const solid = dv.getUint32(8, true);

      const block = new ArrayBuffer(n * 52);
      const v = new Float32Array(block);
      const u = new Uint8Array(block);
      const idx = new Uint32Array(indexCount);

      if (solid === 2) {
        for (let j = 0; j < 52; j++) for (let i = 0; i < n; i++) u[i * 52 + j] = raw[12 + n * j + i];
        idx.set(new Uint32Array(raw.buffer, 12 + n * 52, indexCount));
      } else {
        let cursor = 12;
        function columns(out, count, width, bytes, stride, base, mult = 1) {
          for (let j = 0; j < width; j++) {
            let value = 0;
            for (let i = 0, p = base + j; i < count; i++, p += stride) {
              const k = cursor + i;
              if (bytes === 1) value = (value + raw[k]) & 255;
              else if (bytes === 2) value = (value + raw[k] + (raw[k + count] << 8)) & 65535;
              else value = (value + raw[k] + (raw[k + count] << 8) + (raw[k + count * 2] << 16) + (raw[k + count * 3] << 24)) | 0;
              out[p] = (mult < 0 ? (value << 16 >> 16) : value) * Math.abs(mult);
            }
            cursor += count * bytes;
          }
        }
        columns(v, n, 3, 2, 13, 0, -1 / 16000);
        columns(v, n, 3, 2, 13, 3, -1 / 4095);
        columns(v, n, 2, 2, 13, 6, 1 / 65535);
        columns(u, n, 4, 1, 52, 32);
        columns(v, n, 4, 2, 13, 9, 1 / 4095);
        if (solid) cursor += n * 3;
        columns(idx, indexCount / 3, 3, 4, 3, 0);
      }

      const positions = new Float32Array(n * 3);
      const normals = new Float32Array(n * 3);
      const uvs = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) {
        const b = i * 13;
        positions[i*3] = v[b]; positions[i*3+1] = v[b+1]; positions[i*3+2] = v[b+2];
        const nl = Math.hypot(v[b+3], v[b+4], v[b+5]) || 1;
        normals[i*3] = v[b+3]/nl; normals[i*3+1] = v[b+4]/nl; normals[i*3+2] = v[b+5]/nl;
        uvs[i*2] = v[b+6]; uvs[i*2+1] = v[b+7];
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geo.setIndex(new THREE.BufferAttribute(idx, 1));
      geo.computeBoundingBox();
      const bb = geo.boundingBox;
      const rawH = bb.max.y - bb.min.y;
      soldierScale = rawH > 0.01 ? 1.70 / rawH : 1.0;
      soldierMinY = bb.min.y;

      const blob = new Blob([tBuf], { type: 'image/jpeg' });
      const texUrl = URL.createObjectURL(blob);
      const tex = await new THREE.TextureLoader().loadAsync(texUrl);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.flipY = false;
      URL.revokeObjectURL(texUrl);

      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, metalness: 0.04 });
      soldierMesh = new THREE.Mesh(geo, mat);
      soldierMesh.scale.setScalar(soldierScale);
      applySoldierTransform();
      soldierGroup.add(soldierMesh);
      window.__SOLDIER_READY__ = true;
    } catch (e) {
      console.warn('Live soldier decode error:', e);
    }
  })();
  return soldierPromise;
}

const PRESETS = {
  tactical: { pos: [-14.0, 26.5, 19.5], target: [0.0, 0.2, -0.5] },
};

let sceneLevels = [];
let activeLevelId = 'first';
let levelGroups = new Map();
let baseMetaText = '';

function setPreset(name) {
  const p = PRESETS[name] || PRESETS.tactical;
  applyCutaway(name === 'tactical');
  camera.fov = isPortrait() ? 54 : 44;
  camera.updateProjectionMatrix();
  camera.position.set(...p.pos);
  controls.target.set(...p.target);
  controls.update();
  document.querySelectorAll('[data-preset]').forEach(b => b.classList.toggle('active', b.dataset.preset === name));
}

function setLevel(levelId, moveCamera = true) {
  if (!sceneLevels.length) return;
  const lv = sceneLevels.find(l => l.id === levelId) || sceneLevels[0];
  activeLevelId = lv.id;
  for (const [id, grp] of levelGroups.entries()) {
    grp.visible = (id === 'both' || id === activeLevelId);
  }
  activeElev = lv.elevation || 0;
  gridGroup.position.y = activeElev;
  if (cutawayActive) cutPlane.constant = activeElev + 1.05;
  if (lv.soldier) {
    soldierPos = lv.soldier.pos;
    soldierRotY = lv.soldier.rotY || 0;
    applySoldierTransform();
  }
  if (lv.tactical) {
    PRESETS.tactical = lv.tactical;
    if (moveCamera) setPreset('tactical');
  }
  const btn = document.getElementById('btnLevel');
  if (btn) {
    btn.textContent = lv.short === 'B' ? '1F / [B]' : '[1F] / B';
    btn.classList.toggle('active', lv.id === 'basement');
  }
  const metaEl = document.getElementById('roomMeta');
  if (metaEl && baseMetaText) {
    metaEl.textContent = `${lv.name} · ${baseMetaText}`;
  }
}

window.__setPreset = setPreset;
window.__setLevel = setLevel;
window.__setCutaway = applyCutaway;
window.__setToggles = async ({ grid, soldier }) => {
  if (typeof grid === 'boolean') { gridGroup.visible = grid; document.getElementById('btnGrid')?.classList.toggle('active', grid); }
  if (typeof soldier === 'boolean') {
    if (soldier) await loadLiveSoldier();
    soldierGroup.visible = soldier;
    document.getElementById('btnSoldier')?.classList.toggle('active', soldier);
  }
};

// HUD (Tactical, 1F/B level switch, Grid 1.5m, Soldier)
const hudTop = document.createElement('div');
hudTop.className = 'hud-top';
hudTop.innerHTML = `
  <div class="title-card">
    <div class="eyebrow">XCOM INTERIORS · 1.5M GRID</div>
    <div class="room-name" id="roomName">${currentScene ? currentScene.name : 'Interior'}</div>
    <div class="room-meta" id="roomMeta">Loading…</div>
  </div>
`;
document.body.appendChild(hudTop);

const hudBottom = document.createElement('div');
hudBottom.className = 'hud-bottom';
hudBottom.innerHTML = `
  <div class="btn-row">
    <button class="btn active" data-preset="tactical">Tactical</button>
    ${scenes.length > 1 ? '<button class="btn" id="btnHouse">House</button>' : ''}
    <button class="btn" id="btnLevel" style="display:none">[1F] / B</button>
  </div>
  <div class="btn-row">
    <button class="btn active" id="btnGrid">Grid 1.5m</button>
    <button class="btn" id="btnSoldier">Soldier</button>
  </div>
`;
document.body.appendChild(hudBottom);

hudBottom.querySelectorAll('[data-preset]').forEach(btn => {
  btn.addEventListener('click', () => setPreset(btn.dataset.preset));
});
document.getElementById('btnLevel').addEventListener('click', () => {
  if (sceneLevels.length < 2) return;
  const idx = sceneLevels.findIndex(l => l.id === activeLevelId);
  const next = sceneLevels[(idx + 1) % sceneLevels.length];
  setLevel(next.id, true);
});
document.getElementById('btnGrid').addEventListener('click', e => {
  gridGroup.visible = !gridGroup.visible;
  e.currentTarget.classList.toggle('active', gridGroup.visible);
});
document.getElementById('btnSoldier').addEventListener('click', async e => {
  const btn = e.currentTarget;
  const show = !soldierGroup.visible;
  if (show) await loadLiveSoldier();
  soldierGroup.visible = show;
  btn.classList.toggle('active', show);
});

const house = document.getElementById('btnHouse');
if (house) house.addEventListener('click', () => loadInterior(scenes[(scenes.indexOf(currentScene) + 1) % scenes.length]));

const loader = new GLTFLoader();
const propCache = new Map();
let activeRoot = null;

async function fetchGlb(path) {
  const resObj = await get(path, false);
  if (!resObj) throw new Error('Failed to fetch ' + path);
  const buf = await resObj.res.arrayBuffer();
  const gltf = await loader.parseAsync(buf, '');
  return { scene: gltf.scene, bytes: buf.byteLength };
}

async function getPropTemplate(propId) {
  if (propCache.has(propId)) return propCache.get(propId);
  const entry = library[propId];
  if (!entry) throw new Error('Missing library prop: ' + propId);
  const p = fetchGlb(entry.path);
  propCache.set(propId, p);
  return p;
}

function getLevelGroup(levId) {
  const key = levId || 'both';
  if (!levelGroups.has(key)) {
    const g = new THREE.Group();
    g.name = 'level_' + key;
    activeRoot.add(g);
    levelGroups.set(key, g);
  }
  return levelGroups.get(key);
}

async function loadInterior(entry) {
  if (!entry) return;
  currentScene = entry;
  window.__INTERIOR_READY__ = false;
  if (label) { label.style.display = 'block'; label.textContent = `Loading ${entry.name}…`; }
  if (activeRoot) { scene.remove(activeRoot); activeRoot = null; }
  levelGroups = new Map();
  sceneLevels = [];

  try {
    activeRoot = new THREE.Group();
    let totalBytes = 0;
    let tiles = entry.tiles || [8, 16];
    let tileMeters = entry.tileMeters || 1.5;

    if (entry.path.endsWith('.json')) {
      const resObj = await get(entry.path, false);
      if (!resObj) throw new Error('Failed to fetch layout ' + entry.path);
      const layout = await resObj.res.json();
      tiles = layout.tiles || tiles;
      tileMeters = layout.tileMeters || tileMeters;
      const origin = layout.gridOrigin || [-tiles[0]*tileMeters/2, -tiles[1]*tileMeters/2];
      rebuildGrid(tiles[0], tiles[1], tileMeters, origin[0], origin[1], 0);
      if (layout.camera) {
        for (const [k, v] of Object.entries(layout.camera)) PRESETS[k] = v;
      }
      if (layout.soldier) {
        soldierPos = layout.soldier.pos;
        soldierRotY = layout.soldier.rotY || 0;
        applySoldierTransform();
      }
      sceneLevels = layout.levels || [];
      const btnLevel = document.getElementById('btnLevel');
      if (btnLevel) btnLevel.style.display = sceneLevels.length > 1 ? '' : 'none';

      const shells = layout.shells || [];
      const props = layout.props || [];
      const uniquePropIds = [...new Set(props.map(p => p.id))];
      const [loadedShells, loadedProps] = await Promise.all([
        Promise.all(shells.map(s => fetchGlb(s.path).then(r => ({ spec: s, ...r })))),
        Promise.all(uniquePropIds.map(id => getPropTemplate(id).then(r => ({ id, ...r }))))
      ]);

      const tmplMap = new Map();
      for (const lp of loadedProps) {
        tmplMap.set(lp.id, lp.scene);
        totalBytes += lp.bytes;
      }
      const shellBounds = new Map();
      const applyClip = (obj) => {
        if (!obj.isMesh || !obj.material) return;
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        const next = mats.map(m => { const c = m.clone(); c.clippingPlanes = [cutPlane]; return c; });
        obj.material = Array.isArray(obj.material) ? next : next[0];
      };
      for (const ls of loadedShells) {
        totalBytes += ls.bytes;
        const g = ls.scene;
        if (ls.spec.pos) g.position.set(...ls.spec.pos);
        if (ls.spec.rotY) g.rotation.y = ls.spec.rotY;
        const extNames = new Set();
        g.traverse(obj => {
          if (!obj.isMesh || !obj.material) return;
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          if (mats.some(m => m && m.name === 'WallExt')) {
            extNames.add(obj.name);
            applyClip(obj);
          }
        });
        g.traverse(obj => {
          if (!obj.isMesh || !obj.name.endsWith('_cap')) return;
          if (extNames.has(obj.name.slice(0, -4))) applyClip(obj);
        });
        g.updateMatrixWorld(true);
        const bb = new THREE.Box3().setFromObject(g);
        shellBounds.set(ls.spec.level || 'both', bb);
        getLevelGroup(ls.spec.level).add(g);
      }
      for (const inst of props) {
        const tmpl = tmplMap.get(inst.id);
        if (!tmpl) continue;
        const clone = tmpl.clone(true);
        const pid = String(inst.id);
        let clipProp = pid === 'arch_window' || pid === 'arch_door_front' || pid === 'arch_door_garage' || pid === 'arch_door_sliding';
        if (!clipProp && pid.startsWith('arch_door') && inst.pos) {
          const bb = shellBounds.get(inst.level || 'both');
          if (bb) {
            const [px, , pz] = inst.pos;
            if (Math.abs(px - bb.min.x) < 0.35 || Math.abs(px - bb.max.x) < 0.35 || Math.abs(pz - bb.min.z) < 0.35 || Math.abs(pz - bb.max.z) < 0.35) clipProp = true;
          }
        }
        if (String(inst.id).startsWith('arch_door')) {
          clone.traverse(obj => {
            if (!obj.isMesh || !obj.material) return;
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            const tinted = mats.map(m => {
              const c = m.clone();
              if (c.color) c.color.setRGB(0.72, 0.74, 0.78);
              c.onBeforeCompile = (shader) => {
                shader.fragmentShader = shader.fragmentShader.replace(
                  '#include <map_fragment>',
                  `#include <map_fragment>
{
  float g = dot(diffuseColor.rgb, vec3(0.30, 0.50, 0.20));
  diffuseColor.rgb = mix(vec3(g), vec3(0.55, 0.52, 0.47), 0.42);
}`
                );
              };
              return c;
            });
            obj.material = Array.isArray(obj.material) ? tinted : tinted[0];
          });
        }
        if (clipProp) clone.traverse(applyClip);
        if (inst.pos) clone.position.set(...inst.pos);
        if (inst.rot) clone.rotation.set(...inst.rot);
        if (typeof inst.scale === 'number') clone.scale.setScalar(inst.scale);
        else if (Array.isArray(inst.scale)) clone.scale.set(...inst.scale);
        getLevelGroup(inst.level).add(clone);
      }
    } else {
      rebuildGrid(tiles[0], tiles[1], tileMeters, -3.0, -3.0, 0);
      const r = await fetchGlb(entry.path);
      totalBytes = r.bytes;
      activeRoot.add(r.scene);
    }

    scene.add(activeRoot);
    const wm = (tiles[0] * tileMeters).toFixed(1);
    const hm = (tiles[1] * tileMeters).toFixed(1);
    baseMetaText = `${tiles[0]}×${tiles[1]} tiles (${wm}×${hm} m) · ${(totalBytes/1048576).toFixed(2)} MB`;
    document.getElementById('roomName').textContent = entry.name;
    document.getElementById('roomMeta').textContent = baseMetaText;
    if (label) label.style.display = 'none';
    if (sceneLevels.length) {
      setLevel(sceneLevels[0].id, true);
    } else {
      setPreset('tactical');
    }
    window.__INTERIOR_READY__ = true;
  } catch (e) {
    console.error(e);
    if (label) label.textContent = 'Load error: ' + e.message;
  }
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.fov = isPortrait() ? 54 : 44;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();
loadInterior(currentScene);
