import { site } from "@/data/site";
import { BrandMark } from "@/components/icons";

export function Footer() {
  /* Statischer Export: das Jahr wird zur Build-Zeit eingesetzt. */
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#start" aria-label="Mr. Kebap – nach oben">
              <BrandMark className="brand-mark" />
              <span className="brand-name">Mr.&nbsp;Kebap</span>
            </a>
            <p className="footer-tagline">
              Döner, wie er sein muss.
              <br />
              Frisch, ehrlich, hausgemacht.
            </p>
          </div>

          <div className="footer-col">
            <p className="footer-title mono">Kontakt</p>
            <ul>
              <li>{site.address.street}</li>
              <li>
                {site.address.zip} {site.address.city}
              </li>
              <li>
                <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-title mono">Öffnungszeiten</p>
            <ul>
              {site.hours.map((entry) => (
                <li key={entry.days}>
                  {entry.days}&nbsp;{entry.time}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-title mono">Folge uns</p>
            <ul>
              {/* TODO: Echte Social-Media-Profile verlinken */}
              <li>
                <a href="#">Instagram</a>
              </li>
              <li>
                <a href="#">Facebook</a>
              </li>
              <li>
                <a href="#">TikTok</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bar">
          <p>
            © {year} {site.name} · {site.address.city}
          </p>
          <p className="footer-legal">
            <a href="#">Impressum</a>
            <a href="#">Datenschutz</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
