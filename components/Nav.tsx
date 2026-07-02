"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { BrandMark, PhoneIcon } from "@/components/icons";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  /* Glas-Effekt, sobald gescrollt wird */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Aktive Sektion in der Navigation markieren */
  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Offenes Menü: Body-Scroll sperren, Escape schließt */
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled ? " is-scrolled" : ""}`} id="top">
        <div className="container nav-inner">
          <a className="brand" href="#start" aria-label="Mr. Kebap – zur Startseite">
            <BrandMark className="brand-mark" />
            <span className="brand-name">Mr.&nbsp;Kebap</span>
          </a>

          <nav className="nav-links" aria-label="Hauptnavigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={activeId === link.href.slice(1) ? "is-active" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="btn btn-ghost btn-sm nav-call" href={`tel:${site.phone}`}>
              <PhoneIcon />
              Anrufen
            </a>
            <button
              className="nav-burger"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Menü schließen" : "Menü öffnen"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="burger-line" />
              <span className="burger-line" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-menu${open ? " is-open" : ""}`}
        id="mobile-menu"
        inert={!open}
      >
        <nav className="mobile-menu-links" aria-label="Mobile Navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <p className="mono">
            {site.address.street} · {site.address.zip} {site.address.city}
          </p>
          <a className="btn btn-primary" href={`tel:${site.phone}`}>
            Jetzt anrufen
          </a>
        </div>
      </div>
    </>
  );
}
