/* Progressive motion: content remains visible without JavaScript. */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let enabled = !reduce.matches;
  const button = document.getElementById("motionToggle");
  function apply() {
    document.documentElement.dataset.motion = enabled ? "on" : "off";
    button.textContent = enabled ? "MOTION ON" : "MOTION OFF";
    button.setAttribute("aria-pressed", String(enabled));
    button.setAttribute(
      "aria-label",
      enabled ? "Pause ambient motion" : "Enable ambient motion",
    );
    document.dispatchEvent(
      new CustomEvent("portfolio:motion", { detail: { enabled } }),
    );
    if (!enabled)
      document
        .querySelectorAll(".reveal")
        .forEach((e) => e.classList.add("is-visible"));
  }
  button.addEventListener("click", () => {
    enabled = !enabled;
    apply();
  });
  reduce.addEventListener("change", () => {
    enabled = !reduce.matches;
    apply();
  });
  apply();
  const targets = document.querySelectorAll(
    ".section-top,.section-heading,.project-layout,.archive-footer,.profile-grid,.holo-lab,.skill-grid article,.contact-main",
  );
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        // replays every time it scrolls back into view
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
        else if (enabled) entry.target.classList.remove("is-visible");
      }),
    { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
  );
  targets.forEach((element, i) => {
    element.classList.add("reveal");
    element.style.setProperty(
      "--reveal-delay",
      `${element.closest(".skill-grid") ? (i % 4) * 65 : 0}ms`,
    );
    if (!enabled) element.classList.add("is-visible");
    observer.observe(element);
  });
  const projectTabs = [...document.querySelectorAll("[data-project]")];
  function step(direction) {
    const index = projectTabs.findIndex(
      (t) => t.getAttribute("aria-selected") === "true",
    );
    projectTabs[
      (index + direction + projectTabs.length) % projectTabs.length
    ].click();
  }
  document
    .getElementById("projectPrev")
    .addEventListener("click", () => step(-1));
  document
    .getElementById("projectNext")
    .addEventListener("click", () => step(1));
  document.addEventListener("portfolio:project", (event) => {
    document.getElementById("projectCount").textContent =
      String(event.detail.index + 1).padStart(2, "0") + " / 06";
    if (enabled) {
      document.getElementById("previewContent").animate(
        [
          { opacity: 0, transform: "translateY(12px) scale(.98)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" },
      );
      document
        .querySelector(".project-detail")
        .animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320 });
    }
  });
  document
    .querySelectorAll(".skill-grid article,.project-visual")
    .forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (!enabled || e.pointerType === "touch") return;
        const r = card.getBoundingClientRect();
        card.style.setProperty(
          "--tilt-x",
          `${((e.clientY - r.top) / r.height - 0.5) * -3}deg`,
        );
        card.style.setProperty(
          "--tilt-y",
          `${((e.clientX - r.left) / r.width - 0.5) * 4}deg`,
        );
        card.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
        card.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
  const hero = document.getElementById("home");
  hero.addEventListener("pointermove", (e) => {
    if (!enabled || e.pointerType === "touch") return;
    const r = hero.getBoundingClientRect();
    hero.style.setProperty(
      "--parallax-x",
      `${((e.clientX - r.left) / r.width - 0.5) * -10}px`,
    );
    hero.style.setProperty(
      "--parallax-y",
      `${((e.clientY - r.top) / r.height - 0.5) * -8}px`,
    );
  });
  const links = [...document.querySelectorAll(".desktop-nav a")],
    dots = [...document.querySelectorAll(".rail-dots a")];
  function mark() {
    const active = links.find((l) => l.classList.contains("active"));
    dots.forEach((d) => {
      const current = d.hash === active?.hash;
      d.classList.toggle("active", current);
      if (current) d.setAttribute("aria-current", "location");
      else d.removeAttribute("aria-current");
    });
  }
  links.forEach((link) =>
    new MutationObserver(mark).observe(link, {
      attributes: true,
      attributeFilter: ["class"],
    }),
  );
  mark();
  // Scan sweep across the section you jump to from any in-page link.
  document.querySelectorAll('a[href^="#"]').forEach((link) =>
    link.addEventListener("click", () => {
      if (!enabled) return;
      const target = document.querySelector(link.hash);
      const section = target?.closest(".section");
      if (!section) return;
      section.classList.remove("is-arriving");
      setTimeout(() => {
        section.classList.add("is-arriving");
        setTimeout(() => section.classList.remove("is-arriving"), 1000);
      }, 450);
    }),
  );
})();
