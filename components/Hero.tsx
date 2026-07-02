import type { CSSProperties } from "react";
import { site } from "@/data/site";
import {
  BagIcon,
  ChevronDownIcon,
  PackageIcon,
  PinIcon,
  RouteIcon,
  StarIcon,
  UtensilsIcon,
} from "@/components/icons";

/* Scheiben des Spießes: Breite (Kegelform) + Animationsversatz */
const SLICES: Array<{ w: number; d: number }> = [
  { w: 0.96, d: 0.05 },
  { w: 1.0, d: 0.42 },
  { w: 0.98, d: 0.18 },
  { w: 0.95, d: 0.61 },
  { w: 0.99, d: 0.3 },
  { w: 0.93, d: 0.74 },
  { w: 0.9, d: 0.11 },
  { w: 0.94, d: 0.53 },
  { w: 0.88, d: 0.26 },
  { w: 0.84, d: 0.67 },
  { w: 0.86, d: 0.08 },
  { w: 0.79, d: 0.46 },
  { w: 0.73, d: 0.83 },
  { w: 0.66, d: 0.21 },
  { w: 0.57, d: 0.58 },
  { w: 0.46, d: 0.36 },
];

/* Glutpartikel: Position, Dauer, Verzögerung, seitliche Drift */
const EMBERS: Array<{ x: string; t: string; d: string; drift: string }> = [
  { x: "22%", t: "4.6s", d: "0s", drift: "18px" },
  { x: "48%", t: "5.4s", d: "1.2s", drift: "-14px" },
  { x: "70%", t: "4.1s", d: "2.1s", drift: "10px" },
  { x: "34%", t: "6.2s", d: "2.9s", drift: "-22px" },
  { x: "60%", t: "5.0s", d: "3.6s", drift: "16px" },
  { x: "82%", t: "5.8s", d: "1.7s", drift: "-8px" },
];

const services = [
  { label: "Essen vor Ort", icon: UtensilsIcon },
  { label: "Zum Mitnehmen", icon: BagIcon },
  { label: "Kontaktlose Lieferung", icon: PackageIcon },
];

export function Hero() {
  return (
    <section className="hero" id="start">
      <div className="hero-glow hero-glow--ember" aria-hidden="true" />
      <div className="hero-glow hero-glow--side" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow" data-reveal>
            Döner · Dürüm · Hausgemachte Soßen
          </p>

          <h1 className="hero-title" data-reveal data-reveal-delay="1">
            Der <em>beste</em> Döner
            <br /> in Unterschleißheim.
          </h1>

          <p className="hero-sub" data-reveal data-reveal-delay="2">
            Frisches Gemüse. Perfekt gewürztes Fleisch. Hausgemachte Soßen.
          </p>

          <div className="hero-cta" data-reveal data-reveal-delay="3">
            <a className="btn btn-primary" href="#speisekarte">
              Speisekarte ansehen
            </a>
            <a
              className="btn btn-ghost"
              href={site.mapsUrl}
              target="_blank"
              rel="noopener"
            >
              <RouteIcon />
              Route planen
            </a>
          </div>

          <div
            className="hero-proof glass"
            data-reveal
            data-reveal-delay="4"
            role="group"
            aria-label="Bewertung und Adresse"
          >
            <span className="proof-rating">
              <StarIcon className="icon-star" />
              <strong>{site.rating.display}</strong>
            </span>
            <span className="proof-divider" aria-hidden="true" />
            <span className="proof-count">{site.rating.count}+ Bewertungen</span>
            <span className="proof-divider" aria-hidden="true" />
            <span className="proof-place">
              <PinIcon />
              {site.address.street}, {site.address.city}
            </span>
          </div>

          <ul className="hero-services" data-reveal data-reveal-delay="5">
            {services.map(({ label, icon: Icon }) => (
              <li key={label}>
                <Icon />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Signature-Element: der Spieß – pures CSS */}
        <div className="hero-art" data-parallax="0.1" aria-hidden="true">
          <div className="spit">
            <div className="spit-glow" />
            <div className="spit-rod" />
            <div className="spit-stack">
              {SLICES.map((slice, index) => (
                <span
                  key={index}
                  style={{ "--w": slice.w, "--d": slice.d } as CSSProperties}
                />
              ))}
            </div>
            {EMBERS.map((ember, index) => (
              <span
                key={index}
                className="ember"
                style={
                  {
                    "--x": ember.x,
                    "--t": ember.t,
                    "--d": ember.d,
                    "--drift": ember.drift,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#vorteile" aria-label="Nach unten scrollen">
        <ChevronDownIcon />
      </a>
    </section>
  );
}
