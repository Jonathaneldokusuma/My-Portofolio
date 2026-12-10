/* Original interactive point-cloud models, projected with Canvas 2D. */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const N = 3600,
    TAU = Math.PI * 2;
  let seed = 1937;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  function line(out, a, b, steps = 30) {
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      out.push(a.map((v, k) => v + (b[k] - v) * t));
    }
  }
  function path(out, coords, depth = 0) {
    for (let i = 1; i < coords.length; i++)
      line(out, [...coords[i - 1], depth], [...coords[i], depth]);
  }
  function box(out, c, w, h, d) {
    const v = [];
    for (const x of [-1, 1])
      for (const y of [-1, 1])
        for (const z of [-1, 1])
          v.push([c[0] + (x * w) / 2, c[1] + (y * h) / 2, c[2] + (z * d) / 2]);
    for (let a = 0; a < 8; a++)
      for (let b = a + 1; b < 8; b++)
        if ([0, 1, 2].filter((k) => v[a][k] !== v[b][k]).length === 1)
          line(out, v[a], v[b]);
  }
  function ring(out, r, y = 0, tilt = 0, offset = 0) {
    for (let i = 0; i < 240; i++) {
      const t = (i / 240) * TAU;
      out.push([
        Math.cos(t) * r,
        Math.sin(t) * r * Math.sin(tilt) + y,
        Math.sin(t) * r * Math.cos(tilt) + offset,
      ]);
    }
  }
  function normalize(points) {
    const result = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const p = points[Math.floor((i * points.length) / N)];
      for (let k = 0; k < 3; k++)
        result[i * 3 + k] = p[k] + (rand() - 0.5) * 0.009;
    }
    return result;
  }
  const raw = {
    identity: [],
    web: [],
    mobile: [],
    systems: [],
    design: [],
    experiments: [],
  };
  for (const z of [-0.07, 0.07]) {
    path(
      raw.identity,
      [
        [0, -0.95],
        [0.87, 0.7],
        [-0.87, 0.7],
        [0, -0.95],
      ],
      z,
    );
    path(
      raw.identity,
      [
        [-0.57, -0.34],
        [-0.27, -0.34],
        [-0.27, 0.2],
        [-0.33, 0.3],
        [-0.47, 0.3],
        [-0.56, 0.22],
        [-0.56, 0.13],
      ],
      z,
    );
    path(
      raw.identity,
      [
        [0.07, -0.34],
        [-0.1, -0.34],
        [-0.1, 0.3],
        [0.07, 0.3],
      ],
      z,
    );
    path(
      raw.identity,
      [
        [-0.1, -0.02],
        [0.05, -0.02],
      ],
      z,
    );
    path(
      raw.identity,
      [
        [0.23, -0.34],
        [0.23, 0.3],
      ],
      z,
    );
    path(
      raw.identity,
      [
        [0.52, -0.34],
        [0.24, -0.02],
        [0.54, 0.3],
      ],
      z,
    );
    for (let i = 0; i < 5; i++)
      path(
        raw.identity,
        [
          [-0.55 + i * 0.03, 0.42 + i * 0.045],
          [0.55 - i * 0.03, 0.42 + i * 0.045],
        ],
        z,
      );
  }
  box(raw.web, [0, 0, 0], 1.6, 1.05, 0.26);
  path(
    raw.web,
    [
      [-0.8, -0.34],
      [0.8, -0.34],
    ],
    -0.13,
  );
  for (let i = 0; i < 3; i++)
    box(raw.web, [-0.48 + i * 0.48, 0.05, -0.17], 0.33, 0.48, 0.06);
  for (let i = 0; i < 3; i++)
    path(
      raw.web,
      [
        [-0.7 + i * 0.13, -0.43],
        [-0.66 + i * 0.13, -0.43],
      ],
      -0.15,
    );
  box(raw.mobile, [0, 0, 0], 0.77, 1.65, 0.22);
  box(raw.mobile, [0, -0.02, -0.13], 0.62, 1.3, 0.03);
  path(
    raw.mobile,
    [
      [-0.13, -0.68],
      [0.13, -0.68],
    ],
    -0.16,
  );
  ring(raw.mobile, 0.055, 0.71, Math.PI / 2, -0.14);
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 3; j++)
      box(
        raw.mobile,
        [-0.16 + i * 0.32, -0.35 + j * 0.34, -0.18],
        0.21,
        0.22,
        0.035,
      );
  for (let i = 0; i < 9; i++)
    ring(
      raw.systems,
      0.78 * Math.sin(((i + 1) / 10) * Math.PI),
      -0.78 * Math.cos(((i + 1) / 10) * Math.PI),
    );
  const nodes = [
    [0, -0.85, 0],
    [0.8, 0.4, 0.3],
    [-0.8, 0.4, 0.3],
    [0, 0.4, -0.8],
  ];
  for (const n of nodes) {
    box(raw.systems, n, 0.19, 0.19, 0.19);
    line(raw.systems, [0, 0, 0], n, 50);
  }
  box(raw.systems, [0, 0, 0], 0.35, 0.35, 0.35);
  const diamond = [
    [0, -0.95, 0],
    [0.8, 0, 0],
    [0, 0, 0.65],
    [-0.8, 0, 0],
    [0, 0, -0.65],
    [0, 0.95, 0],
  ];
  for (const a of [0, 5])
    for (const b of [1, 2, 3, 4]) line(raw.design, diamond[a], diamond[b], 45);
  for (const [a, b] of [
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 1],
  ])
    line(raw.design, diamond[a], diamond[b], 40);
  box(raw.design, [0, 0, 0], 0.44, 0.44, 0.44);
  for (let i = 0; i < 4; i++) ring(raw.experiments, 0.85, 0, 0.45 + i * 0.8);
  for (let i = 0; i < 6; i++)
    ring(
      raw.experiments,
      0.3 * Math.sin(((i + 1) / 7) * Math.PI),
      -0.3 * Math.cos(((i + 1) / 7) * Math.PI),
    );
  const models = Object.fromEntries(
    Object.entries(raw).map(([key, p]) => [key, normalize(p)]),
  );
  const noise = Array.from({ length: N }, () => ({
    x: rand() * 2 - 1,
    y: rand() * 2 - 1,
    z: rand() * 2 - 1,
    phase: rand() * TAU,
  }));
  /* Identity = Jonathan's face as a point cloud, sampled from the profile photo.
     Points concentrate on edges (glasses, eyes, nose, lips, hair) with a rounded depth. */
  (function buildFace() {
    const img = new Image();
    img.onload = () => {
      const S = 170;
      const cv = document.createElement("canvas");
      cv.width = cv.height = S;
      const cx2 = cv.getContext("2d", { willReadFrequently: true });
      // face crop of the 1080x1080 photo
      cx2.drawImage(img, 400, 170, 640, 660, 0, 0, S, S);
      const px = cx2.getImageData(0, 0, S, S).data;
      const L = new Float32Array(S * S);
      for (let i = 0; i < S * S; i++)
        L[i] = (0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]) / 255;
      const W = new Float32Array(S * S);
      let total = 0;
      for (let y = 1; y < S - 1; y++)
        for (let x = 1; x < S - 1; x++) {
          const i = y * S + x;
          const gx = L[i + 1 - S] + 2 * L[i + 1] + L[i + 1 + S] - L[i - 1 - S] - 2 * L[i - 1] - L[i - 1 + S];
          const gy = L[i + S - 1] + 2 * L[i + S] + L[i + S + 1] - L[i - S - 1] - 2 * L[i - S] - L[i - S + 1];
          const edge = Math.hypot(gx, gy);
          // elliptical head mask, soft border
          const dx = (x / S - 0.52) / 0.46, dy = (y / S - 0.5) / 0.53;
          const m = Math.max(0, 1 - Math.pow(dx * dx + dy * dy, 2));
          const e = Math.max(0, edge - 0.18);
          const w = (e * e * 6 + (L[i] < 0.28 ? 0.05 : 0) + 0.004) * m;
          W[i] = w;
          total += w;
        }
      const cum = new Float32Array(S * S);
      for (let i = 0, acc = 0; i < S * S; i++) cum[i] = acc += W[i];
      const out = new Float32Array(N * 3);
      for (let n = 0; n < N; n++) {
        const r = rand() * total;
        let lo = 0, hi = cum.length - 1;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (cum[mid] < r) lo = mid + 1;
          else hi = mid;
        }
        const i = lo;
        const x = i % S, y = Math.floor(i / S);
        const u = x / S - 0.5, v = y / S - 0.5;
        const rr = (u / 0.5) ** 2 + (v / 0.55) ** 2;
        const bulge = Math.sqrt(Math.max(0, 1 - rr));
        out[n * 3] = u * 1.75 + (rand() - 0.5) * 0.008;
        out[n * 3 + 1] = v * 1.85 + (rand() - 0.5) * 0.008;
        out[n * 3 + 2] = -bulge * 0.42 - (1 - L[i]) * 0.05;
      }
      models.identity = out;
      for (const s of scenes)
        if (s.mode === "identity") {
          s.target = models.identity;
          s.morphing = true;
          s.dirty = true;
        }
    };
    img.src = "625253408_18076463060623770_8708857957329127322_n.jpg";
  })();
  let ambient = !reduce.matches;
  const scenes = [];
  function notify(scene) {
    scene.host.querySelector(".holo-state").textContent =
      scene.mode.toUpperCase() +
      " / " +
      Math.round(scene.zoom * 100) +
      "%" +
      (scene.dragging ? " / DRAGGING" : "");
    scene.canvas.dataset.rotation = scene.yaw.toFixed(2);
    scene.canvas.dataset.zoom = scene.zoom.toFixed(2);
    scene.canvas.dataset.model = scene.mode;
    scene.dirty = true;
  }
  function reset(scene) {
    scene.yaw = scene.pitch = 0;
    scene.velocity = 0;
    scene.zoom = 1;
    scene.burst = 0;
    notify(scene);
  }
  function autoControl(scene) {
    const b = scene.host.querySelector("[data-holo-action=auto]");
    b.textContent = scene.auto ? "ROTATE ON" : "ROTATE OFF";
    b.setAttribute("aria-pressed", String(scene.auto));
    b.setAttribute(
      "aria-label",
      scene.auto ? "Pause hologram rotation" : "Resume hologram rotation",
    );
  }
  document.querySelectorAll(".hologram-canvas").forEach((canvas) => {
    const host = canvas.closest(".hologram"),
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const scene = {
      canvas,
      host,
      ctx,
      w: 0,
      h: 0,
      visible: false,
      positions: new Float32Array(models.identity),
      target: models.identity,
      mode: "identity",
      yaw: 0,
      pitch: 0,
      velocity: 0,
      zoom: 1,
      auto: true,
      burst: 0,
      dragging: false,
      morphing: false,
      dirty: true,
      lastX: 0,
      lastY: 0,
      moved: 0,
      // brush / ripple state: per-particle screen offsets that spring back
      ox: new Float32Array(N),
      oy: new Float32Array(N),
      hover: false,
      hx: 0,
      hy: 0,
      hvx: 0,
      hvy: 0,
      waves: [],
      settling: false,
      downAt: 0,
    };
    scenes.push(scene);
    new ResizeObserver(() => {
      const r = canvas.getBoundingClientRect(),
        dpr = Math.min(devicePixelRatio || 1, 1.5);
      scene.w = r.width;
      scene.h = r.height;
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene.dirty = true;
    }).observe(canvas);
    new IntersectionObserver(
      (entries) => {
        scene.visible = entries[0].isIntersecting;
        scene.dirty = true;
      },
      { rootMargin: "50px" },
    ).observe(canvas);
    canvas.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      scene.dragging = true;
      scene.lastX = e.clientX;
      scene.lastY = e.clientY;
      scene.moved = 0;
      scene.velocity = 0;
      scene.downAt = performance.now();
      canvas.setPointerCapture(e.pointerId);
      canvas.focus({ preventScroll: true });
      host.classList.add("is-dragging");
      notify(scene);
    });
    const local = (e) => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    canvas.addEventListener("pointermove", (e) => {
      if (!scene.dragging) {
        // Brush: hovering sweeps the particle dust aside.
        if (e.pointerType === "touch") return;
        const [x, y] = local(e);
        scene.hvx = x - scene.hx;
        scene.hvy = y - scene.hy;
        scene.hx = x;
        scene.hy = y;
        scene.hover = true;
        scene.dirty = true;
        return;
      }
      const dx = e.clientX - scene.lastX,
        dy = e.clientY - scene.lastY;
      scene.yaw += dx * 0.009;
      scene.pitch = Math.max(-1.3, Math.min(1.3, scene.pitch + dy * 0.008));
      scene.velocity = dx * 0.002;
      scene.moved += Math.abs(dx) + Math.abs(dy);
      scene.lastX = e.clientX;
      scene.lastY = e.clientY;
      notify(scene);
    });
    const end = () => {
      scene.dragging = false;
      host.classList.remove("is-dragging");
      notify(scene);
    };
    canvas.addEventListener("pointerup", (e) => {
      if (scene.dragging && scene.moved < 6) {
        const [x, y] = local(e);
        if (performance.now() - scene.downAt > 450) {
          // Hold and release: the whole projection bursts into dust and reforms.
          scene.burst = 1;
          scene.waves.push({ x, y, t: performance.now(), big: true });
        } else {
          // Tap: a ripple runs through the particles.
          scene.waves.push({ x, y, t: performance.now(), big: false });
        }
      }
      end();
    });
    canvas.addEventListener("pointerleave", () => {
      scene.hover = false;
      scene.dirty = true;
    });
    canvas.addEventListener("pointercancel", end);
    canvas.addEventListener("lostpointercapture", end);
    canvas.addEventListener("dblclick", () => reset(scene));
    function zoom(amount) {
      scene.zoom = Math.max(0.65, Math.min(1.65, scene.zoom + amount));
      notify(scene);
    }
    canvas.addEventListener(
      "wheel",
      (e) => {
        if (document.activeElement !== canvas) return;
        e.preventDefault();
        zoom(e.deltaY < 0 ? 0.08 : -0.08);
      },
      { passive: false },
    );
    canvas.addEventListener("keydown", (e) => {
      let handled = true;
      switch (e.key) {
        case "ArrowLeft":
          scene.yaw -= 0.15;
          break;
        case "ArrowRight":
          scene.yaw += 0.15;
          break;
        case "ArrowUp":
          scene.pitch -= 0.12;
          break;
        case "ArrowDown":
          scene.pitch += 0.12;
          break;
        case "+":
        case "=":
          zoom(0.1);
          break;
        case "-":
          zoom(-0.1);
          break;
        case "r":
        case "R":
          reset(scene);
          break;
        case " ":
          scene.auto = !scene.auto;
          autoControl(scene);
          break;
        case "Enter":
          scene.burst = 1;
          break;
        default:
          handled = false;
      }
      if (handled) {
        e.preventDefault();
        notify(scene);
      }
    });
    host.querySelectorAll("[data-holo-action]").forEach((button) =>
      button.addEventListener("click", () => {
        switch (button.dataset.holoAction) {
          case "zoom-in":
            zoom(0.15);
            break;
          case "zoom-out":
            zoom(-0.15);
            break;
          case "reset":
            reset(scene);
            break;
          case "pulse":
            scene.burst = 1;
            break;
          case "auto":
            scene.auto = !scene.auto;
            autoControl(scene);
            break;
        }
        notify(scene);
      }),
    );
    notify(scene);
  });
  const topicData = [
    {
      key: "identity",
      title: "THE DEVELOPER",
      description:
        "Jonathan Eldo Kusuma. Third-year Informatics student, web and mobile developer, and curious interface designer. My JEK mark is the starting point for this little universe.",
      tags: ["Informatics", "Semarang", "Open to internships"],
      href: "#about",
    },
    {
      key: "web",
      title: "WEB SYSTEMS",
      description:
        "I connect thoughtful interfaces with useful application logic. Tungku Studio brings React, a Laravel API, and Firebase together for music studio bookings and management.",
      tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      href: "#projects",
    },
    {
      key: "mobile",
      title: "MOBILE EXPERIENCES",
      description:
        "Building applications across screens with Flutter and Dart. TOMAS connects customers and service providers, while NSD explores donation and assistance workflows.",
      tags: ["Flutter", "Dart", "Android", "API Integration"],
      href: "#projects",
    },
    {
      key: "systems",
      title: "CONNECTED SYSTEMS",
      description:
        "The logic behind the interface: APIs, authentication, role-based workflows, and realtime updates. My projects explore Laravel, Express, Firebase, and Socket.IO.",
      tags: ["Laravel", "Node.js", "REST APIs", "Firebase"],
      href: "#projects",
    },
    {
      key: "design",
      title: "DESIGN & INTERACTION",
      description:
        "Structure, hierarchy, and feedback turn a screen into an experience. I use Figma to explore interfaces and bring those ideas into responsive, interactive web layouts.",
      tags: ["Figma", "UI Design", "Prototyping", "Responsive Layouts"],
      href: "#skills",
    },
    {
      key: "experiments",
      title: "STAYING CURIOUS",
      description:
        "Experiments are where I learn. Browser extensions, transcription tools, probability simulators, and particle scenes let me try new ideas and understand how things work.",
      tags: ["NoBet", "SummarizeVid", "Vid2ASCII", "Terraforge"],
      href: "#projects",
    },
  ];
  let selected = 0;
  const $ = (id) => document.getElementById(id);
  function choose(index, focus = false) {
    selected = (index + topicData.length) % topicData.length;
    const data = topicData[selected];
    $("worldTopics").hidden = true;
    document.querySelector(".world-heading").hidden = true;
    $("worldDetail").hidden = false;
    $("worldIndex").textContent =
      String(selected + 1).padStart(2, "0") + " / 06";
    $("worldTitle").textContent = data.title;
    $("worldDescription").textContent = data.description;
    $("worldLink").href = data.href;
    $("worldTags").replaceChildren(
      ...data.tags.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      }),
    );
    document
      .querySelectorAll("[data-world]")
      .forEach((b) =>
        b.setAttribute("aria-expanded", String(b.dataset.world === data.key)),
      );
    const scene = scenes.find((s) => s.host.classList.contains("lab-hologram"));
    if (scene) {
      scene.mode = data.key;
      scene.target = models[data.key];
      scene.morphing = true;
      scene.burst = reduce.matches ? 0 : 0.25;
      scene.host.querySelector("[data-holo-label]").textContent =
        "JEK / " + data.title;
      notify(scene);
    }
    if (ambient)
      $("worldDetail").animate(
        [
          { opacity: 0, transform: "translateX(-15px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 400, easing: "cubic-bezier(.2,.8,.2,1)" },
      );
    if (focus) {
      $("worldTitle").tabIndex = -1;
      $("worldTitle").focus({ preventScroll: true });
    }
  }
  document
    .querySelectorAll("[data-world]")
    .forEach((b, i) => b.addEventListener("click", () => choose(i, true)));
  $("worldPrev").addEventListener("click", () => choose(selected - 1));
  $("worldNext").addEventListener("click", () => choose(selected + 1));
  $("worldBack").addEventListener("click", () => {
    $("worldTopics").hidden = false;
    document
      .querySelectorAll("[data-world]")
      .forEach((button) => button.setAttribute("aria-expanded", "false"));
    document.querySelector(".world-heading").hidden = false;
    $("worldDetail").hidden = true;
    document
      .querySelectorAll("[data-world]")
      [selected].focus({ preventScroll: true });
  });
  function draw(s, t, dt) {
    const { ctx, w, h } = s;
    if (!w || !h) return;
    const moving = ambient && !reduce.matches;
    if (moving && !s.dragging) {
      s.yaw += s.auto ? dt * 0.00013 : 0;
      s.yaw += s.velocity;
      s.velocity *= 0.94;
    }
    s.burst *= reduce.matches || !ambient ? 0 : 0.93;
    let max = 0;
    for (let i = 0; i < s.positions.length; i++) {
      const d = s.target[i] - s.positions[i];
      s.positions[i] += d * (reduce.matches || !ambient ? 1 : 0.085);
      max = Math.max(max, Math.abs(d));
    }
    s.morphing = max > 0.003;
    ctx.clearRect(0, 0, w, h);
    const unit = Math.min(w, h) * 0.36 * s.zoom,
      cx = w / 2,
      cy = h * 0.48;
    ctx.globalCompositeOperation = "source-over";
    ctx.lineWidth = 0.65;
    ctx.strokeStyle = "rgba(161,161,161,.1)";
    const grid = Math.max(40, unit * 0.4);
    for (let x = cx % grid; x < w; x += grid) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = cy % grid; y < h; y += grid) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(
        cx,
        cy + unit * 0.9,
        unit * (1.08 + i * 0.12),
        unit * (0.12 + i * 0.03),
        -0.08,
        0,
        TAU,
      );
      ctx.strokeStyle = `rgba(157,157,157,${0.27 - i * 0.06})`;
      ctx.stroke();
    }
    const ca = Math.cos(s.yaw),
      sa = Math.sin(s.yaw),
      cp = Math.cos(s.pitch - 0.06),
      sp = Math.sin(s.pitch - 0.06),
      scan = moving ? ((t * 0.00024) % 2.3) - 1.15 : 0;
    s.waves = s.waves.filter((w) => t - w.t < (w.big ? 1400 : 1000));
    const R = Math.max(46, unit * 0.32),
      speed = Math.min(30, Math.hypot(s.hvx, s.hvy));
    s.hvx *= 0.6;
    s.hvy *= 0.6;
    let unsettled = 0;
    for (const w of s.waves) {
      const age = t - w.t,
        r = age * (w.big ? 0.7 : 0.45);
      ctx.beginPath();
      ctx.arc(w.x, w.y, r, 0, TAU);
      ctx.strokeStyle = `rgba(186,186,186,${0.35 * (1 - age / (w.big ? 1400 : 1000))})`;
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "lighter";
    // halo: a tilted ring of orbiting motes above the model
    const hr = unit * 0.55, hy = cy - unit * 1.02, spin = (moving ? t : 0) * 0.0006;
    for (let k = 0; k < 90; k++) {
      const a = (k / 90) * TAU + spin, z = Math.sin(a);
      ctx.fillStyle = `rgba(200,215,255,${0.25 + (z + 1) * 0.3})`;
      ctx.fillRect(cx + Math.cos(a + s.yaw) * hr, hy + z * hr * 0.16, 1.6, 1.6);
    }
    for (let i = 0; i < N; i++) {
      const n = noise[i],
        p = i * 3;
      const x0 = s.positions[p] + n.x * s.burst * 0.85,
        y0 = s.positions[p + 1] + n.y * s.burst * 0.85,
        z0 = s.positions[p + 2] + n.z * s.burst * 0.85;
      const x = x0 * ca + z0 * sa,
        z = -x0 * sa + z0 * ca,
        y = y0 * cp - z * sp,
        depth = y0 * sp + z * cp,
        perspective = 3.4 / (3.4 + depth),
        band = Math.max(0, 1 - Math.abs(y - scan) * 12);
      const sx = cx + x * unit * perspective,
        sy = cy + y * unit * perspective;
      let ox = s.ox[i],
        oy = s.oy[i];
      if (s.hover) {
        const dx = sx + ox - s.hx,
          dy = sy + oy - s.hy,
          d = Math.hypot(dx, dy) || 1;
        if (d < R) {
          const f = (1 - d / R) * (2.2 + speed * 0.35);
          ox += (dx / d) * f + s.hvx * 0.08 * (1 - d / R);
          oy += (dy / d) * f + s.hvy * 0.08 * (1 - d / R);
        }
      }
      for (const w of s.waves) {
        const age = t - w.t,
          life = w.big ? 1400 : 1000,
          r = age * (w.big ? 0.7 : 0.45),
          dx = sx - w.x,
          dy = sy - w.y,
          d = Math.hypot(dx, dy) || 1,
          gap = Math.abs(d - r);
        if (gap < 22) {
          const f = (1 - gap / 22) * (w.big ? 9 : 5) * (1 - age / life);
          ox += (dx / d) * f;
          oy += (dy / d) * f;
        }
      }
      // Spring back toward the true shape.
      ox *= 0.9;
      oy *= 0.9;
      s.ox[i] = ox;
      s.oy[i] = oy;
      const disp = Math.abs(ox) + Math.abs(oy);
      if (disp > 0.15) unsettled++;
      const near = Math.max(0, Math.min(1, 0.5 - depth * 0.45)),
        flick = 0.85 + 0.15 * Math.sin(t * 0.004 + n.phase * 9);
      ctx.fillStyle =
        disp > 3
          ? `rgba(150,180,255,${Math.min(1, 0.55 + disp * 0.04)})`
          : band > 0.15
            ? `rgba(120,160,255,${0.7 + band * 0.3})`
            : `rgba(235,240,255,${(0.25 + near * 0.7) * flick})`;
      const size =
        (band > 0.1 || disp > 3 ? 2 : 0.9 + near * 1.1) * perspective;
      ctx.fillRect(sx + ox, sy + oy, size, size);
      if (near > 0.82 && (i & 7) === 0) {
        ctx.fillStyle = "rgba(140,170,255,.08)";
        ctx.fillRect(sx + ox - 2.5, sy + oy - 2.5, size + 5, size + 5);
      }
    }
    ctx.globalCompositeOperation = "source-over";
    s.settling = unsettled > 0;
    if (s.hover) {
      ctx.beginPath();
      ctx.arc(s.hx, s.hy, R, 0, TAU);
      ctx.strokeStyle = "rgba(186,186,186,.12)";
      ctx.setLineDash([3, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    for (let i = 0; i < 40; i++) {
      const n = noise[i];
      ctx.fillStyle = "rgba(204,204,204,.35)";
      ctx.fillRect(
        cx +
          n.x * unit * 1.5 +
          Math.sin((moving ? t : 0) * 0.0002 + n.phase) * 5,
        cy + n.y * unit * 1.4,
        1,
        1,
      );
    }
    s.dirty = false;
  }
  document.addEventListener("portfolio:motion", (event) => {
    ambient = event.detail.enabled;
    scenes.forEach((s) => (s.dirty = true));
  });
  reduce.addEventListener("change", () =>
    scenes.forEach((s) => (s.dirty = true)),
  );
  let previous = 0;
  function frame(time) {
    requestAnimationFrame(frame);
    if (document.hidden || time - previous < 22) return;
    const dt = Math.min(time - previous, 50);
    previous = time;
    for (const s of scenes)
      if (
        s.visible &&
        (s.dirty ||
          s.morphing ||
          s.burst > 0.002 ||
          s.hover ||
          s.settling ||
          s.waves.length ||
          (ambient && !reduce.matches))
      )
        draw(s, time, dt);
  }
  requestAnimationFrame(frame);
})();
