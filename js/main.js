/* ==========================================================================
   JAIME VILCA — QUIET LUXURY INTERACTIONS & SCROLL CHOREOGRAPHY
   ========================================================================== */

(function () {
  "use strict";

  const HORIZONS = {
    "30": {
      harnessNum: 78,
      adhocNum: 46,
      harnessPath: "M12 154 C 130 140, 260 112, 404 68",
      adhocPath: "M12 162 C 140 152, 265 138, 404 124",
      harnessEndY: 68,
      adhocEndY: 124,
      note: "ILLUSTRATIVE · DAY 30"
    },
    "90": {
      harnessNum: 91,
      adhocNum: 51,
      harnessPath: "M12 154 C 130 138, 260 98, 404 36",
      adhocPath: "M12 162 C 140 146, 265 124, 404 108",
      harnessEndY: 36,
      adhocEndY: 108,
      note: "ILLUSTRATIVE · DAY 90"
    },
    "180": {
      harnessNum: 97,
      adhocNum: 44,
      harnessPath: "M12 154 C 130 140, 260 92, 404 16",
      adhocPath: "M12 162 C 140 144, 265 116, 404 130",
      harnessEndY: 16,
      adhocEndY: 130,
      note: "ILLUSTRATIVE · DAY 180"
    }
  };

  const BRIEFS = {
    harness:
      "Hi Jaime — we’re shaping AI systems for production and would love your perspective on architecture, clarity, and reliability.",
    team:
      "Hi Jaime — we’d love to help our engineering team adopt Cursor, Claude, and agentic workflows with more clarity and craft.",
    systems:
      "Hi Jaime — we’re evolving a critical cloud or payments platform and would value a conversation."
  };

  let activeStep = 0;
  let activeTopic = "harness";
  let lastScrollY = 0;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Word-by-word opacity sweep */
  function prepareSweep(el) {
    if (!el) return;
    const text = el.textContent.trim();
    el.innerHTML = text
      .split(/\s+/)
      .map((w) => `<span class="sweep-word">${w}</span>`)
      .join(" ");
  }

  function updateSweep(el, progress) {
    if (!el) return;
    const words = el.querySelectorAll(".sweep-word");
    const total = words.length;
    if (!total) return;
    words.forEach((span, i) => {
      const start = (i / total) * 0.65;
      const local = Math.max(0, Math.min(1, (progress - start) / 0.35));
      span.style.opacity = String(0.32 + local * 0.68);
    });
  }

  /* Smooth Rolling Number Animation */
  function animateNumber(el, target) {
    if (!el) return;
    const startVal = parseInt(el.textContent, 10) || target;
    if (reducedMotion || startVal === target) {
      el.textContent = String(target);
      return;
    }
    const duration = 420;
    const startTime = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(startVal + (target - startVal) * eased));
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* 3-Chapter Switcher */
  function setActiveStep(index) {
    activeStep = index;
    document.querySelectorAll(".step-heading").forEach((el) => {
      el.classList.toggle("is-active", Number(el.getAttribute("data-step")) === index);
    });
    document.querySelectorAll(".light-scene").forEach((el) => {
      el.classList.toggle("is-active", Number(el.getAttribute("data-step")) === index);
    });
    document.querySelectorAll(".step-copy").forEach((el) => {
      el.classList.toggle("is-active", Number(el.getAttribute("data-step")) === index);
    });
    document.querySelectorAll(".rail-seg").forEach((btn) => {
      const match = Number(btn.getAttribute("data-goto-step")) === index;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-selected", String(match));
    });
  }

  /* Interactive Curve Chart */
  function renderHorizon(key) {
    const data = HORIZONS[key];
    if (!data) return;

    document.querySelectorAll(".horizon-btn").forEach((btn) => {
      const active = btn.getAttribute("data-horizon") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    animateNumber(document.getElementById("fig-harness"), data.harnessNum);
    animateNumber(document.getElementById("fig-adhoc"), data.adhocNum);

    const pathH = document.getElementById("curve-harness");
    const pathA = document.getElementById("curve-adhoc");
    const dotH = document.getElementById("dot-harness");
    const dotA = document.getElementById("dot-adhoc");
    const note = document.getElementById("bench-detail");

    if (pathH) pathH.setAttribute("d", data.harnessPath);
    if (pathA) pathA.setAttribute("d", data.adhocPath);
    if (dotH) dotH.setAttribute("cy", String(data.harnessEndY));
    if (dotA) dotA.setAttribute("cy", String(data.adhocEndY));
    if (note) note.textContent = data.note;
  }

  /* Scroll Orchestration (Progress Thread, Hero Parallax, Story Beats, Steps) */
  function handleScroll() {
    const y = window.scrollY || 0;
    const docScrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    // Top 1.5px progress thread
    const progressEl = document.getElementById("scroll-progress");
    if (progressEl) {
      progressEl.style.transform = `scaleX(${Math.min(1, y / docScrollable)})`;
    }

    // Header hide/reveal & light-mode ink adaptation
    const header = document.getElementById("site-header");
    const floatingBtn = document.getElementById("floating-connect");
    const menuOpen = document.getElementById("nav-overlay")?.classList.contains("is-open");

    if (header) {
      if (!menuOpen && y > 140 && y > lastScrollY + 6) {
        header.classList.add("is-hidden");
      } else if (y < lastScrollY - 4 || y <= 140) {
        header.classList.remove("is-hidden");
      }

      const paperEl = document.getElementById("background");
      if (paperEl) {
        const rect = paperEl.getBoundingClientRect();
        header.classList.toggle("is-light-mode", rect.top < 72 && rect.bottom > 72);
      }
    }

    if (floatingBtn) {
      const heroEl = document.getElementById("hero");
      const pastHero = heroEl ? heroEl.getBoundingClientRect().bottom < window.innerHeight * 0.45 : y > 500;
      const nearBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 240;
      floatingBtn.classList.toggle("is-visible", pastHero && !nearBottom);
    }

    lastScrollY = y;

    // Subtle Hero Parallax on Desktop
    if (!reducedMotion && window.innerWidth > 1020 && !document.body.classList.contains("is-loading")) {
      const heroRatio = Math.min(1.2, y / Math.max(1, window.innerHeight));
      const w1 = document.getElementById("p-word-1");
      const w2 = document.getElementById("p-word-2");
      const w3 = document.getElementById("p-word-3");
      const portal = document.getElementById("p-portal");

      if (w1) w1.style.transform = `translate3d(${-heroRatio * 42}px, ${-heroRatio * 18}px, 0)`;
      if (w2) w2.style.transform = `translate3d(${heroRatio * 46}px, ${-heroRatio * 10}px, 0)`;
      if (w3) w3.style.transform = `translate3d(${-heroRatio * 24}px, ${-heroRatio * 34}px, 0)`;
      if (portal) portal.style.transform = `translate3d(0, ${heroRatio * 28}px, 0)`;
    }

    // Sticky Narrative Stages on Desktop
    if (window.innerWidth > 1020) {
      const story = document.getElementById("story");
      if (story) {
        const rect = story.getBoundingClientRect();
        const scrollable = Math.max(1, story.offsetHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, -rect.top / scrollable));

        const beat0 = story.querySelector('[data-beat="0"]');
        const beat1 = story.querySelector('[data-beat="1"]');
        const second = progress >= 0.48;

        if (beat0) beat0.classList.toggle("is-active", !second);
        if (beat1) beat1.classList.toggle("is-active", second);

        if (!second) {
          updateSweep(document.getElementById("sweep-1"), Math.min(1, 0.25 + progress / 0.34));
        } else {
          updateSweep(document.getElementById("sweep-2"), Math.min(1, 0.25 + (progress - 0.48) / 0.32));
        }
      }

      const steps = document.getElementById("approach");
      if (steps) {
        const rect = steps.getBoundingClientRect();
        const scrollable = Math.max(1, steps.offsetHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(0.999, -rect.top / scrollable));
        const idx = Math.min(2, Math.floor(progress * 3));
        if (idx !== activeStep) setActiveStep(idx);
      }
    } else {
      document.querySelectorAll(".sweep-word").forEach((w) => {
        w.style.opacity = "1";
      });
    }
  }

  /* Fluid Ambient Cursor Ring + Tactile Surface Glow */
  function initPointerCraft() {
    if (reducedMotion || window.matchMedia("(hover: none)").matches) return;

    const ring = document.getElementById("cursor-ring");
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    if (ring) {
      document.addEventListener("mousemove", (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        ring.classList.add("is-visible");
      });

      document.addEventListener("mouseleave", () => ring.classList.remove("is-visible"));

      const interactiveSelector = "a, button, .hero-portal, .rail-seg, .horizon-btn";
      document.addEventListener("mouseover", (e) => {
        if (e.target.closest(interactiveSelector)) ring.classList.add("is-hover");
      });
      document.addEventListener("mouseout", (e) => {
        if (e.target.closest(interactiveSelector)) ring.classList.remove("is-hover");
      });

      function animateRing() {
        currentX += (targetX - currentX) * 0.16;
        currentY += (targetY - currentY) * 0.16;
        ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        requestAnimationFrame(animateRing);
      }
      requestAnimationFrame(animateRing);
    }

    // Subtle pointer radial light on Hero Canvas & Glass Card
    function bindSurfaceGlow(containerId, glowId, radius, alpha) {
      const container = document.getElementById(containerId);
      const glow = document.getElementById(glowId);
      if (!container || !glow) return;

      container.addEventListener("mousemove", (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        glow.style.background = `radial-gradient(${radius}px circle at ${x}px ${y}px, rgba(200, 211, 224, ${alpha}), transparent 70%)`;
      });
    }

    bindSurfaceGlow("hero-canvas", "hero-glow", 460, 0.065);
    bindSurfaceGlow("glass-card", "card-glow", 320, 0.09);
  }

  /* Scroll-Triggered Reveals & Curve Self-Draw */
  function initObservers() {
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              if (entry.target.id === "glass-card") {
                entry.target.classList.add("is-drawn");
              }
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -36px 0px" }
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
      document.getElementById("glass-card")?.classList.add("is-drawn");
    }
  }

  /* Ecuador Local Clock */
  function startClock() {
    const footerClock = document.getElementById("live-clock");
    const overlayClock = document.getElementById("overlay-clock");

    function tick() {
      let str = "--:--";
      try {
        str = new Intl.DateTimeFormat("en-GB", {
          timeZone: "America/Guayaquil",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(new Date());
      } catch (_) {}
      if (footerClock) footerClock.textContent = str;
      if (overlayClock) overlayClock.textContent = `UIO · ${str}`;
    }

    tick();
    setInterval(tick, 15000);
  }

  /* Brief Composer */
  function renderBrief(topic) {
    if (!BRIEFS[topic]) return;
    activeTopic = topic;
    document.querySelectorAll(".topic-pill").forEach((pill) => {
      pill.classList.toggle("is-active", pill.getAttribute("data-topic") === topic);
    });
    const bodyEl = document.getElementById("brief-body");
    if (bodyEl) bodyEl.textContent = BRIEFS[topic];
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Whisper-quiet opening curtain release
    const curtain = document.getElementById("intro-curtain");
    const releaseIntro = () => {
      document.body.classList.remove("is-loading");
      curtain?.classList.add("is-done");
    };
    if (reducedMotion) {
      releaseIntro();
    } else {
      setTimeout(releaseIntro, 760);
    }

    prepareSweep(document.getElementById("sweep-1"));
    prepareSweep(document.getElementById("sweep-2"));

    const menuToggle = document.getElementById("menu-toggle");
    const navOverlay = document.getElementById("nav-overlay");
    const modal = document.getElementById("contact-modal");
    const modalClose = document.getElementById("modal-close");

    function setMenu(open) {
      if (!menuToggle || !navOverlay) return;
      menuToggle.setAttribute("aria-expanded", String(open));
      navOverlay.classList.toggle("is-open", open);
      navOverlay.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    function setModal(open, topic) {
      if (!modal) return;
      if (open) {
        setMenu(false);
        if (topic) renderBrief(topic);
      }
      modal.classList.toggle("is-open", open);
      modal.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    menuToggle?.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    navOverlay?.querySelectorAll("a.overlay-link").forEach((a) => {
      a.addEventListener("click", () => setMenu(false));
    });

    document.querySelectorAll(".open-contact").forEach((el) => {
      el.addEventListener("click", () => setModal(true, el.getAttribute("data-topic")));
    });

    modalClose?.addEventListener("click", () => setModal(false));
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) setModal(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setMenu(false);
        setModal(false);
      }
    });

    document.querySelectorAll(".rail-seg").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-goto-step"));
        setActiveStep(idx);
        if (window.innerWidth > 1020) {
          const steps = document.getElementById("approach");
          if (steps) {
            const scrollable = Math.max(1, steps.offsetHeight - window.innerHeight);
            window.scrollTo({ top: steps.offsetTop + (idx / 3 + 0.08) * scrollable, behavior: "smooth" });
          }
        }
      });
    });

    document.querySelectorAll(".horizon-btn").forEach((btn) => {
      btn.addEventListener("click", () => renderHorizon(btn.getAttribute("data-horizon")));
    });

    document.querySelectorAll(".topic-pill").forEach((pill) => {
      pill.addEventListener("click", () => renderBrief(pill.getAttribute("data-topic")));
    });

    const copyBtn = document.getElementById("copy-brief-btn");
    copyBtn?.addEventListener("click", async () => {
      const text = BRIEFS[activeTopic] || "";
      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      copyBtn.textContent = "COPIED ✓";
      setTimeout(() => {
        copyBtn.textContent = "COPY NOTE";
      }, 2000);
    });

    renderHorizon("180");
    renderBrief("harness");
    startClock();
    initObservers();
    initPointerCraft();
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
  });
})();
