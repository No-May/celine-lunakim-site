/* Céline Lunakim — Minimal Vanilla JS (strict CSP, DOM API only) */
(function () {
  "use strict";

  // 1. Mobile Navigation Drawer
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navToggleLabel = document.querySelector("[data-nav-toggle-label]");
  const siteNav = document.querySelector("[data-site-nav]");

  if (navToggle && siteNav) {
    const closeNav = () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      if (navToggleLabel) navToggleLabel.textContent = "Menu";
      document.body.classList.remove("no-scroll");
    };

    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (navToggleLabel) navToggleLabel.textContent = open ? "Fermer" : "Menu";
      document.body.classList.toggle("no-scroll", open);
    });

    document.addEventListener("click", (event) => {
      if (
        siteNav.classList.contains("is-open") &&
        !siteNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeNav();
      }
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  // 2. Smooth Sliding Hero Parallax (desktop & mobile, respects reduced motion)
  const parallaxImg = document.querySelector("[data-parallax-hero]");
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (parallaxImg && !reducedMotion) {
    const heroSection = parallaxImg.closest("[data-parallax-wrap]") || parallaxImg.closest(".hero");
    let ticking = false;

    const updateParallax = () => {
      ticking = false;
      if (!heroSection) return;
      const rect = heroSection.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const maxShift = Math.min(90, heroSection.offsetHeight * 0.3);
      const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(1, heroSection.offsetHeight)));
      const shiftY = Math.round(progress * maxShift * 10) / 10;
      parallaxImg.style.transform = "translate3d(0, " + shiftY + "px, 0)";
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  // 3. Portfolio Category Filtering
  const filterButtons = document.querySelectorAll("[data-filter]");
  const portfolioItems = document.querySelectorAll("[data-category]");

  if (filterButtons.length > 0 && portfolioItems.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter") || "all";
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });

        portfolioItems.forEach((item) => {
          const cat = item.getAttribute("data-category") || "";
          const visible = selected === "all" || cat === selected;
          item.classList.toggle("is-hidden", !visible);
        });
      });
    });
  }

  // 4. Accessible Lightbox (DOM textContent / attributes only)
  const lightbox = document.querySelector("[data-lightbox]");
  const triggers = Array.from(document.querySelectorAll("[data-lightbox-trigger]"));

  if (lightbox && triggers.length > 0) {
    const lbImg = lightbox.querySelector("[data-lightbox-img]");
    const lbTitle = lightbox.querySelector("[data-lightbox-title]");
    const lbSub = lightbox.querySelector("[data-lightbox-sub]");
    const btnClose = lightbox.querySelector("[data-lightbox-close]");
    const btnPrev = lightbox.querySelector("[data-lightbox-prev]");
    const btnNext = lightbox.querySelector("[data-lightbox-next]");

    let activeIndex = 0;
    let lastFocused = null;

    const getVisibleTriggers = () =>
      triggers.filter((t) => {
        const item = t.closest("[data-category]");
        return !item || !item.classList.contains("is-hidden");
      });

    const renderSlide = (list, idx) => {
      if (!list.length || !lbImg || !lbTitle || !lbSub) return;
      activeIndex = (idx + list.length) % list.length;
      const trigger = list[activeIndex];
      const img = trigger.querySelector("img");
      if (img) {
        lbImg.setAttribute("src", img.getAttribute("src") || "");
        lbImg.setAttribute("alt", img.getAttribute("alt") || "");
      }
      lbTitle.textContent = trigger.getAttribute("data-title") || "";
      lbSub.textContent = trigger.getAttribute("data-subtitle") || "";
    };

    const openLightbox = (trigger) => {
      const list = getVisibleTriggers();
      const idx = Math.max(0, list.indexOf(trigger));
      lastFocused = trigger;
      renderSlide(list, idx);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      if (btnClose) btnClose.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => openLightbox(trigger));
    });

    if (btnClose) btnClose.addEventListener("click", closeLightbox);
    if (btnPrev) {
      btnPrev.addEventListener("click", () => {
        renderSlide(getVisibleTriggers(), activeIndex - 1);
      });
    }
    if (btnNext) {
      btnNext.addEventListener("click", () => {
        renderSlide(getVisibleTriggers(), activeIndex + 1);
      });
    }

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") renderSlide(getVisibleTriggers(), activeIndex - 1);
      if (event.key === "ArrowRight") renderSlide(getVisibleTriggers(), activeIndex + 1);
    });
  }
})();
