// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {

  // ===== Hero Text Animation (Staggered fade + slide up) =====
  const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

  heroTimeline
    .from(".hero-subtitle", {
      y: 30,
      opacity: 0,
      duration: 0.8
    })
    .from(".hero-title", {
      y: 50,
      opacity: 0,
      duration: 1,
      // Letter-by-letter effect (optional)
    }, "-=0.5")
    .from(".hero-desc", {
      y: 30,
      opacity: 0,
      duration: 0.8
    }, "-=0.6")
    .from(".btn-row .btn", {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15
    }, "-=0.4");

  // ===== Button Hover Animation =====
  document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("mouseenter", () => {
      gsap.to(btn, { scale: 1.06, duration: 0.25, ease: "power2.out" });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { scale: 1, duration: 0.25, ease: "power2.out" });
    });
  });

});