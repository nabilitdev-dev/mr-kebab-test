# Mr. Kebap – Website

Premium-Website für **Mr. Kebap**, Morsestraße 1, 85716 Unterschleißheim.
Next.js (App Router, TypeScript) mit **statischem Export** – kein Server nötig,
deploybar auf GitHub Pages, Netlify oder Vercel.

## Struktur

```
/
├── app/
│   ├── layout.tsx        # Metadata, Fonts (next/font), JSON-LD, Nav + Footer
│   ├── page.tsx          # Setzt die Sektionen zusammen
│   ├── globals.css       # Design-System, Layout, Animationen
│   └── icon.svg          # Favicon (Spieß-Marke)
├── components/           # Hero, Speisekarte, Bewertungen, Standort, …
├── data/                 # Stammdaten: site.ts, menu.ts, reviews.ts
├── public/images/        # Platz für Food-Fotografie & OG-Bild
├── .github/workflows/    # Deploy auf GitHub Pages
└── next.config.mjs       # output: "export" + basePath für Pages
```

Inhalte (Preise, Öffnungszeiten, Adresse, Bewertungen) werden zentral in
`data/` gepflegt – die Komponenten lesen nur daraus.

## Entwicklung

```bash
npm install
npm run dev        # http://localhost:3020
```

## Build (statischer Export)

```bash
npm run build      # erzeugt ./out
```

## Deployment

**GitHub Pages (automatisch):** Bei jedem Push auf `main` baut der Workflow
`.github/workflows/nextjs.yml` die Seite und deployt sie. Einmalig aktivieren:
*Settings → Pages → Source: „GitHub Actions“*. Der Unterpfad
(z. B. `/mr-kebab-test`) wird automatisch als `basePath` gesetzt.

**Netlify:** Build-Command `npm run build`, Publish-Directory `out`.

**Vercel:** Repo importieren – Framework „Next.js“ wird erkannt, fertig.

## Vor dem Livegang (TODOs im Code markiert)

- Echte Telefonnummer und E-Mail in `data/site.ts` eintragen
- Echte Öffnungszeiten in `data/site.ts` prüfen
- Domain in `data/site.ts` (`url`) setzen → Canonical/OG/JSON-LD
- OG-Bild (1200×630 px) unter `public/images/og-cover.jpg` ablegen
- Social-Media-Profile im Footer verlinken
- Impressum & Datenschutz ergänzen (Pflicht in Deutschland)
