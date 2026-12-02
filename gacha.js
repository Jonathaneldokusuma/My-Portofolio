/* Skill Summon: a gacha demo with standard rates, soft/hard pity and a 50/50 rate-up.
   Same mechanics as the Pity Simulator project. */
(() => {
  "use strict";
  const root = document.getElementById("summon");
  if (!root) return;
  const $ = (id) => document.getElementById(id);

  const RATE5 = 0.006, SOFT = 74, HARD = 90, STEP = 0.06;
  const RATE4 = 0.051, HARD4 = 10;
  const FEATURED = { name: "Tungku Studio", sub: "RATE-UP PROJECT", icon: "fa-solid fa-music" };
  const POOL5 = [
    { name: "TOMAS", sub: "PROJECT", icon: "fa-solid fa-screwdriver-wrench" },
    { name: "NSD", sub: "PROJECT", icon: "fa-solid fa-hand-holding-heart" },
    { name: "SummarizeVid", sub: "PROJECT", icon: "fa-solid fa-closed-captioning" },
    { name: "Pity Simulator", sub: "PROJECT", icon: "fa-solid fa-dice" },
    { name: "NoBet", sub: "PROJECT", icon: "fa-solid fa-shield-halved" },
  ];
  const POOL4 = [
    { name: "React", sub: "FRONTEND", icon: "devicon-react-original" },
    { name: "Flutter", sub: "MOBILE", icon: "devicon-flutter-plain" },
    { name: "Laravel", sub: "BACKEND", icon: "devicon-laravel-original devicon-laravel-plain" },
    { name: "Node.js", sub: "BACKEND", icon: "devicon-nodejs-plain" },
    { name: "TypeScript", sub: "LANGUAGE", icon: "devicon-typescript-plain" },
    { name: "Firebase", sub: "CLOUD", icon: "devicon-firebase-plain" },
    { name: "Figma", sub: "DESIGN", icon: "devicon-figma-plain" },
    { name: "Dart", sub: "LANGUAGE", icon: "devicon-dart-plain" },
  ];
  const POOL3 = [
    { name: "Git", sub: "TOOL", icon: "devicon-git-plain" },
    { name: "Vite", sub: "TOOL", icon: "devicon-vitejs-plain devicon-vitejs-original" },
    { name: "Docker", sub: "TOOL", icon: "devicon-docker-plain" },
    { name: "HTML5", sub: "WEB", icon: "devicon-html5-plain" },
    { name: "CSS3", sub: "WEB", icon: "devicon-css3-plain" },
    { name: "Tailwind", sub: "WEB", icon: "devicon-tailwindcss-original devicon-tailwindcss-plain" },
    { name: "GitHub", sub: "TOOL", icon: "devicon-github-original" },
  ];

  const st = { pity5: 0, pity4: 0, guaranteed: false, total: 0, five: 0, four: 0, won: 0, lost: 0, history: [] };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  function rate5(p) {
    // p = number of pulls since the last 5★, counting this one
    if (p >= HARD) return 1;
    if (p >= SOFT) return Math.min(1, RATE5 + (p - SOFT + 1) * STEP);
    return RATE5;
  }
  function roll() {
    st.total++;
    st.pity5++;
    st.pity4++;
    let item, stars, note = "";
    if (Math.random() < rate5(st.pity5)) {
      stars = 5;
      const at = st.pity5;
      if (st.guaranteed || Math.random() < 0.5) {
        item = FEATURED;
        note = st.guaranteed ? "GUARANTEED" : "WON 50/50";
        if (!st.guaranteed) st.won++;
        st.guaranteed = false;
      } else {
        item = pick(POOL5);
        note = "LOST 50/50";
        st.lost++;
        st.guaranteed = true;
      }
      st.five++;
      st.history.unshift({ stars, name: item.name, at, note, n: st.total });
      st.pity5 = 0;
      st.pity4 = 0;
    } else if (st.pity4 >= HARD4 || Math.random() < RATE4) {
      stars = 4;
      item = pick(POOL4);
      st.four++;
      st.pity4 = 0;
    } else {
      stars = 3;
      item = pick(POOL3);
    }
    return { ...item, stars, note };
  }

  function card(r, i) {
    const el = document.createElement("div");
    el.className = `summon-card r${r.stars}`;
    el.style.animationDelay = `${i * 70}ms`;
    el.innerHTML =
      `<span class="sc-num mono">${String(i + 1).padStart(2, "0")}</span>` +
      `<i class="sc-icon ${r.icon}" aria-hidden="true"></i>` +
      `<span class="sc-stars" aria-label="${r.stars} stars">${"★".repeat(r.stars)}</span>` +
      `<strong>${r.name}</strong><small class="mono">${r.note || r.sub}</small>`;
    return el;
  }

  function render() {
    $("pity5").textContent = st.pity5;
    $("pity4").textContent = st.pity4;
    $("pityBar").style.width = `${(st.pity5 / HARD) * 100}%`;
    $("pityBar").classList.toggle("soft", st.pity5 >= SOFT - 1);
    $("guarantee").textContent = st.guaranteed ? "NEXT 5★ IS GUARANTEED" : "50/50 ACTIVE";
    $("statTotal").textContent = st.total;
    $("statFive").textContent = st.five;
    $("statFour").textContent = st.four;
    $("statRate").textContent = st.five ? (st.total / st.five).toFixed(1) : "—";
    $("summonHistory").innerHTML = st.history.length
      ? st.history.slice(0, 8).map((h) => `<li><b>★5 ${h.name}</b><span>PULL #${h.n} · PITY ${h.at} · ${h.note}</span></li>`).join("")
      : `<li class="empty">No 5★ yet. Average luck needs ~62 pulls.</li>`;
  }

  let busy = false;
  function summon(n) {
    if (busy) return;
    busy = true;
    const results = Array.from({ length: n }, roll);
    const best = Math.max(...results.map((r) => r.stars));
    const stage = $("summonStage");
    stage.className = `summon-stage charging best${best}`;
    stage.innerHTML = `<span class="summon-signal mono">${best === 5 ? "ANOMALY DETECTED..." : "SIGNAL RECEIVED..."}</span>`;
    window.pvCut?.(best === 5 ? 1.4 : 0.6);
    const motion = document.documentElement.dataset.motion !== "off";
    setTimeout(() => {
      stage.className = `summon-stage revealed best${best}`;
      stage.innerHTML = "";
      const grid = document.createElement("div");
      grid.className = `summon-results n${n}`;
      results.forEach((r, i) => grid.append(card(r, i)));
      stage.append(grid);
      if (best === 5) window.pvCut?.(1);
      render();
      busy = false;
    }, motion ? (best === 5 ? 1300 : 750) : 0);
  }

  $("pull1").addEventListener("click", () => summon(1));
  $("pull10").addEventListener("click", () => summon(10));
  $("pullReset").addEventListener("click", () => {
    Object.assign(st, { pity5: 0, pity4: 0, guaranteed: false, total: 0, five: 0, four: 0, won: 0, lost: 0, history: [] });
    $("summonStage").className = "summon-stage";
    $("summonStage").innerHTML = `<p class="summon-empty mono">PRESS PULL TO BEGIN</p>`;
    render();
  });
  render();
})();
