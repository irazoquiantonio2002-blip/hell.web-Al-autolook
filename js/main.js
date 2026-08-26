const WA_PHONE = "524651017050";

document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mob-menu");
  const year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();

  window.setTimeout(() => loader?.classList.add("loaded"), 1200);

  window.addEventListener("load", () => {
    window.setTimeout(() => loader?.classList.add("loaded"), 350);
  });

  const syncNavbar = () => {
    navbar?.classList.toggle("scrolled", window.scrollY > 24);
  };

  syncNavbar();
  window.addEventListener("scroll", syncNavbar, { passive: true });

  hamburger?.addEventListener("click", () => {
    const isOpen = mobileMenu?.classList.toggle("open");
    hamburger.classList.toggle("active", Boolean(isOpen));
    hamburger.setAttribute("aria-expanded", String(Boolean(isOpen)));
    document.body.classList.toggle("no-scroll", Boolean(isOpen));
  });

  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      hamburger?.classList.remove("active");
      hamburger?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");
    });
  });

  initMarquee();
  initReveal();
  initCounters();
  initWhatsAppForm();
  initHeroCanvas();
});

function initMarquee() {
  const marquee = document.getElementById("marquee");
  if (!marquee) return;

  const items = [
    "Paneles para car audio",
    "Cajones para bajos",
    "Volcanes para bocinas",
    "Mayoreo y menudeo",
    "Diseno personalizado",
    "Materiales de calidad",
    "Al Autolook Car Audio"
  ];

  const content = [...items, ...items, ...items]
    .map((item) => `<span>${item}</span>`)
    .join("");

  marquee.innerHTML = content;
}

function initReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealItems.forEach((item) => observer.observe(item));
}

function initCounters() {
  const counters = document.querySelectorAll(".stat-num[data-count]");
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.45 });

  counters.forEach((counter) => observer.observe(counter));
}

function animateCounter(counter) {
  const target = Number(counter.dataset.count || 0);
  const suffix = counter.dataset.suffix || "";
  const duration = 1200;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    counter.textContent = `${value}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
}

function initWhatsAppForm() {
  const form = document.getElementById("wa-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("f-name")?.value.trim();
    const interest = document.getElementById("f-interest")?.value;
    const message = document.getElementById("f-msg")?.value.trim();

    if (!name || !message) {
      form.reportValidity();
      return;
    }

    const text = [
      "Hola Al Autolook, visite su sitio web y quiero solicitar una cotizacion.",
      `Nombre: ${name}`,
      `Interes: ${interest}`,
      `Detalle: ${message}`
    ].join("\n");

    window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  });
}

function initHeroCanvas() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sparks = [];
  let width = 0;
  let height = 0;
  let raf = 0;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    sparks.length = 0;

    const total = Math.max(26, Math.floor(width / 28));
    for (let i = 0; i < total; i += 1) {
      sparks.push(createSpark(width, height));
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    sparks.forEach((spark) => {
      spark.x += spark.vx;
      spark.y += spark.vy;
      spark.life += 0.012;

      if (spark.x > width + 80 || spark.y < -80 || spark.life > 1) {
        Object.assign(spark, createSpark(width, height, true));
      }

      const alpha = Math.max(0, 0.62 - spark.life * 0.62);
      ctx.beginPath();
      ctx.moveTo(spark.x, spark.y);
      ctx.lineTo(spark.x - spark.vx * spark.length, spark.y - spark.vy * spark.length);
      ctx.strokeStyle = `${spark.color}${alpha})`;
      ctx.lineWidth = spark.size;
      ctx.stroke();
    });

    if (!reduceMotion) raf = requestAnimationFrame(draw);
  };

  window.addEventListener("resize", resize, { passive: true });
  resize();
  draw();

  if (reduceMotion) cancelAnimationFrame(raf);
}

function createSpark(width, height, fromLeft = false) {
  return {
    x: fromLeft ? -30 : Math.random() * width,
    y: height * (0.15 + Math.random() * 0.72),
    vx: 0.35 + Math.random() * 1.15,
    vy: -0.18 - Math.random() * 0.48,
    length: 12 + Math.random() * 22,
    size: 1 + Math.random() * 1.4,
    life: Math.random() * 0.75,
    color: ["rgba(255,210,77,", "rgba(22,217,255,", "rgba(255,59,48,"][Math.floor(Math.random() * 3)]
  };
}
