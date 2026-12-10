/* Typewriter questions + self-drawing blueprint diagrams. */
(() => {
  "use strict";
  const motionOn = () =>
    document.documentElement.dataset.motion !== "off" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- typewriter questions ---- */
  const QUESTIONS = {
    projects: "What turns an idea into an app?",
    about: "Why learn by building?",
    skills: "Why Figma before code?",
    contact: "What should we build next?",
  };
  function typeInto(el, text) {
    if (!motionOn()) {
      el.textContent = text;
      return;
    }
    el.textContent = "";
    let i = 0;
    const tick = () => {
      el.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(tick, 45 + Math.random() * 60);
    };
    tick();
  }
  const qObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        typeInto(e.target, (window.jekT || String)(e.target.dataset.q));
      }),
    { threshold: 0.6 },
  );
  for (const [id, q] of Object.entries(QUESTIONS)) {
    const top = document.querySelector(`#${id} > .section-top`);
    if (!top) continue;
    const p = document.createElement("p");
    p.className = "question";
    p.dataset.q = q;
    p.setAttribute("aria-label", q);
    top.after(p);
    qObserver.observe(p);
  }
  const heroQ = document.getElementById("relicQuestion");
  if (heroQ) setTimeout(() => typeInto(heroQ, (window.jekT || String)(heroQ.dataset.q)), 900);

  /* ---- blueprint diagrams on the paper sections ---- */
  const NS = "http://www.w3.org/2000/svg";
  function el(name, attrs) {
    const n = document.createElementNS(NS, name);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function diagram(variant) {
    const s = el("svg", { class: "blueprint", viewBox: "0 0 1400 900", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true" });
    const g = el("g", { fill: "none" });
    s.append(g);
    const add = (n) => (g.append(n), n);
    if (variant === 0) {
      add(el("ellipse", { cx: 330, cy: 380, rx: 190, ry: 420, transform: "rotate(28 330 380)" }));
      add(el("ellipse", { cx: 420, cy: 430, rx: 140, ry: 330, transform: "rotate(38 420 430)" }));
      add(el("circle", { cx: 1080, cy: 420, r: 170 }));
      add(el("line", { x1: 0, y1: 470, x2: 1400, y2: 470 }));
      for (let x = 60; x < 1400; x += 70) add(el("line", { x1: x, y1: 464, x2: x, y2: 476 }));
      add(el("line", { x1: 700, y1: 120, x2: 700, y2: 760 }));
      add(el("circle", { cx: 700, cy: 780, r: 14 }));
      for (let i = 0; i < 7; i++) add(el("line", { x1: 1180, y1: 820, x2: 1080 + i * 40, y2: 60 }));
    } else {
      add(el("circle", { cx: 260, cy: 300, r: 210 }));
      add(el("ellipse", { cx: 1100, cy: 520, rx: 260, ry: 120, transform: "rotate(-18 1100 520)" }));
      add(el("line", { x1: 0, y1: 300, x2: 1400, y2: 300 }));
      for (let x = 40; x < 1400; x += 56) add(el("line", { x1: x, y1: 295, x2: x, y2: 305 }));
      for (let i = 0; i < 9; i++) add(el("line", { x1: 260, y1: 300, x2: 1400, y2: 40 + i * 100 }));
      add(el("rect", { x: 640, y: 600, width: 34, height: 34 }));
    }
    add(el("path", { d: "M180 150h40M200 130v40" })); // crosshair
    const txt = el("text", { x: variant ? 1020 : 1040, y: variant ? 70 : 830, class: "bp-text" });
    const linesTxt = variant
      ? ["SIGNAL.REPEAT.SIGNAL.", "TOOLKIT LEVEL...INDEXING...", "STACK THRESHOLD EXCEEDED."]
      : ["SIGNAL.REPEAT.SIGNAL.", "BUILD LEVEL...ANALYZING...", "UNKNOWN. MAXIMUM...COMPILING...", "SEMARANG...ONLINE."];
    linesTxt.forEach((t, i) => {
      const span = el("tspan", { x: txt.getAttribute("x"), dy: i ? 16 : 0 });
      span.textContent = t;
      txt.append(span);
    });
    s.append(txt);
    // numbered markers
    for (let i = 0; i < 10; i++) {
      const n = el("text", { x: 120 + ((i * 263) % 1200), y: 200 + ((i * 157) % 560), class: "bp-num" });
      n.textContent = String(i + 1);
      s.append(n);
    }
    return s;
  }
  const bpObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const bp = e.target.querySelector(".blueprint");
        if (e.isIntersecting) bp?.classList.add("is-drawn");
        else if (motionOn()) bp?.classList.remove("is-drawn");
      }),
    { threshold: 0.12 },
  );
  ["projects", "skills"].forEach((id, i) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    const d = diagram(i);
    sec.prepend(d);
    // lengths need layout: measure after insertion
    d.querySelectorAll("g > *").forEach((p) => {
      try {
        p.style.setProperty("--len", Math.ceil(p.getTotalLength()));
      } catch {}
    });
    if (!motionOn()) d.classList.add("is-drawn");
    bpObserver.observe(sec);
  });
})();
