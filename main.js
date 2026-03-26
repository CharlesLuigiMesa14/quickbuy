/* ============================================
   QUICKBUY.XYZ V4 — Main Script
   ============================================ */
(function () {
  "use strict";
  let tuneParticlesByTheme = null;

  window.addEventListener("load", () => {
    initCryptoParticles();
    entrance();
  });

  function entrance() {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.to(".app", { opacity: 1, duration: 0.3 })
      .fromTo(".top-nav", { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.45 }, "-=0.06")
      .fromTo(".logo", { opacity: 0, y: -28, scale: 0.85 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.3)" }, "-=0.2")
      .fromTo(".card", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 }, "-=0.35")
      .fromTo(".play-soon", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35 }, "-=0.22")
      .fromTo(".roadmap", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.45 }, "-=0.15")
      .fromTo(".stack-card", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.06 }, "-=0.3")
      .fromTo(".foot", { opacity: 0 }, { opacity: 1, duration: 0.25 }, "-=0.06");

    gsap.to(".stack-card.is-live", {
      boxShadow: "0 0 26px rgba(112,255,132,.24), inset 0 0 0 1px rgba(132,255,122,.34)",
      duration: 1.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }

  /* Card tilt + shine */
  document.querySelectorAll(".card:not(.card-static)").forEach((c) => {
    c.addEventListener("mousemove", (e) => {
      const r = c.getBoundingClientRect();
      const rx = ((e.clientY - r.top - r.height / 2) / r.height) * -3.5;
      const ry = ((e.clientX - r.left - r.width / 2) / r.width) * 3.5;
      gsap.to(c, {
        rotateX: rx, rotateY: ry,
        duration: 0.3, ease: "power2.out",
        transformPerspective: 700,
      });
    });

    c.addEventListener("mouseleave", () => {
      gsap.to(c, {
        rotateX: 0, rotateY: 0,
        duration: 0.45, ease: "elastic.out(1,0.6)",
      });
    });

    const sh = c.querySelector(".card-shine");
    if (sh) {
      c.addEventListener("mousemove", (e) => {
        const r = c.getBoundingClientRect();
        sh.style.left = ((e.clientX - r.left) / r.width) * 100 - 25 + "%";
      });
    }
  });

  document.querySelectorAll(".stack-card").forEach((c) => {
    c.addEventListener("mousemove", (e) => {
      const r = c.getBoundingClientRect();
      const rx = ((e.clientY - r.top - r.height / 2) / r.height) * -2.4;
      const ry = ((e.clientX - r.left - r.width / 2) / r.width) * 2.4;
      gsap.to(c, {
        rotateX: rx,
        rotateY: ry,
        duration: 0.24,
        ease: "power2.out",
        transformPerspective: 850,
      });
    });
    c.addEventListener("mouseleave", () => {
      gsap.to(c, { rotateX: 0, rotateY: 0, duration: 0.4, ease: "power2.out" });
    });
  });

  /* Coming Soon modal */
  window.showComingSoon = function (name) {
    const m = document.getElementById("modal");
    const f = document.getElementById("moFeat");
    if (!m || !f) return;
    f.textContent = name || "Feature";
    m.classList.add("on");

    gsap.fromTo(".mo-ico", { scale: 0 }, { scale: 1, duration: 0.4, ease: "back.out(1.8)", delay: 0.05 });
    gsap.fromTo(".mo-h", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, delay: 0.1 });
    gsap.fromTo(".mo-p", { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.3, delay: 0.18 });
    gsap.fromTo(".mo-line", { scaleX: 0 }, { scaleX: 1, duration: 0.3, delay: 0.22 });
    gsap.fromTo(".mo-soc", { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.3, delay: 0.28 });
  };

  window.hideComingSoon = function () {
    const m = document.getElementById("modal");
    if (!m) return;
    gsap.to(".mo-box", {
      scale: 0.86, opacity: 0, duration: 0.22, ease: "power2.in",
      onComplete: () => {
        m.classList.remove("on");
        gsap.set(".mo-box", { scale: 1, opacity: 1 });
      },
    });
  };

  document.getElementById("modal")?.addEventListener("click", (e) => {
    if (e.target.id === "modal") hideComingSoon();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideComingSoon();
  });

  /* Theme lock: dark mode only */
  document.documentElement.dataset.theme = "dark";

  /* Music toggle placeholder */
  let musicOn = false;
  window.toggleMusic = function () {
    const btn = document.getElementById("muBtn");
    if (!btn) return;
    musicOn = !musicOn;
    btn.classList.toggle("on", musicOn);
  };

  /* Logo bounce on hover */
  const logo = document.getElementById("mainLogo");
  if (logo) {
    logo.addEventListener("mouseenter", () => {
      gsap.to(".logo-image-main", { y: -4, duration: 0.2, ease: "power2.out" });
      gsap.to(".logo-image-main", { y: 0, duration: 0.42, ease: "back.out(2)", delay: 0.2 });
    });
  }

  function initCryptoParticles() {
    const canvas = document.getElementById("cryptoParticles");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let particles = [];
    let rafId = 0;

    const symbols = ["$", "0", "1", "B", "E", "T", "H", "%", "+"];
    const cfg = {
      count: 60,
      speedMin: 0.2,
      speedMax: 0.9,
      sizeMin: 10,
      sizeMax: 18,
    };

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      particles = Array.from({ length: cfg.count }, createParticle);
    }

    function createParticle() {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vy: cfg.speedMin + Math.random() * (cfg.speedMax - cfg.speedMin),
        size: cfg.sizeMin + Math.random() * (cfg.sizeMax - cfg.sizeMin),
        alpha: 0.14 + Math.random() * 0.25,
        char: symbols[Math.floor(Math.random() * symbols.length)],
        green: Math.random() > 0.4,
      };
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const isDark = document.documentElement.getAttribute("data-theme") !== "light";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "700 14px Orbitron, sans-serif";

      for (const p of particles) {
        p.y += p.vy;
        if (p.y > h + 24) {
          p.y = -24;
          p.x = Math.random() * w;
          p.char = symbols[Math.floor(Math.random() * symbols.length)];
          p.green = Math.random() > 0.4;
        }

        const color = isDark
          ? (p.green ? `rgba(53,205,165,${p.alpha})` : `rgba(255,180,70,${p.alpha * 0.9})`)
          : (p.green ? `rgba(36,145,113,${p.alpha * 0.6})` : `rgba(168,95,42,${p.alpha * 0.55})`);

        ctx.fillStyle = color;
        ctx.font = `700 ${p.size}px Orbitron, sans-serif`;
        ctx.fillText(p.char, p.x, p.y);
      }
      rafId = window.requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    draw();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        draw();
      }
    });

    tuneParticlesByTheme = function () {
      cfg.count = 64;
      cfg.speedMin = 0.22;
      cfg.speedMax = 0.92;
      particles = Array.from({ length: cfg.count }, createParticle);
    };

    tuneParticlesByTheme();
  }
})();
