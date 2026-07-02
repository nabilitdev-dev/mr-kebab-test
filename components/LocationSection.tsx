import { site } from "@/data/site";
import { ClockIcon, PhoneIcon, PinIcon } from "@/components/icons";

export function LocationSection() {
  return (
    <section className="section section--tint" id="standort">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">Standort</p>
          <h2>Einfach zu finden. Schwer zu vergessen.</h2>
          <p className="section-lede">
            Essen vor Ort, zum Mitnehmen oder kontaktlos geliefert – wie es für
            dich passt.
          </p>
        </header>

        <div className="location-grid" data-reveal-group>
          <div className="card location-card" data-reveal>
            <h3 className="location-name">{site.name}</h3>
            <address className="location-address">
              <PinIcon holeFill="#14110D" />
              <span>
                {site.address.street}
                <br />
                {site.address.zip} {site.address.city}
                <br />
                {site.address.country}
              </span>
            </address>

            <div className="location-hours">
              <p className="hours-title">
                <ClockIcon />
                Öffnungszeiten
              </p>
              <dl className="hours-list mono">
                {site.hours.map((entry) => (
                  <div key={entry.days}>
                    <dt>{entry.days}</dt>
                    <dd>{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="location-actions">
              <a
                className="btn btn-primary"
                href={site.mapsUrl}
                target="_blank"
                rel="noopener"
              >
                Google Maps öffnen
              </a>
              <a className="btn btn-ghost" href={`tel:${site.phone}`}>
                <PhoneIcon />
                Anrufen
              </a>
            </div>
          </div>

          <a
            className="card map-card"
            data-reveal
            href={site.mapsUrl}
            target="_blank"
            rel="noopener"
            aria-label={`${site.name} auf Google Maps öffnen – ${site.address.street}, ${site.address.zip} ${site.address.city}`}
          >
            <div className="map-road map-road--h" aria-hidden="true" />
            <div className="map-road map-road--v" aria-hidden="true" />
            <div className="map-pin" aria-hidden="true">
              <span className="map-pin-pulse" />
              <PinIcon />
            </div>
            <span className="map-label mono" aria-hidden="true">
              {site.address.street}
            </span>
            <span className="map-open mono" aria-hidden="true">
              In Google Maps öffnen ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
