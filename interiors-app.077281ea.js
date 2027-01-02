import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const { manifest, get } = window.__XCOM_INTERIORS__;
const interiors = manifest.interiors;
const scenes = interiors.scenes || [];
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

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111a21);
scene.fog = new THREE.Fog(0x111a21, 18, 40);

// Rich PBR RoomEnvironment IBL so scanned normals, brushed stainless steel & bevels shine!
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.85;

const isPortrait = () => window.innerWidth / window.innerHeight < 0.85;
const camera = new THREE.PerspectiveCamera(isPortrait() ? 56 : 44, window.innerWidth / window.innerHeight, 0.08, 80);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.495;
controls.minDistance = 1.1;
controls.maxDistance = 22;

// Grounded overcast daylight + crisp 2048px soft directional shadows
const hemi = new THREE.HemisphereLight(0xd9eaf5, 0x3f372d, 0.60);
scene.add(hemi);

const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.75);
keyLight.position.set(-4.2, 7.8, 5.2);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 1.0;
keyLight.shadow.camera.far = 20.0;
keyLight.shadow.camera.left = -4.5;
keyLight.shadow.camera.right = 4.5;
keyLight.shadow.camera.top = 4.5;
keyLight.shadow.camera.bottom = -4.5;
keyLight.shadow.bias = -0.0004;
keyLight.shadow.normalBias = 0.015;
keyLight.shadow.radius = 2.5;
scene.add(keyLight);

const bounceLight = new THREE.DirectionalLight(0x9bc4dc, 0.48);
bounceLight.position.set(4.5, 3.6, -3.5);
scene.add(bounceLight);

// 1.5m XCOM 2 tactical grid overlay (4x4 tiles = 6.0m x 6.0m)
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
  const mat = new THREE.LineBasicMaterial({ color: 0x4ad4f4, transparent: true, opacity: 0.52 });
  gridGroup.add(new THREE.LineSegments(geo, mat));
  const tickMat = new THREE.MeshBasicMaterial({ color: 0x4ad4f4, transparent: true, opacity: 0.36, side: THREE.DoubleSide });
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

// Optional XCOM Cover markers
const coverGroup = new THREE.Group();
coverGroup.visible = false;
{
  const fullMat = new THREE.MeshBasicMaterial({ color: 0x3ad6f5, transparent: true, opacity: 0.88, side: THREE.DoubleSide });
  const halfMat = new THREE.MeshBasicMaterial({ color: 0xf4b942, transparent: true, opacity: 0.88, side: THREE.DoubleSide });
  const addMarker = (x, z, full) => {
    const g = new THREE.PlaneGeometry(0.28, full ? 0.36 : 0.20);
    const m = new THREE.Mesh(g, full ? fullMat : halfMat);
    m.position.set(x, full ? 1.25 : 1.02, z);
    coverGroup.add(m);
  };
  addMarker(2.05, -0.67, true);   // Fridge (Full Cover)
  addMarker(-0.15, 0.35, false);  // Island South side (Half Cover)
  addMarker(-0.15, -1.05, false); // Island North side (Half Cover)
  addMarker(-2.22, -0.65, false); // Overturned barricade table (Half Cover)
  addMarker(2.22, 0.65, false);   // East buffet counter (Half Cover)
}
scene.add(coverGroup);

// Live Mechanic Soldier reference (1.70m, exact part() decoder matching app.76ad6124.js)
const soldierGroup = new THREE.Group();
soldierGroup.visible = false;
scene.add(soldierGroup);
let soldierPromise = null;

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
      const scale = rawH > 0.01 ? 1.70 / rawH : 1.0;

      const blob = new Blob([tBuf], { type: 'image/jpeg' });
      const texUrl = URL.createObjectURL(blob);
      const tex = await new THREE.TextureLoader().loadAsync(texUrl);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.flipY = false;
      URL.revokeObjectURL(texUrl);

      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, metalness: 0.04 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.scale.setScalar(scale);
      mesh.position.set(1.58, -bb.min.y * scale, -0.28);
      mesh.rotation.y = -Math.PI * 0.25;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      soldierGroup.add(mesh);
      window.__SOLDIER_READY__ = true;
    } catch (e) {
      console.warn('Live soldier decode error:', e);
    }
  })();
  return soldierPromise;
}

const PRESETS = {
  tactical: { pos: [-4.4, 8.2, 7.2], target: [0.15, 0.35, -0.15] },
  eye:      { pos: [-2.4, 1.58, 3.45], target: [0.75, 1.08, -1.15] },
  island:   { pos: [-1.15, 1.52, -1.65], target: [1.60, 1.05, -0.55] },
};

function setPreset(name) {
  const p = PRESETS[name] || PRESETS.tactical;
  camera.fov = isPortrait() ? 56 : 44;
  camera.updateProjectionMatrix();
  camera.position.set(...p.pos);
  controls.target.set(...p.target);
  controls.update();
  document.querySelectorAll('[data-preset]').forEach(b => b.classList.toggle('active', b.dataset.preset === name));
}
window.__setPreset = setPreset;
window.__setToggles = async ({ grid, soldier, cover }) => {
  if (typeof grid === 'boolean') { gridGroup.visible = grid; document.getElementById('btnGrid')?.classList.toggle('active', grid); }
  if (typeof soldier === 'boolean') {
    if (soldier) await loadLiveSoldier();
    soldierGroup.visible = soldier;
    document.getElementById('btnSoldier')?.classList.toggle('active', soldier);
  }
  if (typeof cover === 'boolean') { coverGroup.visible = cover; document.getElementById('btnCover')?.classList.toggle('active', cover); }
};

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
  document.getElementById('roomMeta').textContent = `4×4 tiles (6.0×6.0 m) · ${(buf.byteLength/1048576).toFixed(2)} MB`;
  if (label) label.style.display = 'none';
  setPreset('tactical');
  window.__INTERIOR_READY__ = true;
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.fov = isPortrait() ? 56 : 44;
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
