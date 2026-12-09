import { CATEGORIES } from '../config/company.js';

function Row({ direction }) {
  // A lista é repetida para a faixa cobrir a tela inteira durante o deslocamento.
  const items = [...CATEGORIES, ...CATEGORIES, ...CATEGORIES];
  return (
    <div className="marquee-row" data-marquee={direction}>
      {items.map((item, index) => (
        <span className="marquee-item" key={`${item.id}-${index}`}>{item.name}<i /></span>
      ))}
    </div>
  );
}

/** Faixa decorativa com os nomes das coleções. Desliza na horizontal conforme a rolagem. */
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <Row direction="-1" />
      <Row direction="1" />
    </div>
  );
}
