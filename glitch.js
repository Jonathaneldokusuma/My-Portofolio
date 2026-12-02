/* PV-style glitching: text decode, screen cuts, slice glitches, auto-cycling hero. */
(() => {
  "use strict";
  const motionOn = () =>
    document.documentElement.dataset.motion !== "off" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/\\<>_=+*.:".split("");
  const rnd = (a) => a[Math.floor(Math.random() * a.length)];

  /* ---- text decode: scrambles text nodes only, keeps markup ---- */
  const running = new WeakMap();
  function decode(el, duration = 700) {
    if (!motionOn() || running.get(el)) return;
    const nodes = [];
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) if (walk.currentNode.nodeValue.trim()) nodes.push(walk.currentNode);
    const originals = nodes.map((n) => n.nodeValue);
    running.set(el, true);
    const start = performance.now();
    (function step(now) {
      const p = Math.min(1, (now - start) / duration);
      nodes.forEach((n, i) => {
        const s = originals[i];
        const keep = Math.floor(s.length * p);
        let out = s.slice(0, keep);
        for (let k = keep; k < s.length; k++) out += s[k] === " " ? " " : rnd(GLYPHS);
        n.nodeValue = out;
      });
      if (p < 1) requestAnimationFrame(step);
      else {
        nodes.forEach((n, i) => (n.nodeValue = originals[i]));
        running.delete(el);
      }
    })(start);
  }
  const decodeTargets = "h1, h2, .eyebrow, .section-top .mono, #projectTitle, #projectType, #worldTitle, .skill-grid h3, .portrait-label strong";
  const decObs = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      decode(e.target, e.target.matches("h1,h2") ? 900 : 600);
      decObs.unobserve(e.target);
    }),
    { threshold: 0.5 },
  );
  document.querySelectorAll(decodeTargets).forEach((el) => decObs.observe(el));
  document.querySelectorAll(".desktop-nav a b, .socials a, .square-link span, .text-link").forEach((el) =>
    el.closest("a,button").addEventListener("mouseenter", () => decode(el, 380)),
  );
  // re-decode project + world titles when they change
  document.addEventListener("portfolio:project", () => {
    decode(document.getElementById("projectTitle"), 500);
    decode(document.getElementById("projectType"), 400);
    glitch(document.querySelector(".project-visual"), 360);
  });

  /* ---- slice glitch on any element ---- */
  function glitch(el, ms = 420) {
    if (!el || !motionOn()) return;
    el.classList.remove("is-glitching");
    void el.offsetWidth;
    el.classList.add("is-glitching");
    setTimeout(() => el.classList.remove("is-glitching"), ms);
  }

  /* ---- full-screen cut: bars, invert flash, signal text ---- */
  const cut = document.createElement("div");
  cut.className = "pv-cut";
  cut.setAttribute("aria-hidden", "true");
  document.body.append(cut);
  const SIGNALS = ["SIGNAL.REPEAT.SIGNAL.", "LINK...RE-ESTABLISHED", "FRAME DROP / RESYNC", "ARCHIVE...DECRYPTING", "JEK / PROJECTION"];
  function screenCut(strength = 1) {
    if (!motionOn()) return;
    cut.innerHTML = "";
    const n = 4 + Math.floor(Math.random() * 5 * strength);
    for (let i = 0; i < n; i++) {
      const b = document.createElement("i");
      const tone = Math.random();
      b.style.cssText = `top:${Math.random() * 100}%;height:${2 + Math.random() * 14 * strength}vh;` +
        `background:${tone < 0.45 ? "#fff" : tone < 0.8 ? "#000" : "#2350e0"};` +
        `transform:translateX(${(Math.random() - 0.5) * 30}%);`;
      cut.append(b);
    }
    const t = document.createElement("span");
    t.textContent = rnd(SIGNALS);
    cut.append(t);
    cut.classList.remove("on");
    void cut.offsetWidth;
    cut.classList.add("on");
  }

  window.pvCut = screenCut;

  /* ---- sections glitch in as they arrive ---- */
  let lastCut = 0;
  const secObs = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const now = performance.now();
      if (now - lastCut > 1200) {
        lastCut = now;
        screenCut(0.6);
      }
      glitch(e.target.querySelector(".section-heading, .profile-grid, .contact-main"), 520);
    }),
    { threshold: 0.35 },
  );
  document.querySelectorAll("main > .section:not(.hero)").forEach((s) => secObs.observe(s));
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", () => screenCut(1)));

  /* ---- hero: changes on its own, like PV jump-cuts ---- */
  const stage = document.querySelector(".relic-stage");
  const q = document.getElementById("relicQuestion");
  const readout = document.querySelector(".relic-readout");
  const QUESTIONS = [
    "How does an API work?",
    "Why Figma before code?",
    "Why Laravel for the backend?",
    "Flutter or native?",
    "How do websockets stay realtime?",
    "What makes an interface feel fast?",
    "Why React?",
    "Where does the data live?",
  ];
  let qi = 0;
  function typeQuestion(text) {
    let i = 0;
    q.textContent = "";
    (function tick() {
      q.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(tick, 40 + Math.random() * 50);
    })();
  }
  function heroCut() {
    if (!stage || !motionOn() || document.hidden) return;
    if (stage.getBoundingClientRect().bottom < 0) return;
    const invert = Math.random() < 0.4;
    stage.classList.toggle("is-inverted", invert);
    glitch(stage, 480);
    screenCut(0.8);
    window.dispatchEvent(new CustomEvent("relic:cut", { detail: { invert } }));
    if (invert) setTimeout(() => stage.classList.remove("is-inverted"), 260 + Math.random() * 500);
    qi = (qi + 1) % QUESTIONS.length;
    // the caption jumps to a new spot on every cut
    const spots = innerWidth < 900
      ? [[50, 52], [50, 30], [50, 66]]
      : [[64, 56], [56, 22], [80, 32], [76, 72], [48, 40], [86, 54]];
    let spot;
    do spot = rnd(spots); while (q.dataset.spot === String(spot));
    q.dataset.spot = String(spot);
    q.style.left = spot[0] + "%";
    q.style.top = spot[1] + "%";
    setTimeout(() => typeQuestion(QUESTIONS[qi]), 200);
    if (readout) decode(readout, 800);
  }
  if (stage) {
    setInterval(heroCut, 6500);
    stage.addEventListener("pointerdown", () => glitch(stage, 300));
  }
  // small ambient micro-glitches on mono text
  setInterval(() => {
    if (!motionOn()) return;
    const pool = document.querySelectorAll(".relic-readout, .hero-coordinate, .relic-label b, .bp-text");
    const el = pool[Math.floor(Math.random() * pool.length)];
    if (el && el.getBoundingClientRect().top < innerHeight) glitch(el, 200);
  }, 1400);
})();
