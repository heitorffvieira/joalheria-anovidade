import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import Reveal, { Words } from '../components/Reveal.jsx';
import { COMPANY, mapsUrl, mapsEmbedUrl } from '../config/company.js';

export default function Location() {
  const { street, district, city, state } = COMPANY.address;
  return (
    <section className="section store" id="contato" tabIndex={-1} aria-labelledby="store-title">
      <div className="container store-grid">
        <div className="store-copy">
          <Reveal as="p" effect="fade" className="eyebrow">Nossa loja</Reveal>
          <Reveal as="h2" effect="words" id="store-title"><Words>Visite a joalheria em Itabaiana.</Words></Reveal>
          <Reveal as="address" effect="up" delay={250} className="store-address">
            <p><MapPin size={20} aria-hidden="true" /><span>{street}<br />{district} · {city}, {state}</span></p>
            <a href={`tel:+${COMPANY.phone}`}><Phone size={19} aria-hidden="true" />{COMPANY.phoneDisplay}</a>
          </Reveal>
          <Reveal effect="up" delay={400}>
            <a className="btn btn--dark" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              Traçar rota <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
        <Reveal effect="clip" delay={150} className="store-map">
          <iframe title="Mapa da loja A Novidade, Rua Augusto Maynard, 96, Itabaiana" src={mapsEmbedUrl}
            loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </Reveal>
      </div>
    </section>
  );
}
