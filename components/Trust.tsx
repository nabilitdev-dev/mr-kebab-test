import { DropletIcon, FlameIcon, LeafIcon } from "@/components/icons";

const cards = [
  {
    icon: LeafIcon,
    title: "Frische Zutaten",
    text: "Täglich frisch vorbereitetes Gemüse und Zutaten. Jeden Morgen geschnitten – nie vom Vortag.",
  },
  {
    icon: FlameIcon,
    title: "Perfektes Fleisch",
    text: "Qualität und Geschmack stehen im Mittelpunkt. Gewürzt nach eigenem Rezept, gegrillt am Drehspieß.",
  },
  {
    icon: DropletIcon,
    title: "Hausgemachte Soßen",
    text: "Unsere Soßen machen den Unterschied. Knoblauch, Kräuter oder scharf – alle nach eigenem Rezept.",
  },
];

export function Trust() {
  return (
    <section className="section" id="vorteile">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">Warum wir</p>
          <h2>Warum unsere Gäste wiederkommen</h2>
        </header>

        <div className="trust-grid" data-reveal-group>
          {cards.map(({ icon: Icon, title, text }) => (
            <article className="card trust-card" data-reveal key={title}>
              <div className="trust-icon" aria-hidden="true">
                <Icon />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
