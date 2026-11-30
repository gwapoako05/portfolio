/* ==========================================================================
   Portfolio interactivity (vanilla JS, no dependencies)
   1. Mobile navigation toggle
   2. Smooth scrolling + active link highlighting
   3. Theme toggle (persisted)
   4. Project filter
   5. Scroll-reveal with IntersectionObserver
   6. Stats count-up
   7. Image lightbox
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Mobile navigation ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");

  function setNav(open) {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  navToggle.addEventListener("click", function () {
    setNav(navToggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setNav(false);
      navToggle.focus();
    }
  });

  /* Reset the panel if the viewport grows past the mobile breakpoint */
  window.matchMedia("(min-width: 880px)").addEventListener("change", function (e) {
    if (e.matches) setNav(false);
  });

  /* ---------- 2. Smooth scrolling ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      history.pushState(null, "", id);
      setNav(false);
      /* Move focus so keyboard and screen reader users land in the section */
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });

  /* Highlight the nav link for the section in view */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- 3. Theme toggle ---------- */
  var themeBtn = document.getElementById("theme-toggle");

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    try { localStorage.setItem("theme", theme); } catch (err) { /* storage unavailable */ }
  }

  /* First visit: follow the operating system preference */
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (err) { /* ignore */ }
  if (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  } else {
    themeBtn.setAttribute("aria-label", currentTheme() === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }

  function toggleTheme() { applyTheme(currentTheme() === "dark" ? "light" : "dark"); }
  themeBtn.addEventListener("click", toggleTheme);

  /* Keyboard shortcut: T (ignored while typing in a field) */
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || e.target.isContentEditable) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "t" || e.key === "T") toggleTheme();
  });

  /* ---------- 4. Project filter ---------- */
  /* After a card finishes its slow reveal, hand it over to the short hover
     transitions (.is-done) so hover lift does not inherit the 600ms reveal timing. */
  function markDoneOnReveal(el) {
    function onEnd(e) {
      if (e.target !== el || e.propertyName !== "opacity") return;
      el.classList.add("is-done");
      el.removeEventListener("transitionend", onEnd);
    }
    el.addEventListener("transitionend", onEnd);
  }

  var filterButtons = document.querySelectorAll(".filter");
  var projectsGrid = document.getElementById("projects-grid");
  var cards = document.querySelectorAll("#projects-grid .project");
  var emptyState = document.getElementById("empty-state");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");

      filterButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      var visible = 0;
      cards.forEach(function (card) {
        var tags = (card.getAttribute("data-tags") || "").split(" ");
        var show = filter === "all" || tags.indexOf(filter) !== -1;
        card.hidden = !show;
        if (show) {
          card.style.setProperty("--n", String(visible)); /* stagger position */
          visible += 1;
          card.classList.add("is-visible"); /* never leave a revealed card invisible */
          card.classList.add("is-done");    /* filtered cards animate via .is-filtering instead */
        }
      });
      emptyState.hidden = visible !== 0;

      /* Replay the short cascade on the cards that remain */
      projectsGrid.classList.remove("is-filtering");
      void projectsGrid.offsetWidth; /* restart the animation */
      projectsGrid.classList.add("is-filtering");
    });
  });

  /* ---------- 5. Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var io = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains("card")) markDoneOnReveal(entry.target);
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- 6. Stats count-up (first visit delight; skipped for reduced motion) ---------- */
  if (!prefersReducedMotion) {
    document.querySelectorAll(".stats dd").forEach(function (dd) {
      var target = parseInt(dd.textContent, 10);
      if (isNaN(target)) return;
      var duration = 900;
      var startDelay = 700; /* lets the hero entrance finish first */
      dd.textContent = "0";

      setTimeout(function () {
        var t0 = null;
        function step(ts) {
          if (t0 === null) t0 = ts;
          var p = Math.min((ts - t0) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 5); /* ease-out */
          dd.textContent = String(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }, startDelay);
    });
  }

  /* ---------- 7. Image lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");

  if (lightbox && lightboxImg) {
    document.querySelectorAll(".zoom").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        lightbox.showModal();
      });
    });

    /* Clicking the backdrop or the close button closes it (Esc works by default) */
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target.classList.contains("lightbox-close")) {
        lightbox.close();
      }
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();