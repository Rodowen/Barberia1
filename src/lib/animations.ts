import { gsap, ScrollTrigger } from "./gsap";

// ── Hero parallax — ScrollTrigger scrub on [data-hero-bg] ──────────────
function heroParallax() {
  const heroBg = document.querySelector<HTMLElement>("[data-hero-bg]");
  if (!heroBg) return;

  gsap.to(heroBg, {
    y: -150,
    ease: "none",
    scrollTrigger: {
      trigger: heroBg.closest("section"),
      start: "top top",
      end: "bottom top",
      scrub: true,
      scroller: window,
    },
  });
}

// ── Hero text reveal — clip-path inset animation on [data-hero-animate] ─
function heroTextReveal() {
  const heroElements = document.querySelectorAll<HTMLElement>("[data-hero-animate]");
  if (heroElements.length === 0) return;

  // Set initial clip-path state (hidden, revealed from left)
  gsap.set(heroElements, {
    clipPath: "inset(0 100% 0 0)",
    opacity: 0,
  });

  // Animate to fully revealed
  gsap.to(heroElements, {
    clipPath: "inset(0 0% 0 0)",
    opacity: 1,
    duration: 1,
    ease: "power3.out",
    stagger: 0.2,
    delay: 0.3,
  });
}

export function initAnimations() {
  const mm = gsap.matchMedia();

  // ── Desktop + reduced-motion: no-preference ───────────────────────────
  mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
    // Parallax background scroll
    heroParallax();
    // Clip-path text reveal (load animation)
    heroTextReveal();

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  });

  // ── Mobile: parallax disabled, clip-path reveal still plays ──────────
  mm.add("(max-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    // Text reveal only (no parallax on mobile)
    heroTextReveal();

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  });

  // ── Reduced motion: show everything instantly ─────────────────────────
  mm.add("(prefers-reduced-motion: reduce)", () => {
    const heroElements = document.querySelectorAll<HTMLElement>("[data-hero-animate]");
    if (heroElements.length > 0) {
      gsap.set(heroElements, {
        clipPath: "inset(0 0% 0 0)",
        opacity: 1,
      });
    }
  });

  // ── Always-on animations (not guarded by media query) ─────────────────
  // Gallery fade-in
  const galleryItems = document.querySelectorAll("[data-gallery-item]");
  if (galleryItems.length > 0) {
    gsap.from(galleryItems, {
      scrollTrigger: {
        trigger: galleryItems[0]?.parentElement,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      scale: 0.95,
      duration: 0.5,
      ease: "power2.out",
      stagger: 0.08,
    });
  }

  // WhatsApp pulse - infinite
  const whatsappBtn = document.querySelector("[data-whatsapp-btn]");
  if (whatsappBtn) {
    gsap.to(whatsappBtn, {
      scale: 1.05,
      duration: 1,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  }

  // Cleanup on page unload
  return () => {
    mm.revert();
  };
}
