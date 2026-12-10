"use strict";
const projects = [
  {
    title: "Tungku Studio",
    type: "FULL-STACK APPLICATION",
    description:
      "A music studio booking system connecting a client portal, an internal management dashboard, and a Laravel API. Built around bookings, quotations, invoices, and realtime project updates.",
    tags: ["React", "Laravel", "Firebase", "Tailwind", "Midtrans"],
    repo: "Tungku-Studio",
    demo: "https://tungku-studio.vercel.app",
    visual: "studio",
  },
  {
    title: "TOMAS",
    type: "WEB & MOBILE PLATFORM",
    description:
      "A home services platform with a customer app, a worker app, and a Laravel admin panel. Includes booking workflows, worker verification and badges, payments, worker deposits, and two-way job completion confirmation.",
    tags: ["Flutter", "Dart", "Laravel", "REST APIs", "Docker"],
    repo: "tomas",
    visual: "mobile",
  },
  {
    title: "NSD",
    type: "DONATION PLATFORM PROTOTYPE",
    description:
      "A Flutter and Node.js prototype for donation and assistance workflows. Includes role-based dashboards, campaign search, realtime chat, and simulated donation payments.",
    tags: ["Flutter", "TypeScript", "Express", "Socket.IO", "Firebase"],
    repo: "NSD-Nusantara-Spirit-Dono-",
    visual: "donation",
  },
  {
    title: "NoBet",
    type: "ANTI-JUDOL CHROME EXTENSION",
    description:
      "An experimental, local-first Chrome extension that blocks online-gambling domains and gambling search queries, with optional on-device page analysis using bundled OCR. Rule-based detection can produce false positives.",
    tags: ["JavaScript", "Manifest V3", "Tesseract OCR", "MIT"],
    repo: "NoBet",
    visual: "extension",
  },
  {
    title: "SummarizeVid",
    type: "TRANSCRIPTION & SUMMARY TOOL",
    description:
      "A YouTube transcript and extractive summary tool with a browser dashboard, Vercel API route, and command-line fallback. Browser-based Whisper transcription provides an option for videos without captions.",
    tags: ["JavaScript", "Whisper", "Vercel API"],
    repo: "SummarizeVid",
    demo: "https://summarize-vid.vercel.app",
    visual: "summary",
  },
  {
    title: "Pity Simulator",
    type: "INTERACTIVE WEB APPLICATION",
    description:
      "An interactive gacha simulator for exploring drop probabilities, soft and hard pity, and a 50/50 rate-up system — without spending real money.",
    tags: ["TypeScript", "Probability", "UI Development"],
    repo: "Pity-Simulator",
    demo: "https://gacha-pity-simulators.vercel.app/",
    visual: "simulator",
  },
];
const $ = (id) => document.getElementById(id);
const tabs = [...document.querySelectorAll("[data-project]")];
function dashboard(name, subtitle, labels) {
  return `<div class="mock-dashboard"><div class="mock-sidebar"><b>${name}</b><span>Overview</span><span>Projects</span><span>Activity</span><span>Settings</span></div><div class="mock-main"><h4>${subtitle}</h4><small>YOUR WORKSPACE, IN ONE PLACE.</small><div class="mock-stats">${labels.map((label, i) => `<div><small>${label}</small>${["—", "↗", "+"][i]}</div>`).join("")}</div><div class="mock-line"></div><div class="mock-line"></div><div class="mock-line"></div></div></div>`;
}
const visuals = {
  studio: () =>
    dashboard("TUNGKU /", "Good work starts here.", [
      "BOOKINGS",
      "PROJECTS",
      "INVOICES",
    ]),
  mobile: () =>
    `<div class="mock-phones"><div class="mock-phone"><b>TOMAS.</b><small>Home services, simplified.</small><div class="phone-banner">What can we<br>help you fix?</div><div class="phone-tiles"><span>Repair</span><span>Plumbing</span><span>Electrical</span><span>Painting</span></div></div><div class="mock-phone"><b>WORKER /</b><small>Your next job starts here.</small><div class="phone-banner">Ready to<br>get to work.</div><div class="mock-line"></div><div class="phone-tiles"><span>Bookings</span><span>Profile</span></div></div></div>`,
  donation: () =>
    dashboard("NSD /", "Small actions. Shared hope.", [
      "CAMPAIGNS",
      "ASSISTANCE",
      "COMMUNITY",
    ]),
  extension: () =>
    `<div class="mock-tool"><div class="tool-mark">⛨</div><div class="tool-content"><h4>A quieter corner of the web.</h4><p>Local-first filtering. Your settings. Your control.</p><div class="tool-row">SITE BLOCKING <span>ON ●</span></div><div class="tool-row">COMMENT FILTER <span>ON ●</span></div></div></div>`,
  summary: () =>
    `<div class="mock-tool"><div class="tool-content"><h4>Less watching. More understanding.</h4><p>TRANSCRIPT → KEY LINES → EXTRACTIVE SUMMARY</p><div class="tool-row">youtube.com/watch?v=… <span>↗</span></div><div class="mock-wave">${Array.from({ length: 36 }, (_, i) => `<i style="--h:${8 + ((i * 17) % 38)}px"></i>`).join("")}</div></div></div>`,
  simulator: () =>
    `<div class="mock-tool"><div class="tool-mark">✦</div><div class="tool-content"><h4>What are the odds?</h4><p>EXPLORE PROBABILITY. KEEP YOUR CURRENCY.</p><div class="tool-row">PITY TRACKER <span>0 / 90</span></div><div class="tool-row">SIMULATE A PULL <span>✦ →</span></div></div></div>`,
};
function selectProject(index, focus = false) {
  const p = projects[index];
  tabs.forEach((tab, i) => {
    tab.setAttribute("aria-selected", String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
  });
  $("projectPanel").setAttribute("aria-labelledby", tabs[index].id);
  $("projectTitle").textContent = p.title;
  $("projectType").textContent = p.type;
  $("projectDescription").textContent = p.description;
  $("projectTags").replaceChildren(
    ...p.tags.map((tag) => {
      const li = document.createElement("li");
      li.textContent = tag;
      return li;
    }),
  );
  $("projectSource").href = `https://github.com/Jonathaneldokusuma/${p.repo}`;
  $("projectDemo").hidden = !p.demo;
  if (p.demo) $("projectDemo").href = p.demo;
  else $("projectDemo").removeAttribute("href");
  $("previewUrl").textContent = p.title.toUpperCase() + " / INTERFACE STUDY";
  $("previewContent").innerHTML = visuals[p.visual]();
  document.dispatchEvent(
    new CustomEvent("portfolio:project", { detail: { index } }),
  );
  if (focus) tabs[index].focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectProject(i));
  tab.addEventListener("keydown", (event) => {
    let next;
    if (["ArrowDown", "ArrowRight"].includes(event.key))
      next = (i + 1) % tabs.length;
    if (["ArrowUp", "ArrowLeft"].includes(event.key))
      next = (i + tabs.length - 1) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      selectProject(next, true);
    }
  });
});
selectProject(0);
const sections = [...document.querySelectorAll("main>.section")],
  navLinks = [...document.querySelectorAll(".desktop-nav a")];
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const index = sections.indexOf(entry.target);
        $("currentPage").textContent = String(index + 1).padStart(2, "0");
        $("railProgress").style.height =
          `${((index + 1) / sections.length) * 100}%`;
        navLinks.forEach((link) => {
          const active =
            link.hash === `#${entry.target.id}` ||
            (entry.target.id === "skills" && link.hash === "#world");
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    }
  },
  { rootMargin: "-20% 0px -45% 0px", threshold: 0 },
);
sections.forEach((section) => observer.observe(section));
function closeMenu() {
  $("mobileNav").hidden = true;
  $("menuToggle").setAttribute("aria-expanded", "false");
  $("menuToggle").setAttribute("aria-label", "Open navigation");
}
$("menuToggle").addEventListener("click", () => {
  const open = $("mobileNav").hidden;
  $("mobileNav").hidden = !open;
  $("menuToggle").setAttribute("aria-expanded", String(open));
  $("menuToggle").setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
});
document
  .querySelectorAll(".mobile-nav a")
  .forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
$("copyEmail").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("jonathaneldokusuma@gmail.com");
    $("contactStatus").textContent = "Email address copied.";
  } catch {
    $("contactStatus").textContent = "Email: jonathaneldokusuma@gmail.com";
  }
});
const audio = $("backgroundAudio");
audio.volume = 0.32;
/* plays from 0:00, then loops LOOP_START..LOOP_END (seconds) */
const LOOP_START = 38.5, LOOP_END = 157; // loop 2:37 -> 0:38.5
setInterval(() => { if (!audio.paused && audio.currentTime >= Math.min(LOOP_END, audio.duration || Infinity) - 0.05) audio.currentTime = LOOP_START; }, 40);
// A new visit starts with sound enabled; muting lasts for the current visit.
let musicEnabled = true;
let promptDismissed = false;
let playPending = false;
function syncMusicControl() {
  const playing = !audio.paused && !audio.ended;
  $("audioToggle").setAttribute("aria-pressed", String(playing));
  $("audioToggle").setAttribute(
    "aria-label",
    playing ? "Mute background music" : "Enable background music",
  );
  $("audioToggle").title = playing
    ? "Music on - click to mute"
    : "Music off - click to play";
  $("soundLabel").textContent = playing ? "SOUND ON" : "SOUND OFF";
  if (playing) $("soundPrompt").hidden = true;
}
async function startMusic() {
  if (!musicEnabled || document.hidden || playPending) return;
  playPending = true;
  try {
    await audio.play();
    if (!musicEnabled) audio.pause();
  } catch (error) {
    if (error.name === "NotAllowedError" && !promptDismissed && musicEnabled) {
      $("soundPrompt").hidden = false;
    } else if (error.name !== "AbortError") {
      $("audioToggle").title = "Click to retry the soundtrack";
    }
  } finally {
    playPending = false;
    syncMusicControl();
  }
}
function retryMusicOnInteraction(event) {
  if (event.target.closest?.("#audioToggle, #soundPrompt")) return;
  if (musicEnabled && audio.paused) startMusic();
}
audio.addEventListener("playing", syncMusicControl);
audio.addEventListener("pause", syncMusicControl);
audio.addEventListener("error", () => {
  syncMusicControl();
  $("soundLabel").textContent = "RETRY AUDIO";
  $("audioToggle").title = "Music could not load - click to retry";
});
// Click/touch release is a playback gesture on browsers that reject pointerdown.
for (const name of ["pointerdown", "pointerup", "click", "keydown"]) {
  document.addEventListener(name, retryMusicOnInteraction, { capture: true });
}
$("audioToggle").addEventListener("click", () => {
  musicEnabled = audio.paused;
  if (musicEnabled) startMusic();
  else {
    audio.pause();
    $("soundPrompt").hidden = true;
  }
});
$("enableSound").addEventListener("click", () => {
  musicEnabled = true;
  startMusic();
});
$("dismissSound").addEventListener("click", () => {
  promptDismissed = true;
  $("soundPrompt").hidden = true;
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) audio.pause();
  else startMusic();
});
startMusic();
syncMusicControl();
$("year").textContent = String(new Date().getFullYear());
