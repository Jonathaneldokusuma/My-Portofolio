/* Hero "relic" stage: a monochrome 3D model with halo, shards, particles and
   numbered callouts. Loads model.glb if present, otherwise a built-in placeholder. */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const stage = document.querySelector(".relic-stage");
const canvas = document.getElementById("relic");
const svg = document.getElementById("relicLines");
const labelHost = document.getElementById("relicLabels");
if (stage && canvas) init();

function init() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const motionOn = () =>
    document.documentElement.dataset.motion !== "off" && !reduce.matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0.15, 7);

  scene.add(new THREE.AmbientLight(0xffffff, 0.25));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(3, 5, 5);
  const rim = new THREE.DirectionalLight(0xdfe6ff, 3.2);
  rim.position.set(-4, 2, -4);
  const under = new THREE.DirectionalLight(0x6f86ff, 0.6);
  under.position.set(0, -4, 2);
  scene.add(key, rim, under);

  const root = new THREE.Group(); // positioned per layout
  const pivot = new THREE.Group(); // user rotation
  const modelGroup = new THREE.Group();
  root.add(pivot);
  pivot.add(modelGroup);
  scene.add(root);

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe9ebee, roughness: 0.62, metalness: 0.08 });
  const edgeMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 });
  const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  /* ---- halo ---- */
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.011, 8, 96), whiteMat);
  halo.rotation.x = Math.PI / 2.25;
  halo.position.y = 1.15;
  root.add(halo);

  /* ---- shards (wing fans) ---- */
  const shards = [];
  const shardMat = new THREE.MeshStandardMaterial({
    color: 0xd9dde3, roughness: 0.4, metalness: 0.15, side: THREE.DoubleSide,
    transparent: true, opacity: 0.85,
  });
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const len = 0.38 + i * 0.09;
      const geo = new THREE.BufferGeometry();
      // slim tapered blade
      const v = new Float32Array([0, 0, 0, len, 0.025, 0, len * 0.9, -0.012, 0, 0, -0.04, 0]);
      geo.setAttribute("position", new THREE.BufferAttribute(v, 3));
      geo.setIndex([0, 1, 2, 0, 2, 3]);
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, shardMat);
      const base = new THREE.Vector3(side * (0.75 + i * 0.04), 0.5 - i * 0.2, -0.5 - i * 0.04);
      m.position.copy(base);
      m.rotation.set(0, side < 0 ? Math.PI : 0, (side < 0 ? -1 : 1) * (0.35 - i * 0.16) * side);
      m.userData = { base, side, i, phase: Math.random() * 6.28 };
      root.add(m);
      shards.push(m);
    }
  }

  /* ---- particles + streaks ---- */
  const P = 700;
  const pPos = new Float32Array(P * 3), pSeed = [];
  for (let i = 0; i < P; i++) {
    const a = Math.random() * 6.28, r = 0.4 + Math.random() * 2.2;
    pSeed.push({ a, r, y: (Math.random() - 0.5) * 3.4, s: 0.2 + Math.random() * 0.8 });
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const points = new THREE.Points(pGeo, new THREE.PointsMaterial({
    color: 0xffffff, size: 0.012, transparent: true, opacity: 0.7, sizeAttenuation: true,
  }));
  root.add(points);

  const S = 70, sPos = new Float32Array(S * 6);
  for (let i = 0; i < S; i++) {
    const a = Math.random() * 6.28, r = 0.5 + Math.random() * 1.8, y = (Math.random() - 0.5) * 3;
    const len = 0.05 + Math.random() * 0.18;
    const x = Math.cos(a) * r, z = Math.sin(a) * r * 0.5;
    sPos.set([x, y, z, x * (1 + len), y + len * 0.4, z], i * 6);
  }
  const sGeo = new THREE.BufferGeometry();
  sGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
  const streaks = new THREE.LineSegments(sGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }));
  root.add(streaks);

  /* ---- callouts ---- */
  const WORDS = ["REACT", "FLUTTER", "LARAVEL", "NODE.JS", "FIREBASE", "FIGMA", "TYPESCRIPT", "SOCKET.IO", "TAILWIND", "DART", "REST", "VITE", "GIT"];
  const COUNT = WORDS.length;
  const NS = "http://www.w3.org/2000/svg";
  const lines = [], dots = [], labels = [];
  for (let i = 0; i < COUNT; i++) {
    const l = document.createElementNS(NS, "line");
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("r", "2");
    svg.append(l, c);
    lines.push(l);
    dots.push(c);
    const lab = document.createElement("span");
    lab.className = "relic-label";
    lab.innerHTML = `<b>${i + 1}</b><small>${WORDS[i]}</small>`;
    labelHost.append(lab);
    labels.push(lab);
  }
  let anchors = [];

  function sampleAnchors(obj) {
    const pts = [];
    obj.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(modelGroup.matrixWorld).invert();
    obj.traverse((o) => {
      if (!o.isMesh) return;
      const pos = o.geometry.attributes.position;
      const step = Math.max(1, Math.floor(pos.count / 400));
      for (let i = 0; i < pos.count; i += step) {
        pts.push(new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv));
      }
    });
    if (!pts.length) return [];
    // farthest-point sampling for well-spread anchors
    const chosen = [pts[Math.floor(pts.length / 2)]];
    const dist = pts.map((p) => p.distanceToSquared(chosen[0]));
    while (chosen.length < COUNT) {
      let bi = 0;
      for (let i = 1; i < pts.length; i++) if (dist[i] > dist[bi]) bi = i;
      chosen.push(pts[bi]);
      for (let i = 0; i < pts.length; i++) dist[i] = Math.min(dist[i], pts[i].distanceToSquared(pts[bi]));
    }
    return chosen;
  }

  /* ---- model ---- */
  // Some models ship as exploded views: drop any part that floats fully above
  // the rest so it rests back on the parts beneath it.
  function seatFloatingParts(obj) {
    obj.updateMatrixWorld(true);
    const parts = [];
    obj.traverse((o) => o.isMesh && parts.push({ o, box: new THREE.Box3().setFromObject(o) }));
    if (parts.length < 3) return;
    const all = new THREE.Box3().setFromObject(obj);
    const gap = (all.max.y - all.min.y) * 0.04;
    for (const p of parts) {
      const others = parts.filter((q) => q !== p);
      const below = others.filter((q) =>
        q.box.max.x > p.box.min.x && q.box.min.x < p.box.max.x &&
        q.box.max.z > p.box.min.z && q.box.min.z < p.box.max.z);
      if (!below.length) continue;
      const top = Math.max(...below.map((q) => q.box.max.y));
      if (p.box.min.y - top > gap) {
        const dy = top - p.box.min.y - gap * 0.08;
        const wp = p.o.getWorldPosition(new THREE.Vector3());
        wp.y += dy;
        p.o.position.copy(p.o.parent.worldToLocal(wp));
        p.o.updateMatrixWorld(true);
        p.box.setFromObject(p.o);
      }
    }
  }

  function setModel(obj) {
    // The Vityaz ships with an exploded dust cover (pp19dc) that duplicates the
    // receiver top (pp19b.002) 0.2 units above it; drop it so nothing floats.
    const extras = [];
    obj.traverse((o) => o.isMesh && /pp19dc/i.test(o.name) && extras.push(o));
    extras.forEach((o) => o.parent.remove(o));
    seatFloatingParts(obj);
    modelGroup.clear();
    obj.traverse((o) => {
      if (o.isMesh) {
        o.material = stoneMat;
        o.castShadow = false;
        if (o.geometry.attributes.position.count < 120000) {
          o.add(new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 28), edgeMat));
        }
      }
    });
    const box = new THREE.Box3().setFromObject(obj);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = 2.7 / Math.max(size.x, size.y, size.z);
    const wrap = new THREE.Group();
    obj.position.sub(center);
    wrap.add(obj);
    wrap.scale.setScalar(scale);
    modelGroup.add(wrap);
    // a gun reads best long-side horizontal
    if (size.z > size.x * 1.2) wrap.rotation.y = Math.PI / 2;
    anchors = sampleAnchors(modelGroup);
  }

  function placeholder() {
    const g = new THREE.Group();
    const add = (geo, x, y, z, rz = 0, rx = 0) => {
      const m = new THREE.Mesh(geo, stoneMat);
      m.position.set(x, y, z);
      m.rotation.z = rz;
      m.rotation.x = rx;
      g.add(m);
    };
    add(new THREE.BoxGeometry(1.5, 0.34, 0.24), 0, 0, 0); // receiver
    add(new THREE.CylinderGeometry(0.055, 0.055, 1.5, 16), 1.45, 0.05, 0, Math.PI / 2); // barrel
    add(new THREE.CylinderGeometry(0.09, 0.09, 0.22, 16), 2.2, 0.05, 0, Math.PI / 2); // muzzle
    add(new THREE.BoxGeometry(0.9, 0.2, 0.2), 1.05, -0.12, 0); // handguard
    add(new THREE.BoxGeometry(0.85, 0.3, 0.18), -1.1, -0.1, 0, 0.12); // stock
    add(new THREE.BoxGeometry(0.2, 0.5, 0.18), -0.45, -0.38, 0, -0.32); // grip
    add(new THREE.BoxGeometry(0.2, 0.55, 0.16), 0.25, -0.42, 0, 0.18); // magazine
    add(new THREE.CylinderGeometry(0.08, 0.08, 0.75, 16), 0.1, 0.3, 0, Math.PI / 2); // scope
    add(new THREE.TorusGeometry(0.1, 0.02, 8, 24), -0.3, 0.3, 0, 0, Math.PI / 2);
    add(new THREE.TorusGeometry(0.1, 0.02, 8, 24), 0.5, 0.3, 0, 0, Math.PI / 2);
    return g;
  }

  setModel(placeholder());
  stage.dataset.model = "placeholder";
  new GLTFLoader().load(
    "model.glb",
    (gltf) => {
      setModel(gltf.scene);
      stage.dataset.model = "loaded";
    },
    undefined,
    () => {}, // no model.glb yet: keep the placeholder
  );

  /* ---- angel wings behind the model (wings.glb) ---- */
  const wingRoot = new THREE.Group();
  const wingL = new THREE.Group(), wingR = new THREE.Group();
  wingRoot.add(wingL, wingR);
  wingRoot.position.set(0, 0.25, -0.7);
  root.add(wingRoot);
  const wingEdge = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12 });
  new GLTFLoader().load(
    "wings.glb",
    (gltf) => {
      const obj = gltf.scene;
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const scale = 3.7 / Math.max(size.x, size.y);
      obj.updateMatrixWorld(true);
      const meshes = [];
      obj.traverse((o) => o.isMesh && meshes.push(o));
      for (const m of meshes) {
        const geo = m.geometry.clone().applyMatrix4(m.matrixWorld);
        geo.translate(-center.x, -center.y, -center.z);
        geo.scale(scale, scale, scale);
        geo.computeBoundingBox();
        const mx = (geo.boundingBox.min.x + geo.boundingBox.max.x) / 2;
        const mesh = new THREE.Mesh(geo, stoneMat);
        mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 40), wingEdge));
        (mx < 0 ? wingL : wingR).add(mesh);
      }
      // if the model is one merged mesh, flapping is skipped but it still shows
      shards.forEach((s) => (s.visible = false));
      stage.dataset.wings = "loaded";
    },
    undefined,
    () => {}, // keep the shard fans if wings.glb is missing
  );

  /* ---- layout ---- */
  let W = 0, H = 0, narrow = false;
  function resize() {
    const r = stage.getBoundingClientRect();
    W = r.width;
    H = r.height;
    narrow = W < 900;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    root.position.set(narrow ? 0 : 1.15, narrow ? 0.85 : 0.15, 0);
    root.scale.setScalar(narrow ? 0.62 : 1);
  }
  new ResizeObserver(resize).observe(stage);
  resize();

  /* ---- interaction ---- */
  let yaw = 0.5, pitch = 0, vel = 0, dragging = false, lastX = 0, lastY = 0, moved = 0;
  let burst = 0, hoverX = 0, hoverY = 0;
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    stage.classList.add("is-dragging");
  });
  canvas.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    hoverX = (e.clientX - r.left) / r.width - 0.5;
    hoverY = (e.clientY - r.top) / r.height - 0.5;
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    yaw += dx * 0.008;
    pitch = Math.max(-0.7, Math.min(0.7, pitch + dy * 0.005));
    vel = dx * 0.0015;
    moved += Math.abs(dx) + Math.abs(dy);
    lastX = e.clientX;
    lastY = e.clientY;
  });
  const end = () => {
    if (dragging && moved < 6) shatter();
    dragging = false;
    stage.classList.remove("is-dragging");
  };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", () => { dragging = false; stage.classList.remove("is-dragging"); });
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") yaw -= 0.2;
    else if (e.key === "ArrowRight") yaw += 0.2;
    else if (e.key === "Enter" || e.key === " ") shatter();
    else return;
    e.preventDefault();
  });
  // PV-style jump cut: snap to a new angle with a small burst
  window.addEventListener("relic:cut", () => {
    yaw += 0.9 + Math.random() * 2.2;
    pitch = (Math.random() - 0.5) * 0.6;
    vel = 0;
    burst = Math.max(burst, 0.35);
  });
  function shatter() {
    burst = 1;
    stage.classList.remove("is-shattering");
    void stage.offsetWidth;
    stage.classList.add("is-shattering");
  }

  /* ---- loop ---- */
  let visible = true;
  new IntersectionObserver((e) => (visible = e[0].isIntersecting)).observe(stage);
  const v = new THREE.Vector3(), centerV = new THREE.Vector3();
  const clock = new THREE.Clock();

  /* ---- cinema mode: scripted camera shots for the intro cutscene ---- */
  let wasCine = false;
  const look = new THREE.Vector3();
  const ease = (x) => x * x * (3 - 2 * x);
  function direct(c, t) {
    if (!wasCine) {
      wasCine = true;
      const r = canvas.getBoundingClientRect();
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
    }
    root.position.set(0, 0, 0);
    root.scale.setScalar(1);
    const p = ease(Math.min(1, Math.max(0, c.p)));
    let fov = 34;
    if (c.shot === 1) {
      // macro dolly along the barrel
      pivot.rotation.set(0.05, 0, -0.04);
      camera.position.set(-1.7 + p * 3.2, 0.12 + p * 0.1, 1.25 - p * 0.15);
      look.set(-1.2 + p * 3, 0, 0);
      burst = 0;
      fov = 30;
    } else if (c.shot === 2) {
      // low angle push up to halo, wings opening
      pivot.rotation.set(0, 0.25 - p * 0.25, 0);
      camera.position.set(0.3 - p * 0.3, -1.6 + p * 0.9, 4.4 - p * 0.8);
      look.set(0, 0.55 + p * 0.25, 0);
      burst = 0.15 + p * 0.45;
      fov = 38;
    } else if (c.shot === 3) {
      // slow wide orbit
      const a = -0.7 + p * 1.3;
      pivot.rotation.set(0, 0, -0.08);
      camera.position.set(Math.sin(a) * 6.2, 0.35 + Math.sin(t * 0.6) * 0.05, Math.cos(a) * 6.2);
      look.set(0, 0.2, 0);
      burst = 0.2;
      fov = 34;
    } else {
      // hold on a hero frame
      pivot.rotation.set(0, 0.5 + p * 0.3, -0.1);
      camera.position.set(0, 0.2, 6.4 - p * 0.6);
      look.set(0, 0.15, 0);
    }
    // portrait phones: pull the camera back so the shot isn't cropped
    if (camera.aspect < 1) {
      const k = Math.min(2.2, 1 / camera.aspect) * 0.85;
      camera.position.sub(look).multiplyScalar(k).add(look);
    }
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(look);
  }

  function frame() {
    requestAnimationFrame(frame);
    const cine = window.relicCine;
    if ((!visible && !(cine && cine.on)) || document.hidden) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const live = motionOn();

    if (!dragging) {
      yaw += vel + (live ? dt * 0.18 : 0);
      vel *= 0.93;
      pitch *= 0.97;
    }
    burst *= 0.955;
    const scrollTilt = Math.min(1, scrollY / Math.max(1, H)) * 0.5;
    pivot.rotation.set(pitch + scrollTilt + (live ? hoverY * 0.15 : 0), yaw, live ? -0.12 + Math.sin(t * 0.5) * 0.03 : -0.12);
    modelGroup.position.y = live ? Math.sin(t * 0.8) * 0.05 : 0;
    // jitter + spread on shatter
    modelGroup.position.x = (Math.random() - 0.5) * burst * 0.08;
    halo.position.y = 1.15 + (live ? Math.sin(t * 0.8) * 0.05 : 0) + burst * 0.5;
    halo.rotation.z = t * 0.3;
    halo.scale.setScalar(1 + burst * 0.6);

    for (const s of shards) {
      const { base, side, i, phase } = s.userData;
      const f = live ? Math.sin(t * 0.9 + phase) * 0.03 : 0;
      s.position.set(
        base.x + side * (burst * (1.4 + i * 0.25)),
        base.y + f + burst * (0.3 - i * 0.12),
        base.z - burst * 0.6,
      );
      s.rotation.x = burst * (i % 2 ? 0.9 : -0.9);
    }

    // wings: slow flap, follow the model a little, spread wide on shatter
    const flap = (live ? Math.sin(t * 1.1) * 0.12 : 0) + burst * 0.7;
    wingL.rotation.y = flap;
    wingR.rotation.y = -flap;
    wingRoot.rotation.y = Math.sin(yaw) * 0.12;
    wingRoot.position.y = 0.25 + (live ? Math.sin(t * 0.8) * 0.06 : 0) + burst * 0.2;
    wingRoot.scale.setScalar(1 + burst * 0.15);

    for (let i = 0; i < P; i++) {
      const s = pSeed[i];
      if (live) {
        s.y += dt * 0.08 * s.s;
        if (s.y > 1.8) s.y = -1.8;
        s.a += dt * 0.05 * s.s;
      }
      const r = s.r * (1 + burst * 1.4);
      pPos[i * 3] = Math.cos(s.a) * r;
      pPos[i * 3 + 1] = s.y;
      pPos[i * 3 + 2] = Math.sin(s.a) * r * 0.5;
    }
    pGeo.attributes.position.needsUpdate = true;
    streaks.rotation.y = live ? t * 0.04 : 0;
    streaks.scale.setScalar(1 + burst);

    if (cine && cine.on) {
      direct(cine, t);
      renderer.render(scene, camera);
      return;
    } else if (wasCine) {
      wasCine = false;
      camera.position.set(0, 0.15, 7);
      camera.lookAt(0, 0, 0);
      resize();
    }
    renderer.render(scene, camera);

    /* callouts: project anchors to screen and fan labels around the model */
    modelGroup.updateMatrixWorld();
    centerV.set(0, 0, 0).applyMatrix4(modelGroup.matrixWorld).project(camera);
    const cx = (centerV.x * 0.5 + 0.5) * W, cy = (-centerV.y * 0.5 + 0.5) * H;
    const rx = Math.min(W * (narrow ? 0.44 : 0.3), 460), ry = Math.min(H * (narrow ? 0.26 : 0.36), 320);
    for (let i = 0; i < COUNT; i++) {
      const a = anchors[i];
      if (!a) continue;
      v.copy(a).applyMatrix4(modelGroup.matrixWorld).project(camera);
      const ax = (v.x * 0.5 + 0.5) * W, ay = (-v.y * 0.5 + 0.5) * H;
      // left/right fans like a numbered diagram
      const side = i % 2 ? -1 : 1;
      const k = Math.floor(i / 2) / Math.ceil(COUNT / 2 - 1);
      const ang = -1.1 + k * 2.2;
      const spread = 1 + burst * 0.25;
      const lx = cx + side * Math.cos(ang) * rx * spread;
      const ly = cy + Math.sin(ang) * ry * spread;
      lines[i].setAttribute("x1", ax.toFixed(1));
      lines[i].setAttribute("y1", ay.toFixed(1));
      lines[i].setAttribute("x2", lx.toFixed(1));
      lines[i].setAttribute("y2", ly.toFixed(1));
      dots[i].setAttribute("cx", ax.toFixed(1));
      dots[i].setAttribute("cy", ay.toFixed(1));
      labels[i].style.transform = `translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px)`;
      labels[i].classList.toggle("left", side < 0);
    }
  }
  frame();
}
