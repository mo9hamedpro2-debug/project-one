/* =========================================================================
   شركة الوفاء للمقاولات — Al-Wafa Contracting
   منطق الموقع | Site logic
   ========================================================================= */
(function () {
  "use strict";

  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || key;

  const state = { lang: "ar" };

  /* ============================ الصور | IMAGES =========================== */
  function loadImages() {
    // Hero
    const hero = $("#heroImg");
    hero.src = IMAGES.hero;
    hero.addEventListener("load", () => hero.classList.add("is-loaded"), { once: true });
    // About
    $("#aboutImg").src = IMAGES.about;
    // Projects (data-img -> IMAGES key)
    $$("[data-img]").forEach((img) => { img.src = IMAGES[img.dataset.img] || ""; });
    // fade كل الصور عند التحميل | fade each image in on load
    $$(".ph img").forEach((img) => {
      if (img.complete && img.naturalWidth) img.classList.add("is-loaded");
      else img.addEventListener("load", () => img.classList.add("is-loaded"), { once: true });
    });
  }

  /* ============================ الترجمة | I18N ========================== */
  function applyI18n() {
    const dict = I18N[state.lang];
    $$("[data-i18n]").forEach((el) => {
      const v = dict[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const v = dict[el.dataset.i18nPlaceholder];
      if (v != null) el.placeholder = v;
    });
    $$("[data-i18n-aria]").forEach((el) => {
      const v = dict[el.dataset.i18nAria];
      if (v != null) el.setAttribute("aria-label", v);
    });

    // meta / seo
    document.title = dict["meta.title"];
    const md = $('meta[name="description"]');
    if (md) md.setAttribute("content", dict["meta.desc"]);

    // زر اللغة يعرض اللغة الأخرى | button shows the OTHER language
    $("#langBtn .lang__cur").textContent = state.lang === "ar" ? "EN" : "ع";

    // إعادة ترجمة أخطاء النموذج الظاهرة | re-translate any live form errors
    $$(".err").forEach((box) => {
      if (box.dataset.errkey) box.textContent = dict[box.dataset.errkey] || box.textContent;
    });

    // بيانات الشركة | company data
    fillCompany();
  }

  function fillCompany() {
    const nm = state.lang === "ar" ? "شركة الوفاء للمقاولات" : "Al-Wafa Contracting";
    $$(".ftr__nm").forEach((e) => (e.textContent = nm));
    $("#yr").textContent = COMPANY.year;

    setInfo("#iPhone", "#vPhone", "tel:" + COMPANY.phoneHref, COMPANY.phoneDisplay);
    setInfo("#iMail",  "#vMail",  "mailto:" + COMPANY.email,   COMPANY.email);
    $("#iMap").href = COMPANY.mapUrl;

    const fp = $("#fPhoneL"); if (fp) { fp.textContent = COMPANY.phoneDisplay; fp.href = "tel:" + COMPANY.phoneHref; }
    const fm = $("#fMailL");  if (fm) { fm.textContent = COMPANY.email; fm.href = "mailto:" + COMPANY.email; }
    const cr = $("#fCr");     if (cr) cr.textContent = COMPANY.cr;
  }
  function setInfo(linkSel, valSel, href, val) {
    const l = $(linkSel), v = $(valSel);
    if (l) l.href = href;
    if (v) v.textContent = val;
  }

  function setLang(lang, save = true) {
    state.lang = lang;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";

    // fade ناعم على المحتوى | soft fade on content
    const main = $("#main");
    if (!reduceMotion && main) {
      main.style.transition = "opacity .15s ease";
      main.style.opacity = "0";
      setTimeout(() => { applyI18n(); main.style.opacity = "1"; }, 130);
    } else {
      applyI18n();
    }

    if (save) { try { localStorage.setItem("alwafa_lang", lang); } catch (e) {} }
  }

  function initLang() {
    let lang = "ar";
    try {
      const saved = localStorage.getItem("alwafa_lang");
      if (saved === "ar" || saved === "en") lang = saved;
      else if (navigator.language && navigator.language.toLowerCase().startsWith("en")) lang = "en";
    } catch (e) {}
    setLang(lang, false);
  }

  /* ======================= القائمة | MOBILE MENU ======================== */
  function initMenu() {
    const burger = $("#burger"), nav = $("#nav"), scrim = $("#scrim");
    const open = () => {
      nav.classList.add("is-open");
      burger.setAttribute("aria-expanded", "true");
      scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add("is-on"));
      document.body.style.overflow = "hidden";
    };
    const close = () => {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      scrim.classList.remove("is-on");
      setTimeout(() => { scrim.hidden = true; }, 300);
      document.body.style.overflow = "";
    };
    burger.addEventListener("click", () =>
      burger.getAttribute("aria-expanded") === "true" ? close() : open());
    scrim.addEventListener("click", close);
    $$(".nav__a").forEach((a) => a.addEventListener("click", close));
    addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    // إغلاق عند تكبير النافذة | close if resized to desktop
    addEventListener("resize", () => { if (innerWidth >= 900) close(); });
  }

  /* ================= الهيدر + التقدم + للأعلى | SCROLL FX =============== */
  function initScrollFx() {
    const hdr = $("#hdr");
    const bar = $("#progressBar");
    const totop = $("#totop");
    const hero = $("#hero");
    const heroBg = $("#heroBg");
    const links = $$(".nav__a");
    const secs = links
      .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
      .filter(Boolean);
    const heroH = () => hero.offsetHeight;
    let ticking = false;

    function frame() {
      const y = scrollY;

      // hero-overlay state for header
      hdr.classList.toggle("is-top", y < heroH() - 120);
      hdr.classList.toggle("is-stuck", y > 20);

      // progress
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";

      // back to top
      totop.classList.toggle("is-on", y > heroH() * 0.6);

      // parallax (desktop only)
      if (!reduceMotion && innerWidth >= 900 && y < heroH()) {
        heroBg.style.transform = "translate3d(0," + y * 0.4 + "px,0)";
      }

      // scroll-spy
      const pos = y + 140;
      let cur = secs[0] && secs[0].id;
      for (const s of secs) if (s.offsetTop <= pos) cur = s.id;
      links.forEach((a) =>
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + cur));

      ticking = false;
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    frame();
  }

  /* ==================== ظهور تدريجي | REVEAL + COUNTERS ================= */
  function initReveal() {
    const items = $$(".rv");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      $$(".num").forEach((n) => (n.textContent = fmt(+n.dataset.to, n.dataset.suffix)));
      return;
    }
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-visible");
        $$(".num", e.target).forEach(runCounter);
        if (e.target.classList.contains("num")) runCounter(e.target);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

    items.forEach((el) => io.observe(el));
    // العدادات قد تكون داخل .rv فعلاً؛ نراقبها مباشرة أيضاً | also observe stray counters
    $$(".num").forEach((n) => { if (!n.closest(".rv")) io.observe(n); });
  }

  function fmt(n, suffix) { return n.toLocaleString("en-US") + (suffix || ""); }

  function runCounter(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const to = +el.dataset.to, suffix = el.dataset.suffix || "";
    const dur = 1500, t0 = performance.now();
    function step(now) {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4); // easeOutQuart
      el.textContent = fmt(Math.round(to * eased), suffix);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ==================== فلترة المشاريع | PROJECT FILTER ================= */
  function initFilters() {
    const btns = $$(".fbtn"), cards = $$(".prj");
    btns.forEach((btn) => btn.addEventListener("click", () => {
      btns.forEach((b) => { b.classList.remove("is-on"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("is-on"); btn.setAttribute("aria-selected", "true");
      const f = btn.dataset.f;

      cards.forEach((card) => {
        const show = f === "all" || card.dataset.c === f;
        if (reduceMotion) { card.classList.toggle("is-hidden", !show); return; }
        if (show) {
          card.classList.remove("is-hidden");
          requestAnimationFrame(() => card.classList.remove("is-fading"));
        } else {
          card.classList.add("is-fading");
          setTimeout(() => card.classList.add("is-hidden"), 300);
        }
      });
    }));
  }

  /* ======================= النموذج | CONTACT FORM ====================== */
  function initForm() {
    const form = $("#form");
    if (!form) return;
    const ok = $("#ok");

    const setErr = (id, key) => {
      const field = $("#" + id).closest(".f");
      const box = $("#e" + id.slice(1)); // fName -> eName
      if (key) { field.classList.add("has-err"); box.textContent = t(key); box.dataset.errkey = key; }
      else { field.classList.remove("has-err"); box.textContent = ""; delete box.dataset.errkey; }
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#fName").value.trim();
      const phone = $("#fPhone").value.trim();
      const type = $("#fType");
      const msg = $("#fMsg").value.trim();
      let bad = false;

      if (name.length < 2) { setErr("fName", "err.name"); bad = true; } else setErr("fName");
      if (!/^[\d+\-\s()]{8,}$/.test(phone)) { setErr("fPhone", "err.phone"); bad = true; } else setErr("fPhone");
      if (!type.value) { setErr("fType", "err.type"); bad = true; } else setErr("fType");
      if (msg.length < 10) { setErr("fMsg", "err.msg"); bad = true; } else setErr("fMsg");

      if (bad) { form.querySelector(".has-err input, .has-err select, .has-err textarea")?.focus(); return; }

      // بناء رسالة واتساب | build WhatsApp message
      const typeLabel = type.options[type.selectedIndex].textContent;
      const lines = [
        "*" + t("wa.intro") + "*",
        t("wa.name") + ": " + name,
        t("wa.phone") + ": " + phone,
        t("wa.type") + ": " + typeLabel,
        t("wa.msg") + ": " + msg,
      ];
      const url = "https://wa.me/" + COMPANY.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));

      ok.hidden = false;
      window.open(url, "_blank", "noopener");
      form.reset();
      $$(".has-err", form).forEach((el) => el.classList.remove("has-err"));
      setTimeout(() => { ok.hidden = true; }, 6000);
    });

    // مسح الخطأ عند الكتابة | clear error while typing
    ["fName", "fPhone", "fType", "fMsg"].forEach((id) =>
      $("#" + id).addEventListener("input", () => setErr(id)));
  }

  /* =============================== BOOT ================================= */
  function boot() {
    loadImages();
    initLang();
    initMenu();
    initScrollFx();
    initReveal();
    initFilters();
    initForm();

    $("#langBtn").addEventListener("click", () =>
      setLang(state.lang === "ar" ? "en" : "ar"));
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
