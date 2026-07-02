/** Zentrale Stammdaten – hier pflegen, überall aktuell. */

export const site = {
  name: "Mr. Kebap",
  tagline: "Döner, wie er sein muss. Frisch, ehrlich, hausgemacht.",
  address: {
    street: "Morsestraße 1",
    zip: "85716",
    city: "Unterschleißheim",
    country: "Deutschland",
  },
  rating: {
    value: 4.6,
    /** Anzeige mit deutschem Dezimalkomma */
    display: "4,6",
    count: 135,
  },
  // TODO: Echte Telefonnummer eintragen
  phone: "+498900000000",
  phoneDisplay: "089 / 00 00 00 00",
  email: "hallo@mr-kebap.de",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Mr.+Kebap+Morsestra%C3%9Fe+1+85716+Unterschlei%C3%9Fheim",
  // TODO: Echte Öffnungszeiten prüfen
  hours: [
    { days: "Mo – Fr", time: "10:30 – 21:30" },
    { days: "Samstag", time: "11:00 – 21:30" },
    { days: "Sonntag", time: "11:30 – 21:00" },
  ],
  services: ["Essen vor Ort", "Zum Mitnehmen", "Kontaktlose Lieferung"] as const,
  // TODO: Echte Domain eintragen
  url: "https://mr-kebap.de",
} as const;

export const navLinks = [
  { href: "#speisekarte", label: "Speisekarte" },
  { href: "#vorteile", label: "Warum wir" },
  { href: "#bewertungen", label: "Bewertungen" },
  { href: "#standort", label: "Standort" },
] as const;
