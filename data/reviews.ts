export type Review = {
  text: string;
  source: string;
};

/** Originalzitate aus den Google-Rezensionen. */
export const reviews: Review[] = [
  {
    text: "„Der Döner ist sehr lecker und empfehlenswert, Personal ist sehr nett.“",
    source: "Google-Rezension",
  },
  {
    text: "„Fleisch, Saucen, Gemüse und Brot – alles top.“",
    source: "Google-Rezension",
  },
  {
    text: "„Mr. Kebap Abi hat den besten Döner in der Umgebung.“",
    source: "Google-Rezension",
  },
];
