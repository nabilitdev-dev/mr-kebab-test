"use client";

import { useEffect, useRef, useState } from "react";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";
import { StarIcon } from "@/components/icons";

const STARS = [0, 1, 2, 3, 4];

export function Reviews() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState<number>(site.rating.count);

  /* Sterne füllen + Zähler hochlaufen lassen, sobald das Panel sichtbar wird */
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setVisible(true);

        if (prefersReduced) return;
        const target = site.rating.count;
        const duration = 1100;
        let start: number | null = null;
        const step = (timestamp: number) => {
          if (start === null) start = timestamp;
          const progress = Math.min((timestamp - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
          setCount(Math.round(eased * target));
          if (progress < 1) window.requestAnimationFrame(step);
        };
        setCount(0);
        window.requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );

    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  const fillWidth = visible ? `${(site.rating.value / 5) * 100}%` : "0%";

  return (
    <section className="section" id="bewertungen">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">Google-Bewertungen</p>
          <h2>Was unsere Gäste sagen</h2>
        </header>

        <div className="reviews-grid">
          <div className="card score-panel" data-reveal ref={panelRef}>
            <p
              className="score-value"
              aria-label={`Bewertung: ${site.rating.display} von 5 Sternen`}
            >
              {site.rating.display}
            </p>
            <div className="stars" aria-hidden="true">
              <div className="stars-base">
                {STARS.map((i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <div className="stars-fill" style={{ width: fillWidth }}>
                {STARS.map((i) => (
                  <StarIcon key={i} />
                ))}
              </div>
            </div>
            <p className="score-count">
              <span className="score-count-number">{count}</span>+ Bewertungen auf
              Google
            </p>
            <p className="score-note mono">Stand: Juli 2026</p>
          </div>

          <div className="reviews-cards" data-reveal-group>
            {reviews.map((review) => (
              <blockquote className="card review-card" data-reveal key={review.text}>
                <div className="review-stars" aria-label="5 von 5 Sternen">
                  ★★★★★
                </div>
                <p className="review-text">{review.text}</p>
                <footer className="review-source mono">{review.source}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
