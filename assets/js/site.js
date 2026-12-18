(function () {
  "use strict";

  const BASE = "assets/img/portfolio/";
  const COLLAPSED = 8; // items shown per group before "Show all"
  const src = (file) => encodeURI(BASE + file).replace(/#/g, "%23");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Nav ---------- */
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav ul");
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) { menu.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  });
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Active section highlight
  const links = [...menu.querySelectorAll("a[href^='#']")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));

    const rev = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach((el) => rev.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  }

  /* ---------- Certificates ---------- */
  const data = window.CERTIFICATES || [];
  const root = document.getElementById("cert-root");
  const filterBar = document.getElementById("cert-filters");
  const countOf = (g) => g.items.length + (g.featured ? 1 : 0);

  const issuers = [];
  data.forEach((g) => { if (!issuers.includes(g.issuer)) issuers.push(g.issuer); });
  const total = data.reduce((n, g) => n + countOf(g), 0);
  const totalEl = document.getElementById("cert-total");
  if (totalEl) totalEl.textContent = total;

  const label = (i) => (i === "Other" ? "Other" : i);
  filterBar.innerHTML =
    `<button class="filter" data-issuer="*" aria-pressed="true">All<span class="count">${total}</span></button>` +
    issuers.map((i) => {
      const n = data.filter((g) => g.issuer === i).reduce((s, g) => s + countOf(g), 0);
      return `<button class="filter" data-issuer="${esc(i)}" aria-pressed="false">${esc(label(i))}<span class="count">${n}</span></button>`;
    }).join("");

  root.innerHTML = data.map((g, gi) => {
    const items = g.items.map((it, ii) => {
      const meta = [it.year, it.hours ? it.hours + " h" : ""].filter(Boolean).join(" · ");
      return `<li ${ii >= COLLAPSED ? "hidden data-extra" : ""}><button type="button" data-file="${esc(it.file)}" data-title="${esc(it.title)}" data-issuer="${esc(g.issuer)}">
        <span class="${it.module ? "module" : ""}">${esc(it.title)}</span><span class="open">${meta ? esc(meta) : "view"}</span></button></li>`;
    }).join("");
    const featured = g.featured ? `
      <button type="button" class="cert-featured" data-file="${esc(g.featured.file)}" data-title="${esc(g.featured.title)}" data-issuer="${esc(g.issuer)}">
        <img src="${src(g.featured.file)}" alt="" loading="lazy">
        <div><b>${esc(g.featured.title)}</b><span>${g.items.length} module and course certificates included below</span></div>
      </button>` : "";
    const more = g.items.length > COLLAPSED
      ? `<button type="button" class="more-btn" data-group="${gi}">Show all ${g.items.length}</button>` : "";
    return `<div class="cert-group" data-issuer="${esc(g.issuer)}">
      <div class="cert-group-head"><h3>${esc(g.group)}</h3><span class="issuer">${esc(g.issuer === "Other" ? "Various" : g.issuer)} · ${countOf(g)}</span></div>
      ${g.description ? `<p>${esc(g.description)}</p>` : ""}
      ${featured}
      <ul class="cert-list">${items}</ul>
      ${more}
    </div>`;
  }).join("");

  filterBar.addEventListener("click", (e) => {
    const b = e.target.closest(".filter");
    if (!b) return;
    filterBar.querySelectorAll(".filter").forEach((x) => x.setAttribute("aria-pressed", x === b));
    const want = b.dataset.issuer;
    root.querySelectorAll(".cert-group").forEach((g) => { g.hidden = want !== "*" && g.dataset.issuer !== want; });
  });

  root.addEventListener("click", (e) => {
    const more = e.target.closest(".more-btn");
    if (more) {
      const group = more.closest(".cert-group");
      const expanded = more.dataset.open === "1";
      group.querySelectorAll("[data-extra]").forEach((li) => { li.hidden = expanded; });
      more.dataset.open = expanded ? "0" : "1";
      more.textContent = expanded ? `Show all ${group.querySelectorAll(".cert-list li").length}` : "Show fewer";
      return;
    }
    const b = e.target.closest("[data-file]");
    if (b) openViewer(b.dataset.file, b.dataset.title, b.dataset.issuer);
  });

  /* ---------- Viewer ---------- */
  const dlg = document.getElementById("viewer");
  const vImg = dlg.querySelector("img");
  const vCap = dlg.querySelector(".cap");
  const vLink = dlg.querySelector("figcaption a");
  function openViewer(file, title, issuer) {
    const url = src(file);
    if (/\.pdf$/i.test(file)) { window.open(url, "_blank", "noopener"); return; }
    vImg.src = url;
    vImg.alt = title + " certificate";
    vCap.textContent = title + (issuer && issuer !== "Other" ? " · " + issuer : "");
    vLink.href = url;
    if (typeof dlg.showModal === "function") dlg.showModal(); else window.open(url, "_blank", "noopener");
  }
  dlg.querySelector(".close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { vImg.removeAttribute("src"); });

  /* ---------- Areas: hero word rotates in sync with the lit tile ---------- */
  const tiles = [...document.querySelectorAll(".area")];
  const rot = document.getElementById("rotator");
  if (tiles.length && rot) {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let idx = 0, timer = null, hovering = false;
    const show = (i, animate) => {
      idx = (i + tiles.length) % tiles.length;
      tiles.forEach((t, k) => t.classList.toggle("lit", k === idx));
      const word = tiles[idx].dataset.area;
      if (!animate || still) { rot.textContent = word; return; }
      rot.classList.add("swap");
      setTimeout(() => { rot.textContent = word; rot.classList.remove("swap"); }, 250);
    };
    const start = () => { if (!still && !timer) timer = setInterval(() => { if (!hovering && !document.hidden) show(idx + 1, true); }, 2800); };
    tiles.forEach((t, k) => {
      t.addEventListener("mouseenter", () => { hovering = true; if (k !== idx) show(k, true); });
      t.addEventListener("mouseleave", () => { hovering = false; });
    });
    show(0, false);
    start();
  }

  /* ---------- Contact form (Web3Forms, sent in the background) ---------- */
  const contactForm = document.querySelector("form.contact");
  if (contactForm) {
    const btn = contactForm.querySelector('button[type="submit"]');
    const okMsg = document.getElementById("form-ok");
    const errMsg = document.getElementById("form-err");
    const resetBtn = () => { btn.disabled = false; btn.textContent = "Send message"; };

    contactForm.addEventListener("submit", async (e) => {
      // "submit" only fires after the browser's field validation has passed
      if (!window.fetch) return; // very old browsers: normal POST + redirect
      e.preventDefault();
      okMsg.hidden = true; errMsg.hidden = true;
      btn.disabled = true; btn.textContent = "Sending…";
      if (window.showLoader) window.showLoader("Sending message");

      const data = new FormData(contactForm);
      data.delete("redirect");
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 20000);
      let fallingBack = false;
      try {
        const res = await fetch(contactForm.action, {
          method: "POST", body: data, headers: { Accept: "application/json" }, signal: ctrl.signal
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || json.success === false) throw new Error(json.message || "Request failed");
        contactForm.reset();
        okMsg.hidden = false;
      } catch (err) {
        if (err.name === "TypeError") {
          // Network/CORS problem: fall back to a normal form POST, which redirects
          // back here with ?sent=1. The loader stays up while the browser navigates.
          fallingBack = true;
          HTMLFormElement.prototype.submit.call(contactForm);
          return;
        }
        errMsg.textContent = "Sorry, the message could not be sent. Please try again or email me at eronjr17.ej@gmail.com.";
        errMsg.hidden = false;
      } finally {
        clearTimeout(timer);
        if (!fallingBack) {
          resetBtn();
          if (window.hideLoader) window.hideLoader();
          (okMsg.hidden ? errMsg : okMsg).scrollIntoView({ block: "center", behavior: "smooth" });
        }
      }
    });
    window.addEventListener("pageshow", (e) => { if (e.persisted) resetBtn(); });
  }

  /* Confirmation when the no-JS fallback redirects back here */
  const params = new URLSearchParams(location.search);
  if (params.get("sent") === "1") {
    const ok = document.getElementById("form-ok");
    if (ok) ok.hidden = false;
    history.replaceState(null, "", location.pathname + "#contact");
  }

  /* ---------- Footer year ---------- */
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
