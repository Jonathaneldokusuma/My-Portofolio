/* PV layer: intro cutscene, looping ambient feathers + halo shards, interaction FX. */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const motionOn = () => document.documentElement.dataset.motion !== "off" && !reduce.matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html) e.innerHTML = html;
    return e;
  };

  /* ---------- brand: new logo ---------- */
  document.querySelectorAll(".brand-mark").forEach((img) => {
    img.src = "jek-logo-sm.webp";
    img.classList.add("logo-img");
    img.removeAttribute("width");
    img.removeAttribute("height");
    img.alt = "JEK";
  });

  /* ---------- intro cutscene ---------- */
  const SUBS = [
    ["Why do we build?", "WHY DO WE BUILD"],
    ["Why does an interface speak?", "SIGNAL / INTERFACE"],
    ["One idea. Many ways to hold it.", "WEB · MOBILE · DESIGN"],
  ];
  let seen = false;
  try { seen = sessionStorage.getItem("pvIntroSeen") === "1"; } catch {}

  function buildIntro(auto) {
    const root = el("div");
    root.id = "pvIntro";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-label", "Intro");
    root.innerHTML = `
      <div class="pv-shutter top"></div><div class="pv-shutter bot"></div>
      <div class="pv-stage">
        <svg class="pv-schema" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <circle cx="800" cy="450" r="300"/><circle cx="800" cy="450" r="190"/>
          <line x1="0" y1="450" x2="1600" y2="450"/><line x1="800" y1="0" x2="800" y2="900"/>
          <path d="M800 450 L1260 160 L1480 160"/><path d="M800 450 L340 720 L120 720"/>
          <path d="M520 260 L1080 640 M1080 260 L520 640"/>
          <text x="1270" y="150">JEK-001 / ORIGIN</text><text x="130" y="740">SEMARANG · ONLINE</text>
        </svg>
        <div class="pv-blue" style="left:0;top:0;width:18%;height:100%"></div>
        <div class="pv-blue" style="right:8%;top:12%;width:9%;height:46%"></div>
        <div class="pv-blue" style="left:30%;bottom:0;width:22%;height:24%"></div>
        <div class="pv-halo"></div><div class="pv-halo r2"></div>
        <div class="pv-streak"></div>
        <img class="pv-logo" src="jek-logo.webp" alt="JEK" />
        <p class="pv-sub"></p>
      </div>
      <div class="pv-gate">
        <small>JONATHAN ELDO KUSUMA — PORTFOLIO / VOL. 01</small>
        <button type="button">▷ ENTER</button>
        <small class="pv-blink">SOUND ON · CLICK OR PRESS ANY KEY</small>
      </div>
      <p class="pv-count">SEQ <b>00</b> / 04</p>
      <button type="button" class="pv-skip">SKIP ›</button>`;
    document.body.append(root);
    document.documentElement.classList.remove("pv-pre");
    document.documentElement.style.overflow = "hidden";
    const $ = (s) => root.querySelector(s);
    let finished = false, started = false;

    function finish() {
      if (finished) return;
      finished = true;
      try { sessionStorage.setItem("pvIntroSeen", "1"); } catch {}
      root.classList.add("open");
      document.documentElement.style.overflow = "";
      document.dispatchEvent(new CustomEvent("pv:introdone"));
      setTimeout(() => root.remove(), 1000);
      window.removeEventListener("keydown", onKey);
    }
    const count = (n) => ($(".pv-count b").textContent = String(n).padStart(2, "0"));
    async function sub(i) {
      const p = $(".pv-sub");
      p.classList.remove("on");
      await wait(220);
      if (finished) return;
      p.innerHTML = `${SUBS[i][0]}<small>${SUBS[i][1]}</small>`;
      p.classList.add("on");
    }
    async function play() {
      if (started) return;
      started = true;
      $(".pv-gate").classList.add("gone");
      // starts the soundtrack (script.js listens for any pointerdown; also nudge it)
      const audio = document.getElementById("backgroundAudio");
      if (audio && audio.paused) audio.play().catch(() => {});
      if (!motionOn()) return finish();
      const blues = root.querySelectorAll(".pv-blue");
      count(1);
      $(".pv-streak").classList.add("go");
      await wait(250);
      $(".pv-logo").classList.add("go");
      root.querySelectorAll(".pv-halo").forEach((h) => h.classList.add("go"));
      await wait(1300);
      if (finished) return;
      count(2);
      sub(0);
      await wait(1700);
      if (finished) return;
      count(3);
      blues.forEach((b, i) => setTimeout(() => { b.classList.remove("flash"); void b.offsetWidth; b.classList.add("flash"); }, i * 120));
      $(".pv-schema").classList.add("on");
      sub(1);
      await wait(1800);
      if (finished) return;
      count(4);
      sub(2);
      await wait(1700);
      if (finished) return;
      blues.forEach((b) => { b.classList.remove("flash"); void b.offsetWidth; b.classList.add("flash"); });
      $(".pv-logo").classList.add("out");
      await wait(380);
      finish();
    }
    const onKey = (e) => {
      if (e.key === "Escape") return finish();
      if (!started) play();
    };
    $(".pv-gate button").addEventListener("click", play);
    root.addEventListener("pointerdown", (e) => { if (!e.target.closest(".pv-skip")) play(); });
    $(".pv-skip").addEventListener("click", () => { play(); finish(); });
    window.addEventListener("keydown", onKey);
    if (auto) play();
  }
  if (!seen) buildIntro(false);
  else document.documentElement.classList.remove("pv-pre");
  // clicking the logo replays the cutscene
  document.querySelectorAll(".brand").forEach((b) =>
    b.addEventListener("click", (e) => {
      if (!document.getElementById("pvIntro") && scrollY < 40) {
        e.preventDefault();
        buildIntro(true);
      }
    }),
  );

  /* ---------- ambient loop: drifting feathers + halo shards ---------- */
  const cv = el("canvas");
  cv.id = "pvAmbient";
  cv.setAttribute("aria-hidden", "true");
  document.body.append(cv);
  const ctx = cv.getContext("2d");
  let W = 0, H = 0, dpr = 1;
  const mouse = { x: -999, y: -999 };
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  addEventListener("resize", size);
  const small = () => W < 700;
  const make = (kind, y) => ({
    kind,
    x: Math.random() * W,
    y: y ?? Math.random() * H,
    s: kind === "f" ? 10 + Math.random() * 16 : 3 + Math.random() * 6,
    vx: (Math.random() - 0.5) * 0.2,
    vy: kind === "f" ? 0.18 + Math.random() * 0.35 : 0.1 + Math.random() * 0.25,
    a: Math.random() * Math.PI * 2,
    va: (Math.random() - 0.5) * 0.01,
    sw: Math.random() * Math.PI * 2,
    o: 0.08 + Math.random() * 0.16,
  });
  const motes = [];
  const fill = () => {
    const nf = small() ? 7 : 16, ns = small() ? 10 : 22;
    motes.length = 0;
    for (let i = 0; i < nf; i++) motes.push(make("f"));
    for (let i = 0; i < ns; i++) motes.push(make("s"));
  };
  fill();
  addEventListener("resize", fill);
  addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  function feather(m) {
    const s = m.s;
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate(m.a);
    ctx.globalAlpha = m.o;
    ctx.strokeStyle = "#dfe6ff";
    ctx.fillStyle = "#dfe6ff";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.quadraticCurveTo(s * 0.42, -s * 0.2, 0.6, s);
    ctx.quadraticCurveTo(-s * 0.38, -s * 0.1, 0, -s);
    ctx.globalAlpha = m.o * 0.5;
    ctx.fill();
    ctx.globalAlpha = m.o * 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(0.6, s * 1.25);
    ctx.stroke();
    ctx.restore();
  }
  function shard(m) {
    const s = m.s;
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate(m.a);
    ctx.globalAlpha = m.o * 1.4;
    ctx.fillStyle = m.s > 6 ? "#2350e0" : "#ffffff";
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(s * 0.5, s * 0.6);
    ctx.lineTo(-s * 0.35, s * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // A slow halo that orbits the viewport edge, like the PV's ring motif.
  function halo(t) {
    const r = Math.min(W, H) * 0.62;
    ctx.save();
    ctx.translate(W * 0.92, H * 0.12);
    ctx.scale(1, 0.32);
    ctx.rotate(t * 0.00005);
    ctx.globalAlpha = 0.09;
    ctx.strokeStyle = "#cdd7ff";
    ctx.setLineDash([2, 10]);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 0.05;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  let last = 0;
  function loop(t) {
    requestAnimationFrame(loop);
    if (document.hidden || !motionOn() || t - last < 30) return;
    const dt = Math.min(3, (t - last) / 16.7);
    last = t;
    ctx.clearRect(0, 0, W, H);
    halo(t);
    for (const m of motes) {
      m.sw += 0.012 * dt;
      m.x += (m.vx + Math.sin(m.sw) * (m.kind === "f" ? 0.45 : 0.15)) * dt;
      m.y += m.vy * dt;
      m.a += (m.va + (m.kind === "f" ? Math.cos(m.sw) * 0.004 : 0)) * dt;
      const dx = m.x - mouse.x, dy = m.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 120 && d > 0) {
        const f = (1 - d / 120) * 2.2;
        m.x += (dx / d) * f;
        m.y += (dy / d) * f;
        m.va += 0.002 * Math.sign(dx);
      }
      m.va *= 0.995;
      if (m.y > H + 30 || m.x < -40 || m.x > W + 40) Object.assign(m, make(m.kind, -30));
      m.kind === "f" ? feather(m) : shard(m);
    }
  }
  requestAnimationFrame(loop);
  document.addEventListener("portfolio:motion", () => ctx.clearRect(0, 0, W, H));

  /* ---------- click: halo ripple + feather burst ---------- */
  addEventListener("pointerdown", (e) => {
    if (!motionOn() || e.target.closest("canvas, input, textarea, #pvIntro")) return;
    for (const c of ["", " b"]) {
      const r = el("i", "pv-ring" + c);
      r.style.left = e.clientX + "px";
      r.style.top = e.clientY + "px";
      document.body.append(r);
      setTimeout(() => r.remove(), 1300);
    }
    for (let i = 0; i < 4; i++) {
      const m = make(i % 2 ? "f" : "s", e.clientY);
      m.x = e.clientX;
      m.vx = (Math.random() - 0.5) * 3;
      m.vy = -1 - Math.random() * 1.5;
      m.o = 0.35;
      motes.push(m);
      setTimeout(() => motes.splice(motes.indexOf(m), 1), 6000);
    }
  });

  /* ---------- reticle cursor with live coordinates ---------- */
  if (fine) {
    const ret = el("div", "", "<i></i><span></span>");
    ret.id = "pvReticle";
    ret.setAttribute("aria-hidden", "true");
    document.body.append(ret);
    const label = ret.querySelector("span");
    addEventListener("pointermove", (e) => {
      ret.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      label.textContent = `X ${String(e.clientX).padStart(4, "0")} · Y ${String(Math.round(e.clientY + scrollY)).padStart(5, "0")}`;
      ret.classList.toggle("hot", !!e.target.closest("a, button, [role=tab], canvas"));
    }, { passive: true });
  }

  /* ---------- 3D tilt + glare on cards ---------- */
  if (fine) {
    document.querySelectorAll(".skill-grid article, .project-visual, .portrait-wrap").forEach((card) => {
      card.classList.add("pv-tilt");
      if (getComputedStyle(card).position === "static") card.style.position = "relative";
      card.append(el("span", "pv-glare"));
      card.addEventListener("pointermove", (e) => {
        if (!motionOn()) return;
        const r = card.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width,
          y = (e.clientY - r.top) / r.height;
        card.style.transform = `perspective(1000px) rotateY(${(x - 0.5) * 7}deg) rotateX(${(0.5 - y) * 7}deg)`;
        card.style.setProperty("--gx", x * 100 + "%");
        card.style.setProperty("--gy", y * 100 + "%");
      });
      card.addEventListener("pointerleave", () => (card.style.transform = ""));
    });
  }

  /* ---------- section headings: blue block wipe on entry ---------- */
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("pv-in");
        io.unobserve(en.target);
      }),
    { threshold: 0.6 },
  );
  document.querySelectorAll(".section h2").forEach((h) => {
    h.classList.add("pv-wipe");
    io.observe(h);
  });
})();
