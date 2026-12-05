document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap === "undefined") {
    console.error("❌ GSAP load nahi hua");
    return;
  }

  // ===== ScrollTrigger register (sirf agar available ho) =====
  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // ===== Current page detect karein =====
  const page = window.location.pathname.split("/").pop() || "index.html";

  // ============================================================
  // HOME PAGE — Hero animation
  // ============================================================
  if (page === "index.html" || page === "") {
    const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

    heroTimeline
      .from(".hero-subtitle", { y: 30, opacity: 0, duration: 0.8 })
      .from(".hero-title", { y: 50, opacity: 0, duration: 1 }, "-=0.5")
      .from(".hero-desc", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
      .from(".btn-row .btn", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15
      }, "-=0.4");
  }

  // ============================================================
  // PROJECTS PAGE — Heading + Cards + Hover
  // ============================================================
  if (page === "projects.html") {
    const hasScrollTrigger = typeof ScrollTrigger !== "undefined";

    // ---- Heading ----
    gsap.from(".projects-section h1", {
      ...(hasScrollTrigger && {
        scrollTrigger: { trigger: ".projects-section", start: "top 90%" }
      }),
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      clearProps: "opacity,transform"   // ✅ animation ke baad style clean
    });

    // ---- Intro text ----
    gsap.from(".project-intro", {
      ...(hasScrollTrigger && {
        scrollTrigger: { trigger: ".projects-section", start: "top 90%" }
      }),
      y: 30,
      opacity: 0,
      duration: 0.8,
      delay: hasScrollTrigger ? 0 : 0.15,
      ease: "power3.out",
      clearProps: "opacity,transform"
    });

    // ---- Cards (ek hi baar!) ----
    gsap.from(".project", {
      ...(hasScrollTrigger && {
        scrollTrigger: { trigger: ".projects", start: "top 90%" }
      }),
      y: 60,
      opacity: 0,
      scale: 0.96,
      duration: 0.9,
      stagger: 0.15,
      delay: hasScrollTrigger ? 0 : 0.3,
      ease: "power3.out",
      clearProps: "opacity,transform"   // ✅ FINAL FIX
    });

    // ---- Hover lift ----
    document.querySelectorAll(".project").forEach(card => {
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -10,
          scale: 1.03,
          boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
          duration: 0.3,
          ease: "power2.out"
        });
      });
      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          duration: 0.3,
          ease: "power2.out"
        });
      });
    });
  }

  // ============================================================
  // GLOBAL — Button hover (sirf jahan .btn ho)
  // ============================================================
  document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("mouseenter", () => {
      gsap.to(btn, { scale: 1.06, duration: 0.25, ease: "power2.out" });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { scale: 1, duration: 0.25, ease: "power2.out" });
    });
  });
});
const chips = document.querySelectorAll('.chip');
const projects = document.querySelectorAll('.project');

chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
        const filter = chip.dataset.filter;

        chips.forEach(function (c) {
            c.classList.remove('active');
        });
        chip.classList.add('active');

        projects.forEach(function (project) {
            const show = filter === 'all' || project.dataset.cat === filter;
            project.hidden = !show;
        });
    });
});
const form = document.getElementById('contact-form');

if (form) {
    const status = document.getElementById('form-status');

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            status.textContent = 'Please fill in all fields correctly.';
            form.reportValidity();
            return;
        }

        status.textContent = 'Thank you! Your message has been sent.';
        form.reset();
    });
}
const root = document.documentElement;
const themeBtn = document.querySelector('.theme-btn');

try {
    root.dataset.theme = localStorage.getItem('theme') || 'light';
} catch (e) {
    root.dataset.theme = 'light';
}

if (themeBtn) {
    themeBtn.addEventListener('click', function () {
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;

        try {
            localStorage.setItem('theme', next);
        } catch (e) {}
    });
}