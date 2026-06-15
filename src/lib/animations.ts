import { gsap, ScrollTrigger } from "./gsap";

export function initAnimations() {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Hero entrance - on page load
    const heroElements = document.querySelectorAll("[data-hero-animate]");
    if (heroElements.length > 0) {
      gsap.from(heroElements, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
      });
    }

    // Services - visible by default, subtle hover enhanced via CSS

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
  });

  // Cleanup on page unload
  return () => {
    mm.revert();
  };
}
