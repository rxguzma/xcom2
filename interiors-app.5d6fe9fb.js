import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const { manifest, get } = window.__XCOM_INTERIORS__;
const interiors = manifest.interiors;
const scenes = interiors.scenes || [];
let currentScene = scenes[0];

// Styles & HUD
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
    backdrop-filter:blur(6px); pointer-events:auto;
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

// Three.js Renderer & Scene
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111a20);
scene.fog = new THREE.Fog(0x111a20, 16, 34);

const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.08, 80);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.495;
controls.minDistance = 1.2;
controls.maxDistance = 18;

// Grounded overcast daylight lighting
const hemi = new THREE.HemisphereLight(0xcfe4f0, 0x3b352c, 0.95);
scene.add(hemi);

const dir = new THREE.DirectionalLight(0xfff4e2, 1.85);
dir.position.set(-4.5, 8.5, 5.0);
dir.castShadow = true;
dir.shadow.mapSize.set(1024, 1024);
dir.shadow.camera.near = 1;
dir.shadow.camera.far = 22;
dir.shadow.camera.left = -5;
dir.shadow.camera.right = 5;
dir.shadow.camera.top = 5;
dir.shadow.camera.bottom = -5;
dir.shadow.bias = -0.0008;
scene.add(dir);

const fill = new THREE.DirectionalLight(0x9ec4d8, 0.55);
fill.position.set(5, 4, -4);
scene.add(fill);

// 1.5m XCOM 2 tactical grid overlay (4x4 tiles = 6.0m x 6.0m, Y slightly above floor)
const gridGroup = new THREE.Group();
{
  const tile = 1.5, half = 3.0;
  const pts = [];
  for (let i = 0; i <= 4; i++) {
    const v = -half + i * tile;
    pts.push(-half, 0.008, v, half, 0.008, v);
    pts.push(v, 0.008, -half, v, 0.008, half);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const mat = new THREE.LineBasicMaterial({ color: 0x4ad4f4, transparent: true, opacity: 0.55 });
  gridGroup.add(new THREE.LineSegments(geo, mat));
  // Subtle tile corner ticks
  const tickMat = new THREE.MeshBasicMaterial({ color: 0x4ad4f4, transparent: true, opacity: 0.35, side: THREE.DoubleSide });
  const ringGeo = new THREE.RingGeometry(0.05, 0.08, 4);
  ringGeo.rotateX(-Math.PI / 2);
  for (let gx = -1.5; gx <= 1.5; gx += 1.5) {
    for (let gz = -1.5; gz <= 1.5; gz += 1.5) {
      const m = new THREE.Mesh(ringGeo, tickMat);
      m.position.set(gx, 0.009, gz);
      gridGroup.add(m);
    }
  }
}
scene.add(gridGroup);

// Optional XCOM Cover markers (Full = cyan tall shield, Half = amber half shield)
const coverGroup = new THREE.Group();
coverGroup.visible = false;
{
  const fullMat = new THREE.MeshBasicMaterial({ color: 0x3ad6f5, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  const halfMat = new THREE.MeshBasicMaterial({ color: 0xf4b942, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  const addMarker = (x, z, full) => {
    const g = new THREE.PlaneGeometry(0.28, full ? 0.36 : 0.20);
    const m = new THREE.Mesh(g, full ? fullMat : halfMat);
    m.position.set(x, full ? 1.15 : 0.96, z);
    m.userData.billboard = true;
    coverGroup.add(m);
  };
  // In glTF Y-up coords: X = Blender X, Z = -Blender Y
  addMarker(2.05, -0.67, true);   // Fridge (Full Cover)
  addMarker(-0.15, 0.35, false);  // Island South side (Half Cover)
  addMarker(-0.15, -1.05, false); // Island North side (Half Cover)
  addMarker(-2.22, -0.65, false); // Overturned barricade table (Half Cover)
  addMarker(2.22, 0.65, false);   // East buffet counter (Half Cover)
}
scene.add(coverGroup);

// Live Mechanic Soldier reference (1.70m, decoded from manifest.assets.mechanic if toggled on!)
const soldierGroup = new THREE.Group();
soldierGroup.visible = false;
scene.add(soldierGroup);
let soldierLoaded = false;

async function loadLiveSoldier() {
  if (soldierLoaded) return;
  soldierLoaded = true;
  try {
    const mAsset = manifest.assets && manifest.assets.mechanic;
    const tAsset = manifest.assets && manifest.assets.mechanicTex;
    if (!mAsset || !tAsset) return;
    const [mr, tr] = await Promise.all([get(mAsset.path, false), get(tAsset.path, false)]);
    if (!mr || !tr) return;
    const [mBuf, tBuf] = await Promise.all([mr.res.arrayBuffer(), tr.res.arrayBuffer()]);
    // Gunzip mechanic.bin using browser DecompressionStream
    const ds = new DecompressionStream('gzip');
    const raw = new Uint8Array(await new Response(new Blob([mBuf]).stream().pipeThrough(ds)).arrayBuffer());
    const dv = new DataView(raw.buffer);
    const n = dv.getUint32(0, true);
    const indexCount = dv.getUint32(4, true);
    const solid = dv.getUint32(8, true);
    const positions = new Float32Array(n * 3);
    const normals = new Float32Array(n * 3);
    const uvs = new Float32Array(n * 2);
    const idx = new Uint32Array(indexCount);

    if (solid === 2) {
      const block = new ArrayBuffer(n * 52);
      const u = new Uint8Array(block);
      const v = new Float32Array(block);
      for (let j = 0; j < 52; j++) for (let i = 0; i < n; i++) u[i * 52 + j] = raw[12 + n * j + i];
      for (let i = 0; i < n; i++) {
        positions[i*3] = v[i*13]; positions[i*3+1] = v[i*13+1]; positions[i*3+2] = v[i*13+2];
        normals[i*3] = v[i*13+3]; normals[i*3+1] = v[i*13+4]; normals[i*3+2] = v[i*13+5];
        uvs[i*2] = v[i*13+6]; uvs[i*2+1] = v[i*13+7];
      }
      idx.set(new Uint32Array(raw.buffer, 12 + n * 52, indexCount));
    } else {
      // Delta-column decoder matching app.76ad6124.js part()
      let cursor = 12;
      const readCols = (out, count, width, bytes, stride, base, mult) => {
        for (let j = 0; j < width; j++) {
          let val = 0;
          for (let i = 0, p = base + j; i < count; i++, p += stride) {
            const k = cursor + i;
            if (bytes === 1) val = (val + raw[k]) & 255;
            else if (bytes === 2) val = (val + raw[k] + (raw[k + count] << 8)) & 65535;
            else val = (val + raw[k] + (raw[k + count] << 8) + (raw[k + count * 2] << 16) + (raw[k + count * 3] << 24)) | 0;
            out[p] = (bytes === 2 ? (val << 16 >> 16) : val) * mult;
          }
          cursor += count * bytes;
        }
      };
      readCols(positions, n, 3, 2, 3, 0, 1 / 10000);
      readCols(normals, n, 3, 2, 3, 0, 1 / 32767);
      readCols(uvs, n, 2, 2, 2, 0, 1 / 65535);
      // Skip joints(4*1) + weights(4*1) + optional colors
      cursor += n * 8;
      if (solid === 1) cursor += n * 3;
      readCols(idx, indexCount, 1, 4, 1, 0, 1);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const rawH = bb.max.y - bb.min.y;
    const scale = rawH > 0.01 ? 1.70 / rawH : 1.0;

    const blob = new Blob([tBuf], { type: 'image/jpeg' });
    const texUrl = URL.createObjectURL(blob);
    const tex = await new THREE.TextureLoader().loadAsync(texUrl);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = false;
    URL.revokeObjectURL(texUrl);

    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, metalness: 0.05 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.scale.setScalar(scale);
    mesh.position.set(1.58, -bb.min.y * scale, -0.28);
    mesh.rotation.y = -Math.PI * 0.75;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    soldierGroup.add(mesh);
  } catch (e) {
    console.warn('Live soldier decode fallback:', e);
    // Clean 1.70m fallback scale capsule if browser lacks DecompressionStream
    const cap = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.22, 1.26, 6, 12),
      new THREE.MeshStandardMaterial({ color: 0xd96b27, roughness: 0.7 })
    );
    cap.position.set(1.58, 0.85, -0.28);
    soldierGroup.add(cap);
  }
}

// Camera presets (in glTF Y-up: X = East, Y = Up, Z = South)
const PRESETS = {
  tactical: { pos: [-3.4, 6.2, 5.4], target: [0.3, 0.4, -0.3] },
  eye:      { pos: [-2.1, 1.55, 2.55], target: [0.95, 1.05, -1.25] },
  island:   { pos: [-0.4, 1.50, -1.55], target: [1.65, 1.05, -0.95] },
};

function setPreset(name) {
  const p = PRESETS[name] || PRESETS.tactical;
  camera.position.set(...p.pos);
  controls.target.set(...p.target);
  controls.update();
  document.querySelectorAll('[data-preset]').forEach(b => b.classList.toggle('active', b.dataset.preset === name));
}
window.__setPreset = setPreset;
window.__setToggles = ({ grid, soldier, cover }) => {
  if (typeof grid === 'boolean') { gridGroup.visible = grid; document.getElementById('btnGrid')?.classList.toggle('active', grid); }
  if (typeof soldier === 'boolean') {
    if (soldier) loadLiveSoldier();
    soldierGroup.visible = soldier;
    document.getElementById('btnSoldier')?.classList.toggle('active', soldier);
  }
  if (typeof cover === 'boolean') { coverGroup.visible = cover; document.getElementById('btnCover')?.classList.toggle('active', cover); }
};

// Build HUD
const hudTop = document.createElement('div');
hudTop.className = 'hud-top';
hudTop.innerHTML = `
  <div class="title-card">
    <div class="eyebrow">XCOM INTERIORS · 1.5M GRID</div>
    <div class="room-name" id="roomName">${currentScene ? currentScene.name : 'Interior'}</div>
    <div class="room-meta" id="roomMeta">4×4 tiles (6.0×6.0 m) · Loading…</div>
  </div>
`;
if (scenes.length > 1) {
  const sel = document.createElement('select');
  sel.id = 'sceneSelect';
  scenes.forEach((s, i) => {
    const o = document.createElement('option');
    o.value = String(i);
    o.textContent = s.name;
    sel.appendChild(o);
  });
  sel.addEventListener('change', () => loadInterior(scenes[Number(sel.value)]));
  hudTop.appendChild(sel);
}
document.body.appendChild(hudTop);

const hudBottom = document.createElement('div');
hudBottom.className = 'hud-bottom';
hudBottom.innerHTML = `
  <div class="btn-row">
    <button class="btn active" data-preset="tactical">Tactical</button>
    <button class="btn" data-preset="eye">Eye Level</button>
    <button class="btn" data-preset="island">Work Aisle</button>
  </div>
  <div class="btn-row">
    <button class="btn active" id="btnGrid">Grid 1.5m</button>
    <button class="btn" id="btnSoldier">Soldier</button>
    <button class="btn" id="btnCover">Cover</button>
  </div>
`;
document.body.appendChild(hudBottom);

hudBottom.querySelectorAll('[data-preset]').forEach(btn => {
  btn.addEventListener('click', () => setPreset(btn.dataset.preset));
});
document.getElementById('btnGrid').addEventListener('click', e => {
  gridGroup.visible = !gridGroup.visible;
  e.currentTarget.classList.toggle('active', gridGroup.visible);
});
document.getElementById('btnSoldier').addEventListener('click', async e => {
  const show = !soldierGroup.visible;
  if (show) await loadLiveSoldier();
  soldierGroup.visible = show;
  e.currentTarget.classList.toggle('active', show);
});
document.getElementById('btnCover').addEventListener('click', e => {
  coverGroup.visible = !coverGroup.visible;
  e.currentTarget.classList.toggle('active', coverGroup.visible);
});

// Load GLB interior
const loader = new GLTFLoader();
let activeRoot = null;

async function loadInterior(entry) {
  if (!entry) return;
  if (label) { label.style.display = 'flex'; label.textContent = 'Loading ' + entry.name + '…'; }
  const resObj = await get(entry.path, false);
  if (!resObj) {
    if (label) label.textContent = 'Failed to fetch ' + entry.path;
    return;
  }
  const buf = await resObj.res.arrayBuffer();
  const gltf = await loader.parseAsync(buf, '');
  if (activeRoot) scene.remove(activeRoot);
  activeRoot = gltf.scene;
  activeRoot.traverse(o => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  scene.add(activeRoot);
  document.getElementById('roomName').textContent = entry.name;
  document.getElementById('roomMeta').textContent = `4×4 tiles (6.0×6.0 m) · ${(buf.byteLength/1024).toFixed(0)} KB`;
  if (label) label.style.display = 'none';
  setPreset('tactical');
  window.__INTERIOR_READY__ = true;
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  if (coverGroup.visible) {
    coverGroup.children.forEach(c => c.quaternion.copy(camera.quaternion));
  }
  renderer.render(scene, camera);
}
animate();
loadInterior(currentScene);
