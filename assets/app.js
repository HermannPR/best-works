(function () {
  "use strict";

  // Language comes from <html lang>: "/" is Spanish, "/en/" is English.
  const LANG = (document.documentElement.lang || "es").slice(0, 2) === "en" ? "en" : "es";
  const T = (es, en) => (LANG === "en" ? en : es);
  const tx = (v) => (v && typeof v === "object" && !Array.isArray(v) ? (v[LANG] ?? v.es) : v);

  const featured = window.PROJECTS.filter((p) => p.featured);
  const small = window.PROJECTS.filter((p) => !featured.includes(p));

  // ----- Header stack badges -----
  const stackEl = document.getElementById("stack-badges");
  stackEl.innerHTML = window.STACK.map((s) => `<span class="badge">${s}</span>`).join("");

  // ----- Real capture under a project's links: a still, or a muted loop -----
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pre = LANG === "en" ? "../" : "";
  const shotHtml = (p) => {
    const s = p.shot;
    const loop = s.video && !reduceMotion;
    const media = loop
      ? `<video src="${pre}${s.video}" poster="${pre}${s.src}" width="1200" height="${s.h}" autoplay muted loop playsinline preload="metadata" aria-label="${tx(s.alt)}"></video>`
      : `<img src="${pre}${s.src}" alt="${tx(s.alt)}" width="1200" height="${s.h}" loading="lazy" />`;
    const linked = p.demoUrl
      ? `<a href="${p.demoUrl}" target="_blank" rel="noopener" aria-label="${tx(s.alt)}. ${T("Abre el sitio en vivo en otra pestaña", "Opens the live site in a new tab")}">${media}</a>`
      : media;
    return `<figure class="shot">
      ${loop ? `<div class="shot-media">${linked}<button type="button" class="shot-toggle">${T("Pausar", "Pause")}</button></div>` : linked}
      <figcaption>${tx(s.caption) || T("Captura del sitio en vivo", "Live site screenshot")}</figcaption>
    </figure>`;
  };

  // ----- Render featured -----
  const featuredEl = document.getElementById("featured");
  featuredEl.innerHTML = featured.map((p) => `
    <article class="feature${p.demo === "none" ? " no-demo" : ""}" id="${p.id}">
      <div class="info">
        <h3>${tx(p.name)}${p.badge ? ` <span class="award">${tx(p.badge)}</span>` : ""}</h3>
        <p class="tagline">${tx(p.tagline)}</p>
        <p class="desc">${tx(p.desc)}</p>
        ${p.highlights ? `<ul class="highlights">${tx(p.highlights).map((h) => `<li>${h}</li>`).join("")}</ul>` : ""}
        <div class="meta">${p.stack.map((s) => `<span class="chip">${tx(s)}</span>`).join("")}</div>
        <div class="actions">
          ${p.demoUrl ? `<span class="demo-dot" style="background:${p.accent}"></span>` : ""}
          ${p.demoUrl
            ? `<a href="${p.demoUrl}" target="_blank" rel="noopener">${T("Ver en vivo ↗", "Live demo ↗")}</a>`
            : `<span style="color:var(--dim)">${tx(p.noDemo) || T("Sin demo web", "No web demo")}</span>`}
          ${(p.extraLinks || []).map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${tx(l.label)} ↗</a>`).join("")}
          ${p.promo ? `<a href="${pre}${p.promo}" target="_blank" rel="noopener">${T("Ver el promo ↗", "Watch the promo ↗")}</a>` : ""}
          ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">${T("Código", "Source")}</a>` : `<span style="color:var(--dim)">${T("Código privado", "Private repo")}</span>`}
        </div>
        ${p.shot ? shotHtml(p) : ""}
      </div>
      ${p.demo === "none" ? "" : `<div class="demo" data-demo="${p.demo || "text"}" data-accent="${p.accent}">
        <div class="demo-bar">
          <span class="dot"></span><span class="dot"></span><span class="dot"></span>
          <span class="title">${p.id} · ${T("captura", "screenshot")}</span>
        </div>
        <div class="demo-body"></div>
      </div>`}
    </article>
  `).join("");

  // Looping captures can be paused (WCAG 2.2.2) and rest while off screen.
  featuredEl.querySelectorAll(".shot-media").forEach((box) => {
    const v = box.querySelector("video");
    const btn = box.querySelector(".shot-toggle");
    let paused = false;
    btn.addEventListener("click", () => {
      paused = !paused;
      if (paused) v.pause(); else v.play().catch(() => {});
      btn.textContent = paused ? T("Reproducir", "Play") : T("Pausar", "Pause");
    });
    new IntersectionObserver(([en]) => {
      if (paused) return;
      if (en.isIntersecting) v.play().catch(() => {}); else v.pause();
    }).observe(v);
  });

  // ----- Render smaller grid -----
  document.getElementById("grid").innerHTML = small.map((p) => `
    <div class="card">
      <h4>${tx(p.name)}${p.badge ? ` <span class="award">${tx(p.badge)}</span>` : ""}</h4>
      <p>${tx(p.tagline)}</p>
      <div class="meta">${p.stack.map((s) => `<span class="chip">${tx(s)}</span>`).join("")}</div>
      <div class="actions">
        ${p.demoUrl ? `<a href="${p.demoUrl}" target="_blank" rel="noopener">${T("Ver en vivo ↗", "Live demo ↗")}</a>` : ""}
        ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">${T("Código", "Source")}</a>` : `<span style="color:var(--dim)">${T("Código privado", "Private repo")}</span>`}
      </div>
    </div>
  `).join("");

  // Demo registry (populated below, booted after all demos are registered).
  const demos = {};

  demos.screenshot = (body, accent, p) => {
    body.innerHTML = `<img src="${LANG === "en" ? "../" : ""}${p.image}" alt="${tx(p.imageAlt)}" loading="lazy" style="width:100%;height:auto;display:block;border-radius:8px" />`;
  };

  // Fallback for any project that has no interactive demo.
  demos.text = function (body, accent) {
    body.innerHTML = `<p class="desc" style="margin:0">${T("Este proyecto no trae demo interactiva aquí; abre su liga o su código.", "No interactive demo here for this project — open its link or source.")}</p>`;
  };

  // ----- Boot each demo (now that the registry is full) -----
  document.querySelectorAll(".demo[data-demo]").forEach((el) => {
    const type = el.getAttribute("data-demo");
    const accent = el.getAttribute("data-accent") || "#8a8a96";
    const body = el.querySelector(".demo-body");
    const boot = demos[type];
    const art = el.closest("article");
    const proj = art ? window.PROJECTS.find((x) => x.id === art.id) : null;
    if (boot) boot(body, accent, proj);
  });
})();
