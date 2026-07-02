import { menu } from "@/data/menu";

export function MenuSection() {
  return (
    <section className="section section--tint" id="speisekarte">
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">Mit alles?</p>
          <h2>Unsere Speisekarte</h2>
          <p className="section-lede">
            Alles frisch vor deinen Augen zubereitet – sag einfach, wie du ihn
            willst.
          </p>
        </header>

        <div className="menu-grid" data-reveal-group>
          {menu.map((category) => (
            <article className="card menu-panel" data-reveal key={category.title}>
              <header className="menu-panel-head">
                <p className="menu-kicker mono">{category.kicker}</p>
                <h3>{category.title}</h3>
              </header>
              <ul className="menu-list">
                {category.items.map((item) => (
                  <li className="menu-item" key={item.name}>
                    <div className="menu-item-info">
                      <p className="menu-item-name">
                        {item.name}
                        {item.unit && <span className="menu-unit">{item.unit}</span>}
                        {item.tag && <span className="tag">{item.tag}</span>}
                      </p>
                      {item.desc && <p className="menu-item-desc">{item.desc}</p>}
                    </div>
                    <span className="menu-dots" aria-hidden="true" />
                    <span className="menu-price mono">{item.price}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="menu-note mono" data-reveal>
          Alle Preise in Euro, inkl. MwSt. · Extrawünsche? Einfach sagen – mit
          alles, ohne Zwiebeln, extra scharf.
        </p>
      </div>
    </section>
  );
}
