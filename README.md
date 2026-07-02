# Mr. Kebap – Website

Statische Premium-Website für **Mr. Kebap**, Morsestraße 1, 85716 Unterschleißheim.
Pure HTML5 / CSS3 / Vanilla JavaScript – kein Build-Schritt, keine Abhängigkeiten.

## Struktur

```
/
├── index.html          # Komplette Seite (SEO, Open Graph, JSON-LD)
├── style.css           # Design-System, Layout, Animationen
├── script.js           # Navigation, Scroll-Reveal, Parallax, Zähler
├── assets/
│   ├── favicon.svg     # Marken-Icon (Spieß)
│   └── images/         # Platz für Food-Fotografie & OG-Bild
└── README.md
```

## Lokal ansehen

Einfach `index.html` im Browser öffnen – oder mit einem Mini-Server:

```bash
npx serve .
```

## Deployment

**Netlify:** Ordner auf [app.netlify.com/drop](https://app.netlify.com/drop) ziehen – fertig.

**Vercel:** `npx vercel` im Projektordner ausführen (Framework: „Other“).

**GitHub Pages:** Repo erstellen, pushen, dann *Settings → Pages → Deploy from branch* (`main`, Ordner `/`).

## Vor dem Livegang (TODOs im Code markiert)

- Echte Telefonnummer eintragen (`tel:`-Links in `index.html`)
- Echte Öffnungszeiten prüfen (Standort-Sektion + Footer)
- Domain in `<link rel="canonical">`, Open-Graph-Tags und JSON-LD setzen
- OG-Bild (1200×630 px) unter `assets/images/og-cover.jpg` ablegen
- Social-Media-Profile im Footer verlinken
- Impressum & Datenschutz ergänzen (Pflicht in Deutschland)
