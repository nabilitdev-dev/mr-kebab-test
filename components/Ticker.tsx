import { Fragment } from "react";

const items = [
  "Frisch vom Spieß",
  "Hausgemachte Soßen",
  "Täglich frisches Gemüse",
  "Vor Ort · Mitnehmen · Lieferung",
  "Morsestraße 1 · 85716 Unterschleißheim",
];

function TickerGroup() {
  return (
    <div className="ticker-group">
      {items.map((item) => (
        <Fragment key={item}>
          <span>{item}</span>
          <i>◆</i>
        </Fragment>
      ))}
    </div>
  );
}

/** Laufband zwischen Hero und Inhalt – zwei identische Gruppen für die Endlosschleife. */
export function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        <TickerGroup />
        <TickerGroup />
      </div>
    </div>
  );
}
