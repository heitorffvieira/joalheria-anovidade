import Reveal from '../components/Reveal.jsx';

const ITEMS = [
  ['Desde 1986', 'Tradição no comércio de joias'],
  ['Atendimento próximo', 'Ajuda para escolher sua peça'],
  ['Loja física em Itabaiana', 'No Centro da cidade'],
];

export default function Differentials() {
  return (
    <section className="trust" id="diferenciais" aria-label="Diferenciais da A Novidade">
      <ul className="container trust-list">
        {ITEMS.map(([title, text], index) => (
          <li key={title}>
            <Reveal as="i" effect="line" delay={index * 140} className="rule" aria-hidden="true" />
            <Reveal effect="up" delay={200 + index * 140}>
              <strong>{title}</strong><span>{text}</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
