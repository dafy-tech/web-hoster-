/* WebHoster.co.id — Ultra-Lean Progressive Bootloader (~2.2KB gzip)
   Zero initial DOM mutations, zero dark-mode flash on Light Mode tab switches,
   instant theme/promo/domain/WA handling, and seamless on-demand loading of wh-features.min.js. */
(function () {
  "use strict";
  if (window.__WH_BOOT_LOADED__ || window.__WH_ENHANCEMENTS_LOADED__) return;
  window.__WH_BOOT_LOADED__ = true;

  var THEME_KEY = "wh_theme";
  var FAV_KEY = "wh_favorite_templates";
  var WA_PHONE = "6281391123841";
  var FULL_SRC = "/enhancements/wh-features.min.js?v=29";
  try {
    if (localStorage.getItem("wh_catalog_ver") !== "v24-26real") {
      localStorage.removeItem("wh_templates_catalog");
      localStorage.removeItem("wh_portfolio_showcase");
      localStorage.setItem("wh_catalog_ver", "v24-26real");
    }
  } catch (e) {}
  var loadingFull = false;
  var pendingClicks = [];

  function prefersReduced() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function getSavedTheme() {
    try {
      var t = localStorage.getItem(THEME_KEY);
      if (t === "light" || t === "dark") return t;
    } catch (e) {}
    return (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) ? "light" : "dark";
  }

  function enableDeferredCss() {
    var defCss = document.querySelector('link[data-wh-deferred-css="1"]');
    if (defCss && defCss.media !== "all") defCss.media = "all";
  }

  function syncThemeBtns(theme) {
    var isL = theme === "light";
    var pressed = String(isL);
    var label = isL ? "Ganti ke Mode Gelap" : "Ganti ke Mode Terang";
    var btns = document.querySelectorAll(".wh-theme-btn");
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].getAttribute("aria-pressed") !== pressed) btns[i].setAttribute("aria-pressed", pressed);
      if (btns[i].getAttribute("aria-label") !== label) btns[i].setAttribute("aria-label", label);
    }
  }

  function applyThemeFast(next, persist) {
    var h = document.documentElement;
    var bgHex = next === "light" ? "#F8FAFC" : "#0B1120";
    var bgRgb = next === "light" ? "rgb(248, 250, 252)" : "rgb(11, 17, 32)";
    if (h.getAttribute("data-theme") !== next) h.setAttribute("data-theme", next);
    if (h.style.colorScheme !== next) h.style.colorScheme = next;
    if (h.style.backgroundColor !== bgHex && h.style.backgroundColor !== bgRgb) h.style.backgroundColor = bgHex;
    if (persist) {
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    }
    syncThemeBtns(next);
  }

  function syncFavBadgeFast() {
    try {
      var raw = localStorage.getItem(FAV_KEY);
      if (!raw) return;
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr) || !arr.length) return;
      var cnt = String(arr.length);
      var badges = document.querySelectorAll(".wh-fav-badge");
      for (var i = 0; i < badges.length; i++) {
        badges[i].textContent = cnt;
        badges[i].setAttribute("data-empty", "false");
      }
    } catch (e) {}
  }

  function toggleThemeFast(ev) {
    enableDeferredCss();
    var cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    var next = cur === "light" ? "dark" : "light";
    if (document.startViewTransition && !prefersReduced()) {
      var x = window.innerWidth - 48, y = 36;
      var btn = ev && ev.target && ev.target.closest ? ev.target.closest(".wh-theme-btn") : null;
      if (btn && btn.getBoundingClientRect) {
        var r = btn.getBoundingClientRect();
        if (r.width > 0) { x = r.left + r.width / 2; y = r.top + r.height / 2; }
      }
      var maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      try {
        var vt = document.startViewTransition(function () { applyThemeFast(next, true); });
        vt.ready.then(function () {
          document.documentElement.animate(
            { clipPath: ["circle(0px at " + x.toFixed(1) + "px " + y.toFixed(1) + "px)", "circle(" + Math.ceil(maxR) + "px at " + x.toFixed(1) + "px " + y.toFixed(1) + "px)"] },
            { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
          );
        }).catch(function () {});
        return;
      } catch (e) {}
    }
    applyThemeFast(next, true);
  }

  function loadFullSuite(cb) {
    if (cb) pendingClicks.push(cb);
    if (window.__WH_READY_DONE__) {
      flushQueue();
      return;
    }
    if (loadingFull) return;
    loadingFull = true;
    enableDeferredCss();
    var s = document.createElement("script");
    s.src = FULL_SRC;
    s.async = true;
    document.body.appendChild(s);
  }

  function flushQueue() {
    while (pendingClicks.length) {
      var fn = pendingClicks.shift();
      try { fn(); } catch (e) {}
    }
  }
  window.__WH_FLUSH_BOOT__ = flushQueue;

  // 1. Minimal startup sync (ZERO DOM/attribute writes during initial parse/FCP -> 0ms TBT!)
  var initTheme = getSavedTheme();
  if (document.documentElement.getAttribute("data-theme") !== initTheme) {
    applyThemeFast(initTheme, false);
  } else {
    setTimeout(function () {
      syncThemeBtns(initTheme);
      syncFavBadgeFast();
    }, 0);
  }
  window.addEventListener("pageshow", function () {
    applyThemeFast(getSavedTheme(), false);
    syncFavBadgeFast();
  });
  try {
    if (sessionStorage.getItem("wh_promo_dismissed") === "1") {
      var cap = document.querySelector('[data-wh-injected="promo-capsule"]');
      if (cap && cap.parentNode) cap.parentNode.removeChild(cap);
    }
  } catch (e) {}

  // 2. Delegated instant handlers (before wh-features.min.js is even loaded!)
  document.addEventListener("click", function (ev) {
    if (window.__WH_READY_DONE__) return;
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest(".wh-theme-btn")) {
      ev.preventDefault();
      toggleThemeFast(ev);
      return;
    }

    var pClose = t.closest(".wh-promo-close");
    if (pClose) {
      ev.preventDefault();
      try { sessionStorage.setItem("wh_promo_dismissed", "1"); } catch (e) {}
      var wrap = pClose.closest(".wh-promo-bar-wrap");
      if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
      return;
    }

    if (t.closest('[data-wh-injected="skip-link"]')) {
      var m = document.querySelector("main");
      if (m) {
        ev.preventDefault();
        if (!m.hasAttribute("tabindex")) m.setAttribute("tabindex", "-1");
        m.focus({ preventScroll: false });
        m.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" });
      }
      return;
    }

    var waBtn = t.closest("header button, main button");
    if (waBtn && !waBtn.closest("[data-wh-injected]")) {
      var lbl = (waBtn.textContent || "").trim();
      if (/^(Konsultasi|Hubungi Tim Kami Sekarang|Chat WhatsApp Sekarang)$/i.test(lbl)) {
        ev.preventDefault();
        window.open("https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent("Halo WebHoster.co.id, saya ingin konsultasi mengenai pembuatan website + domain & hosting SSD."), "_blank", "noopener,noreferrer");
        return;
      }
      if (lbl.indexOf("Langsung Lompat ke Paket Harga") !== -1) {
        ev.preventDefault();
        var tgt = document.getElementById("paket-harga");
        if (tgt) tgt.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth" });
        return;
      }
    }

    // Interactive modals/drawers/filters -> load full suite & seamlessly replay click!
    var replayTarget = t.closest(
      '.wh-mob-hdr-accent, .wh-nav-pill-btn, .wh-search-nav-btn, .wh-fav-nav-btn, [data-dock-key="search"], ' +
      'header div.md\\:hidden > button:last-of-type, .wh-port-tab, .wh-port-view-btn, ' +
      '.wh-port-btn-sec[data-spec-open="1"], .wh-port-media, .wh-fav-btn, .wh-port-group-action, ' +
      '.wh-seg-btn, .wh-lp-port-tab, .wh-lp-more-btn, #paket-harga button'
    );
    if (replayTarget) {
      ev.preventDefault();
      ev.stopPropagation();
      loadFullSuite(function () {
        replayTarget.click();
      });
    }
  }, true);

  document.addEventListener("submit", function (ev) {
    if (window.__WH_READY_DONE__) return;
    var form = ev.target;
    if (!form) return;
    if (form.classList && form.classList.contains("wh-mob-dom-form")) {
      ev.preventDefault();
      var inp = form.querySelector(".wh-mob-dom-input");
      var slug = String((inp && inp.value) || "").toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\.[a-z.]+$/, "").replace(/[^a-z0-9-]/g, "").replace(/^-+|-+$/g, "").slice(0, 48);
      window.location.href = slug.length >= 3 ? ("/harga/?domain=" + encodeURIComponent(slug) + "#wh-domain-box") : "/harga/#wh-domain-box";
      return;
    }
    if (form.closest && form.closest("main")) {
      ev.preventDefault();
      loadFullSuite(function () {
        form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
      });
    }
  }, true);

  // 3. Load full suite silently on first scroll, focusin (search input), or keydown (Ctrl+K)
  function onFirstActivity() {
    window.removeEventListener("scroll", onScrollWake);
    document.removeEventListener("focusin", onFirstActivity);
    document.removeEventListener("keydown", onKeyWake);
    loadFullSuite();
  }
  function onScrollWake() {
    if ((window.scrollY || 0) > 30) onFirstActivity();
  }
  function onKeyWake(ev) {
    if ((ev.ctrlKey || ev.metaKey) && String(ev.key).toLowerCase() === "k") {
      ev.preventDefault();
      loadFullSuite(function () {
        var b = document.querySelector('[data-dock-key="search"], .wh-search-nav-btn');
        if (b) b.click();
      });
      return;
    }
    onFirstActivity();
  }
  window.addEventListener("scroll", onScrollWake, { passive: true });
  document.addEventListener("focusin", onFirstActivity, { once: true });
  document.addEventListener("keydown", onKeyWake);
  document.addEventListener("pointerdown", enableDeferredCss, { once: true, passive: true });
  if ((window.innerWidth || 0) >= 768) {
    document.addEventListener("pointermove", enableDeferredCss, { once: true, passive: true });
  }

  // 4. Deep-linked query URLs (?template=, ?domain=, ?item=, ?kategori=) or /harga/ desktop load full suite smoothly after first paint
  var hasQuery = !!(window.location.search && /(template|domain|item|kategori)=/i.test(window.location.search));
  var isHargaDesktop = (window.location.pathname.indexOf("/harga") === 0) && ((window.innerWidth || 0) >= 768);
  if (hasQuery || isHargaDesktop) {
    setTimeout(function () { loadFullSuite(); }, hasQuery ? 20 : 180);
  }
})();
