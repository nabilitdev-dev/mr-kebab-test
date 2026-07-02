"use client";

import { useEffect } from "react";

/**
 * Globale Scroll-Effekte: Reveal-Animationen und Hero-Parallax.
 * Rendert nichts – hängt sich nur an die per data-Attribut markierten
 * Elemente. `prefers-reduced-motion` wird respektiert.
 */
export function ScrollEffects() {
  useEffect(() => {
    // Erst mit JS werden Elemente versteckt (Progressive Enhancement).
    document.documentElement.classList.add("js");

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    // Gestaffelte Verzögerung innerhalb von Gruppen (Cards nacheinander)
    document
      .querySelectorAll<HTMLElement>("[data-reveal-group]")
      .forEach((group) => {
        group
          .querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach((el, index) => {
            el.style.setProperty("--reveal-delay", String(index));
          });
      });

    // Explizite Verzögerung (Hero-Sequenz)
    revealEls.forEach((el) => {
      const delay = el.getAttribute("data-reveal-delay");
      if (delay) el.style.setProperty("--reveal-delay", delay);
    });

    let revealObserver: IntersectionObserver | undefined;
    if (!prefersReduced && "IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach((el) => revealObserver?.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("revealed"));
    }

    // Parallax (Hero-Spieß)
    const parallaxEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    );
    let ticking = false;

    const onScroll = () => {
      if (prefersReduced || ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        parallaxEls.forEach((el) => {
          const speed = parseFloat(el.getAttribute("data-parallax") ?? "0");
          el.style.transform = `translateY(${(y * speed).toFixed(1)}px)`;
        });
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      revealObserver?.disconnect();
    };
  }, []);

  return null;
}
