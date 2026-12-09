import { Gem, HeartHandshake, MapPin } from 'lucide-react';

const ITEMS = [
  [Gem, 'Desde 1986', 'Tradição no comércio de joias'],
  [HeartHandshake, 'Atendimento próximo', 'Ajuda para escolher sua peça'],
  [MapPin, 'Loja física em Itabaiana', 'No Centro da cidade'],
];

export default function Differentials() {
  return (
    <section className="trust" id="diferenciais" aria-label="Diferenciais da A Novidade">
      <ul className="container trust-list">
        {ITEMS.map(([Icon, title, text]) => (
          <li key={title}>
            <Icon size={25} strokeWidth={1.35} aria-hidden="true" />
            <div><strong>{title}</strong><span>{text}</span></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
