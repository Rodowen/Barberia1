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

  gsap.set(heroElements, {
    clipPath: "inset(0 100% 0 0)",
    opacity: 0,
  });

  gsap.to(heroElements, {
    clipPath: "inset(0 0% 0 0)",
    opacity: 1,
    duration: 1,
    ease: "power3.out",
    stagger: 0.2,
    delay: 0.3,
  });
}

// ── Scroll reveal — [data-scroll-reveal] opacity + y ───────────────────
function scrollReveal() {
  const revealElements = document.querySelectorAll<HTMLElement>("[data-scroll-reveal]");
  if (revealElements.length === 0) return;

  gsap.from(revealElements, {
    scrollTrigger: {
      trigger: revealElements[0]?.closest("section") || revealElements[0]?.parentElement,
      start: "top 85%",
      toggleActions: "play none none none",
    },
    opacity: 0,
    y: 30,
    duration: 0.7,
    ease: "power2.out",
    stagger: 0.12,
  });
}

// ── Magnetic hover — pointer tracking on .magnetic-hover ───────────────
function magneticHover() {
  const magneticElements = document.querySelectorAll<HTMLElement>(".magnetic-hover");
  if (magneticElements.length === 0) return;

  magneticElements.forEach((el) => {
    const maxDisplace = 20;

    const handleMouseMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * 0.3;
      const deltaY = (e.clientY - centerY) * 0.3;

      gsap.to(el, {
        x: Math.max(-maxDisplace, Math.min(maxDisplace, deltaX)),
        y: Math.max(-maxDisplace, Math.min(maxDisplace, deltaY)),
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });
    };

    el.addEventListener("pointermove", handleMouseMove);
    el.addEventListener("pointerleave", handleMouseLeave);

    // Store cleanup refs
    el._magneticCleanup = () => {
      el.removeEventListener("pointermove", handleMouseMove);
      el.removeEventListener("pointerleave", handleMouseLeave);
    };
  });
}

// ── Card tilt — rotateX/Y on .tilt-card via rAF ────────────────────────
function cardTilt() {
  const tiltCards = document.querySelectorAll<HTMLElement>(".tilt-card");
  if (tiltCards.length === 0) return;

  tiltCards.forEach((card) => {
    let rafId: number | null = null;
    let currentRotateX = 0;
    let currentRotateY = 0;
    let targetRotateX = 0;
    let targetRotateY = 0;

    const updateTilt = () => {
      // Lerp toward target
      currentRotateX += (targetRotateX - currentRotateX) * 0.15;
      currentRotateY += (targetRotateY - currentRotateY) * 0.15;

      gsap.set(card, {
        rotateX: currentRotateX,
        rotateY: currentRotateY,
      });

      // Continue until settled
      if (
        Math.abs(targetRotateX - currentRotateX) > 0.01 ||
        Math.abs(targetRotateY - currentRotateY) > 0.01
      ) {
        rafId = requestAnimationFrame(updateTilt);
      } else {
        rafId = null;
      }
    };

    const handleMouseMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      targetRotateX = ((y - centerY) / centerY) * -5;
      targetRotateY = ((x - centerX) / centerX) * 5;

      if (rafId === null) {
        rafId = requestAnimationFrame(updateTilt);
      }
    };

    const handleMouseLeave = () => {
      targetRotateX = 0;
      targetRotateY = 0;
      if (rafId === null) {
        rafId = requestAnimationFrame(updateTilt);
      }
    };

    card.addEventListener("pointermove", handleMouseMove);
    card.addEventListener("pointerleave", handleMouseLeave);

    card._tiltCleanup = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      card.removeEventListener("pointermove", handleMouseMove);
      card.removeEventListener("pointerleave", handleMouseLeave);
    };
  });
}

// ── Cursor glow — follows mouse in hero section ────────────────────────
function cursorGlow() {
  const hero = document.querySelector<HTMLElement>("#hero");
  const glow = document.querySelector<HTMLElement>("[data-cursor-glow]");
  if (!hero || !glow) return;

  const handleMouseMove = (e: PointerEvent) => {
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    glow.style.left = `${x}px`;
    glow.style.top = `${y}px`;
    glow.classList.add("active");
  };

  const handleMouseLeave = () => {
    glow.classList.remove("active");
  };

  hero.addEventListener("pointermove", handleMouseMove);
  hero.addEventListener("pointerleave", handleMouseLeave);

  return () => {
    hero.removeEventListener("pointermove", handleMouseMove);
    hero.removeEventListener("pointerleave", handleMouseLeave);
  };
}

// ── Type declarations for cleanup refs ─────────────────────────────────
declare global {
  interface HTMLElement {
    _magneticCleanup?: () => void;
    _tiltCleanup?: () => void;
  }
}

export function initAnimations() {
  const mm = gsap.matchMedia();
  let cursorCleanup: (() => void) | undefined;

  // ── Desktop + reduced-motion: no-preference ───────────────────────────
  mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
    heroParallax();
    heroTextReveal();
    scrollReveal();
    magneticHover();
    cardTilt();
    cursorCleanup = cursorGlow();

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      document.querySelectorAll<HTMLElement>(".magnetic-hover").forEach((el) => {
        el._magneticCleanup?.();
      });
      document.querySelectorAll<HTMLElement>(".tilt-card").forEach((el) => {
        el._tiltCleanup?.();
      });
      cursorCleanup?.();
    };
  });

  // ── Mobile: parallax disabled, reveals + text reveal still play ───────
  mm.add("(max-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    heroTextReveal();
    scrollReveal();
    // No magnetic/tilt on mobile — no hover capability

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
    const revealElements = document.querySelectorAll<HTMLElement>("[data-scroll-reveal]");
    if (revealElements.length > 0) {
      gsap.set(revealElements, { opacity: 1, y: 0 });
    }
  });

  // ── Always-on animations (not guarded by media query) ─────────────────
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
