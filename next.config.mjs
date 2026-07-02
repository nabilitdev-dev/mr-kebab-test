/** @type {import('next').NextConfig} */

// Beim Deploy auf GitHub Pages liegt die Seite unter einem Unterpfad
// (z. B. /mr-kebab-test). Der Pfad kommt im Workflow aus der Umgebungs-
// variable PAGES_BASE_PATH (Ausgabe von actions/configure-pages).
// Lokal ist die Variable leer -> die App läuft normal unter "/".
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  // Statischer Export -> erzeugt ./out für GitHub Pages/Netlify/Vercel.
  output: "export",
  // GitHub Pages hat keinen Bild-Optimierungs-Server.
  images: {
    unoptimized: true,
  },
  basePath,
  assetPrefix: basePath || undefined,
  // Pro Route ein Ordner mit index.html -> saubere URLs auf Pages.
  trailingSlash: true,
};

export default nextConfig;
