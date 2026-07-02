export type MenuItem = {
  name: string;
  price: string;
  desc?: string;
  tag?: string;
  unit?: string;
};

export type MenuCategory = {
  kicker: string;
  title: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    kicker: "Vom Spieß",
    title: "Döner & Dürüm",
    items: [
      {
        name: "Döner Kebab",
        tag: "Beliebt",
        desc: "Knuspriges Fladenbrot, frisches Gemüse, Soße nach Wahl",
        price: "7,50",
      },
      { name: "Döner mit Käse", price: "8,20" },
      {
        name: "Dürüm Döner",
        desc: "Hauchdünnes Yufka, gerollt und knusprig gegrillt",
        price: "8,50",
      },
      { name: "Dürüm mit Käse", price: "9,20" },
      {
        name: "Döner-Box",
        desc: "Mit Pommes und Soße – perfekt für unterwegs",
        price: "6,90",
      },
      {
        name: "Döner-Teller",
        desc: "Mit Pommes oder Reis, Salat und Brot",
        price: "9,90",
      },
    ],
  },
  {
    kicker: "Ohne Fleisch, voller Geschmack",
    title: "Vegetarisch",
    items: [
      {
        name: "Falafel im Brot",
        desc: "Hausgemachte Kichererbsen-Bällchen, frisches Gemüse",
        price: "6,90",
      },
      { name: "Falafel-Dürüm", price: "7,90" },
      {
        name: "Gemüse-Döner",
        desc: "Gegrilltes und frisches Gemüse, Soße nach Wahl",
        price: "6,50",
      },
      {
        name: "Sigara Börek",
        unit: "4 Stk.",
        desc: "Knusprige Teigröllchen mit Schafskäse",
        price: "5,50",
      },
    ],
  },
  {
    kicker: "Hausgemacht",
    title: "Soßen & Extras",
    items: [
      {
        name: "Extra Soße",
        tag: "Hausgemacht",
        desc: "Knoblauch, Kräuter, Cocktail oder scharf",
        price: "0,80",
      },
      { name: "Extra Fleisch", price: "2,50" },
      { name: "Extra Käse", price: "1,00" },
      { name: "Pommes frites", price: "3,50" },
      { name: "Eingelegte Peperoni", price: "1,00" },
    ],
  },
  {
    kicker: "Dazu",
    title: "Getränke",
    items: [
      { name: "Ayran", desc: "Der Klassiker zum Döner", price: "2,00" },
      { name: "Türkischer Çay", price: "1,50" },
      { name: "Uludağ Gazoz", price: "2,50" },
      { name: "Softdrinks", unit: "0,33 l", price: "2,50" },
      { name: "Wasser", unit: "0,5 l", price: "2,00" },
    ],
  },
];
