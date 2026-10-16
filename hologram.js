/* Original JEK particle sculpture. Canvas 2D projection; no WebGL dependency. */
(() => {
  "use strict";
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const sample = document.createElement("canvas");
  sample.width = 480;
  sample.height = 480;
  const ink = sample.getContext("2d", { willReadFrequently: true });
  if (!ink) return;
  ink.strokeStyle = "#fff";
  ink.lineCap = "square";
  // Architectural frame around the same J/E/K strokes as the personal logo.
  ink.lineWidth = 3;
  ink.beginPath();
  ink.moveTo(240, 30);
  ink.lineTo(440, 395);
  ink.lineTo(40, 395);
  ink.closePath();
  ink.moveTo(240, 65);
  ink.lineTo(418, 395);
  ink.moveTo(240, 65);
  ink.lineTo(62, 395);
  ink.stroke();
  ink.lineWidth = 10;
  ink.beginPath();
  ink.moveTo(111, 178);
  ink.lineTo(180, 178);
  ink.lineTo(180, 280);
  ink.bezierCurveTo(180, 322, 115, 322, 115, 280);
  ink.moveTo(254, 178);
  ink.lineTo(211, 178);
  ink.lineTo(211, 311);
  ink.lineTo(254, 311);
  ink.moveTo(211, 244);
  ink.lineTo(250, 244);
  ink.moveTo(284, 178);
  ink.lineTo(284, 311);
  ink.moveTo(346, 178);
  ink.lineTo(287, 245);
  ink.lineTo(350, 311);
  ink.stroke();
  ink.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    ink.beginPath();
    ink.moveTo(85 + i * 11, 337 + i * 6);
    ink.lineTo(395 - i * 11, 337 + i * 6);
    ink.stroke();
  }
  const pixels = ink.getImageData(0, 0, 480, 480).data;
  const points = [];
  let seed = 9437;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let y = 0; y < 480; y += 4) {
    for (let x = 0; x < 480; x += 4) {
      if (pixels[(y * 480 + x) * 4 + 3] < 80) continue;
      points.push({
        x: (x - 240) / 240,
        y: (y - 240) / 240,
        z: (random() - 0.5) * 0.17,
        seed: random() * Math.PI * 2,
      });
    }
  }
  const dust = Array.from({ length: 55 }, () => ({
    x: random() * 2 - 1,
    y: random() * 2 - 1,
    z: random(),
    seed: random() * 6.28,
  }));
  const scenes = [...document.querySelectorAll(".hologram-canvas")].map(
    (canvas) => {
      const ctx = canvas.getContext("2d");
      const scene = {
        canvas,
        ctx,
        w: 0,
        h: 0,
        visible: false,
        tx: 0,
        ty: 0,
        x: 0,
        y: 0,
      };
      const resize = () => {
        const bounds = canvas.getBoundingClientRect();
        scene.w = bounds.width;
        scene.h = bounds.height;
        const dpr = Math.min(devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(bounds.width * dpr);
        canvas.height = Math.round(bounds.height * dpr);
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (reducedMotion.matches) draw(scene, 0);
      };
      new ResizeObserver(resize).observe(canvas);
      const visibility = new IntersectionObserver(
        (entries) => {
          scene.visible = entries[0].isIntersecting;
        },
        { rootMargin: "80px" },
      );
      visibility.observe(canvas);
      const host = canvas.closest(".hologram");
      host.addEventListener("pointermove", (event) => {
        const r = host.getBoundingClientRect();
        scene.tx = (event.clientX - r.left) / r.width - 0.5;
        scene.ty = (event.clientY - r.top) / r.height - 0.5;
      });
      host.addEventListener("pointerleave", () => {
        scene.tx = scene.ty = 0;
      });
      return scene;
    },
  );
  function draw(scene, time) {
    const { ctx, w, h } = scene;
    if (!ctx || !w || !h) return;
    const t = reducedMotion.matches ? 0 : time * 0.001;
    scene.x += (scene.tx - scene.x) * 0.045;
    scene.y += (scene.ty - scene.y) * 0.045;
    ctx.clearRect(0, 0, w, h);
    const unit = Math.min(w, h) * 0.42;
    const cx = w / 2,
      cy = h / 2;
    // Calm geometric backdrop and orbital projection plane.
    ctx.strokeStyle = "rgba(113, 186, 205, .08)";
    ctx.lineWidth = 0.7;
    const grid = Math.max(40, unit * 0.34);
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
        cy + unit * 0.76,
        unit * (1.05 + i * 0.12),
        unit * (0.13 + i * 0.025),
        -0.08,
        0,
        Math.PI * 2,
      );
      ctx.strokeStyle = `rgba(41,185,221,${0.24 - i * 0.06})`;
      ctx.stroke();
    }
    const angle = Math.sin(t * 0.25) * 0.26 + scene.x * 0.55;
    const tilt = -0.05 + scene.y * 0.28;
    const scan = ((t * 0.26) % 2.2) - 1.1;
    for (const p of points) {
      const floatingY = p.y + Math.sin(t * 0.7 + p.seed) * 0.006;
      const x = p.x * Math.cos(angle) + p.z * Math.sin(angle);
      const z = -p.x * Math.sin(angle) + p.z * Math.cos(angle);
      const y = floatingY * Math.cos(tilt) - z * Math.sin(tilt);
      const perspective = 2.7 / (2.7 + z);
      const band = Math.max(0, 1 - Math.abs(y - scan) * 11);
      const alpha = 0.7 + (Math.sin(t + p.seed) + 1) * 0.09 + band * 0.1;
      const px = cx + x * unit * perspective;
      const py = cy + y * unit * perspective;
      const size = (band > 0.1 ? 1.9 : 1.3) * perspective;
      ctx.fillStyle =
        band > 0.1 ? `rgba(75,221,255,${alpha})` : `rgba(214,239,244,${alpha})`;
      ctx.fillRect(px, py, size, size);
    }
    // Floating points make the projection feel volumetric, without heavy blur.
    for (const p of dust) {
      const x = cx + p.x * unit * 1.5 + Math.sin(t * 0.2 + p.seed) * 8;
      const y = cy + p.y * unit * 1.3 + Math.cos(t * 0.3 + p.seed) * 7;
      ctx.fillStyle = `rgba(157,222,239,${0.14 + p.z * 0.35})`;
      ctx.fillRect(x, y, 1.2, 1.2);
    }
    if (!reducedMotion.matches) {
      const sy = cy + scan * unit;
      ctx.fillStyle = "rgba(41,185,221,.08)";
      ctx.fillRect(cx - unit, sy, unit * 2, 1);
    }
  }
  let previous = 0;
  function frame(time) {
    requestAnimationFrame(frame);
    if (document.hidden || time - previous < 32) return;
    previous = time;
    for (const scene of scenes) if (scene.visible) draw(scene, time);
  }
  requestAnimationFrame(frame);
})();
