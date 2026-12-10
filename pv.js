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

  /* ---------- intro: movie cutscene (autoplays, uses the real 3D gun + wings) ---------- */
  const html = document.documentElement;
  let seen = false;
  try { seen = sessionStorage.getItem("pvIntroSeen") === "1"; } catch {}

  function cutscene() {
    if (document.getElementById("pvIntro")) return;
    if (!motionOn()) { html.classList.remove("cine"); return; }
    html.classList.add("cine");
    scrollTo(0, 0);
    const root = el("div");
    root.id = "pvIntro";
    root.setAttribute("aria-label", "Intro cutscene");
    root.innerHTML = `
      <div class="cv-bar top"></div><div class="cv-bar bot"></div>
      <div class="cv-black on"></div>
      <p class="cv-credit">JONATHAN ELDO KUSUMA<small>PRESENTS</small></p>
      <div class="cv-letters"><b style="left:18%;top:30%">J</b><b style="left:46%;top:62%">E</b><b style="left:74%;top:26%">K</b>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="20" y1="36" x2="40" y2="50"/><line x1="48" y1="66" x2="52" y2="52"/><line x1="76" y1="32" x2="60" y2="48"/></svg></div>
      <svg class="cv-schema" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="800" cy="450" r="330"/><circle cx="800" cy="450" r="210"/><line x1="0" y1="450" x2="1600" y2="450"/>
        <line x1="800" y1="0" x2="800" y2="900"/><path d="M800 450 L1240 170 L1480 170 M800 450 L360 730 L120 730"/>
        <text x="1250" y="160">JEK-001 / ORIGIN</text><text x="130" y="750">SEMARANG · 07°S</text></svg>
      <div class="cv-block" style="left:0;top:0;width:22%;height:100%"></div>
      <div class="cv-block" style="right:9%;top:14%;width:10%;height:48%"></div>
      <div class="cv-block" style="left:34%;bottom:0;width:20%;height:30%"></div>
      <div class="cv-white"></div>
      <section class="cv-end"><img src="jek-logo.webp" alt="JEK" /></section>
      <p class="cv-sub"></p>
      <button type="button" class="cv-skip">SKIP ›</button>
      <span class="cv-tc">00:00:00</span>`;
    document.body.append(root);
    html.classList.remove("pv-pre");
    const $ = (q) => root.querySelector(q);
    const cine = (window.relicCine = { on: true, shot: 0, p: 0 });
    let done = false, t0 = performance.now();
    const audio = document.getElementById("backgroundAudio");
    if (audio && audio.paused) audio.play().catch(() => {});

    // shot timeline (ms): [start, shot, length]
    const SHOTS = [[1500, 1, 3300], [4800, 2, 3100], [7900, 3, 3000], [13000, 4, 1300]];
    (function tick() {
      if (done) return;
      const ms = performance.now() - t0;
      for (const [s, shot, len] of SHOTS) if (ms >= s && ms < s + len) { cine.shot = shot; cine.p = (ms - s) / len; }
      const f = Math.floor((ms % 1000) / 41.7);
      $(".cv-tc").textContent = `00:${String(Math.floor(ms / 1000)).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
      requestAnimationFrame(tick);
    })();

    const on = (q, v = true) => root.querySelectorAll(q).forEach((n) => n.classList.toggle("on", v));
    const pulse = (q, cls = "go") => root.querySelectorAll(q).forEach((n, i) => setTimeout(() => { n.classList.remove(cls); void n.offsetWidth; n.classList.add(cls); }, i * 90));
    const sub = (text, small) => {
      const p = $(".cv-sub");
      p.classList.remove("on");
      setTimeout(() => { if (!done) { p.innerHTML = text ? `${text}<small>${small}</small>` : ""; p.classList.add("on"); } }, 180);
    };
    const at = (ms, fn) => setTimeout(() => !done && fn(), ms);

    at(200, () => on(".cv-credit"));
    at(1300, () => on(".cv-credit", false));
    at(1500, () => { on(".cv-black", false); on(".cv-letters"); sub("Why do we build?", "WHY DO WE BUILD"); });
    at(4700, () => { pulse(".cv-white", "flash"); on(".cv-letters", false); });
    at(4850, () => sub("Why does an interface speak?", "SIGNAL / INTERFACE"));
    at(7800, () => { pulse(".cv-block", "flash"); on(".cv-schema"); });
    at(7950, () => sub("One idea. Many ways to hold it.", "WEB · MOBILE · DESIGN"));
    at(10800, () => { pulse(".cv-white", "flash"); on(".cv-schema", false); sub(""); });
    at(10950, () => on(".cv-end"));
    at(12900, () => { on(".cv-end", false); });
    at(13500, () => root.classList.add("open"));
    at(14300, finish);

    function finish() {
      if (done) return;
      done = true;
      cine.on = false;
      try { sessionStorage.setItem("pvIntroSeen", "1"); } catch {}
      root.classList.add("open", "gone");
      html.classList.remove("cine");
      document.dispatchEvent(new CustomEvent("pv:introdone"));
      setTimeout(() => root.remove(), 700);
      removeEventListener("keydown", onKey);
    }
    const onKey = (e) => e.key === "Escape" && finish();
    addEventListener("keydown", onKey);
    $(".cv-skip").addEventListener("click", finish);
  }
  if (!seen) cutscene();
  else html.classList.remove("pv-pre", "cine");
  // clicking the logo at the top replays the cutscene
  document.querySelectorAll(".brand").forEach((b) =>
    b.addEventListener("click", (e) => {
      if (scrollY < 40 && !document.getElementById("pvIntro")) { e.preventDefault(); cutscene(); }
    }),
  );

  /* hide the system cursor; the crosshair replaces it */
  if (fine) html.classList.add("pv-nocursor");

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
      label.textContent = `X ${String(Math.round(e.clientX)).padStart(4, "0")} · Y ${String(Math.round(e.clientY + scrollY)).padStart(5, "0")}`;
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
        if (!en.isIntersecting) return en.target.classList.remove("pv-in");
        en.target.classList.add("pv-in");
      }),
    { threshold: 0.6 },
  );
  document.querySelectorAll(".section h2").forEach((h) => {
    h.classList.add("pv-wipe");
    io.observe(h);
  });

  /* download CV: appears once cv.pdf is added to the site */
  fetch("cv.pdf", { method: "HEAD" }).then((r) => {
    if (!r.ok || !(r.headers.get("content-type") || "").includes("pdf")) return;
    const mk = (cls) => {
      const a = el("a", cls, `<span><i class="fa-solid fa-file-arrow-down"></i> DOWNLOAD CV</span> ↓`);
      a.href = "cv.pdf";
      a.setAttribute("download", "Jonathan-Eldo-Kusuma-CV.pdf");
      return a;
    };
    document.querySelector(".contact .socials")?.append(mk(""));
    document.querySelector(".profile-copy .text-link")?.after(mk("text-link pv-cv"));
  }).catch(() => {});

  /* =================== PV design language across the site =================== */

  /* big serif chapter letters with leader lines (like the PV's floating U / M / E) */
  const LETTERS = { projects: ["W", "WORKS / ARCHIVE"], about: ["P", "PROFILE / ORIGIN"], skills: ["T", "TOOLKIT / SYSTEMS"], contact: ["C", "OPEN CHANNEL"] };
  const letterObs = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("on", e.isIntersecting)), { threshold: 0.2 });
  for (const [id, [ch, cap]] of Object.entries(LETTERS)) {
    const sec = document.getElementById(id);
    if (!sec) continue;
    const L = el("span", "pv-letter", `${ch}<i></i><small>${cap}</small>`);
    L.setAttribute("aria-hidden", "true");
    L.style.right = id === "about" ? "auto" : "clamp(30px, 30vw, 520px)";
    L.style.left = id === "about" ? "40%" : "";
    L.style.top = id === "contact" ? "110px" : "70px";
    sec.prepend(L);
    letterObs.observe(L);
  }

  /* film-strip chapter cards between sections, PV subtitle style */
  const CHAPTERS = [
    ["projects", "Ideas become interfaces.", "CHAPTER 02 · WORKS"],
    ["about", "Every builder begins somewhere.", "CHAPTER 03 · PROFILE"],
    ["skills", "Tools are only a way of holding the idea.", "CHAPTER 04 · TOOLKIT"],
    ["contact", "What should we build next?", "CHAPTER 05 · CONTACT"],
  ];
  const chObs = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("on", e.isIntersecting)), { threshold: 0.6 });
  CHAPTERS.forEach(([id, line, cap], i) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    const c = el("div", "pv-chapter", `<span class="tc">SEQ.${String(i + 2).padStart(2, "0")}</span><p>${line}<small>${cap}</small></p><span class="tc r">00:0${i + 1}:${String(12 + i * 17).padStart(2, "0")}</span>`);
    c.setAttribute("aria-hidden", "true");
    sec.before(c);
    chObs.observe(c);
  });

  /* rose-window halo behind the portrait */
  const portrait = document.querySelector(".portrait-wrap");
  if (portrait) {
    let spokes = "";
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      spokes += `<line x1="${50 + Math.cos(a) * 14}" y1="${50 + Math.sin(a) * 14}" x2="${50 + Math.cos(a) * 48}" y2="${50 + Math.sin(a) * 48}"/>`;
    }
    const rose = el("div", "pv-rose", `<svg viewBox="0 0 100 100">${spokes}<circle cx="50" cy="50" r="48"/><circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="26"/><circle cx="50" cy="50" r="14"/></svg>`);
    rose.setAttribute("aria-hidden", "true");
    portrait.prepend(rose);
  }

  /* sniper-scope reticle over the project preview */
  const visual = document.querySelector(".project-visual");
  if (visual && fine) {
    const scope = el("div", "pv-scope", "<b></b>");
    visual.append(scope);
    const read = scope.querySelector("b");
    visual.addEventListener("pointermove", (e) => {
      const r = visual.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      scope.style.transform = `translate(${x}px, ${y}px)`;
      read.textContent = `${Math.round(x / r.width * 100)} / ${Math.round(y / r.height * 100)}`;
    });
  }
  /* PV jump-cut when the project changes */
  if (visual) {
    const flash = el("i", "pv-flash"), slam = el("i", "pv-slam");
    visual.append(flash, slam);
    document.addEventListener("portfolio:project", () => {
      if (!motionOn()) return;
      slam.style.cssText = `left:${Math.random() * 60}%;top:${Math.random() * 50}%;width:${18 + Math.random() * 25}%;height:${25 + Math.random() * 40}%`;
      for (const n of [flash, slam]) { n.classList.remove("go"); void n.offsetWidth; n.classList.add("go"); }
    });
  }

  /* bird flocks crossing the screen now and then (PV birds) */
  const bc = el("canvas");
  bc.id = "pvBirds";
  bc.setAttribute("aria-hidden", "true");
  document.body.append(bc);
  const bx = bc.getContext("2d");
  let flock = [], bw = 0, bh = 0;
  const bsize = () => { const d = Math.min(devicePixelRatio || 1, 2); bw = innerWidth; bh = innerHeight; bc.width = bw * d; bc.height = bh * d; bx.setTransform(d, 0, 0, d, 0, 0); };
  bsize();
  addEventListener("resize", bsize);
  function launch() {
    if (!motionOn() || document.hidden || flock.length) return;
    const dir = Math.random() < 0.5 ? 1 : -1, y0 = bh * (0.15 + Math.random() * 0.45), n = 7 + Math.floor(Math.random() * 8);
    // dark birds over light blueprint sections, white over black ones
    const probe = document.elementFromPoint(bw / 2, y0)?.closest(".section");
    const dark = probe && (probe.classList.contains("works") || probe.classList.contains("expertise"));
    for (let i = 0; i < n; i++)
      flock.push({ x: dir > 0 ? -60 - Math.random() * 220 : bw + 60 + Math.random() * 220, y: y0 + (Math.random() - 0.5) * 120,
        v: (1.6 + Math.random() * 1.2) * dir, s: 5 + Math.random() * 7, ph: Math.random() * 6.28, rise: -0.15 - Math.random() * 0.25, dark });
  }
  setInterval(launch, 11000);
  setTimeout(launch, 3500);
  (function fly() {
    requestAnimationFrame(fly);
    if (!flock.length) return;
    bx.clearRect(0, 0, bw, bh);
    flock = flock.filter((b) => b.x > -320 && b.x < bw + 320);
    for (const b of flock) {
      b.x += b.v; b.y += b.rise + Math.sin(b.ph) * 0.3; b.ph += 0.22;
      const w = Math.sin(b.ph) * b.s * 0.7;
      bx.strokeStyle = b.dark ? "#16227fb0" : "#ffffffa0";
      bx.lineWidth = 1.3;
      bx.beginPath();
      bx.moveTo(b.x - b.s, b.y - w);
      bx.quadraticCurveTo(b.x - b.s * 0.4, b.y - w * 0.2, b.x, b.y);
      bx.quadraticCurveTo(b.x + b.s * 0.4, b.y - w * 0.2, b.x + b.s, b.y - w);
      bx.stroke();
    }
    if (!flock.length) bx.clearRect(0, 0, bw, bh);
  })();
})();
