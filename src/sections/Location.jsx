import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { COMPANY, mapsUrl, mapsEmbedUrl } from '../config/company.js';

export default function Location() {
  const { street, district, city, state } = COMPANY.address;
  return (
    <section className="section store" id="contato" tabIndex={-1} aria-labelledby="store-title">
      <div className="container store-grid">
        <div className="store-copy">
          <p className="eyebrow"><span /> Nossa loja</p>
          <h2 id="store-title">Visite a joalheria em Itabaiana.</h2>
          <address className="store-address">
            <p><MapPin size={20} aria-hidden="true" /><span>{street}<br />{district} · {city}, {state}</span></p>
            <a href={`tel:+${COMPANY.phone}`}><Phone size={19} aria-hidden="true" />{COMPANY.phoneDisplay}</a>
          </address>
          <a className="btn btn--dark" href={mapsUrl} target="_blank" rel="noopener noreferrer">
            Traçar rota <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="store-map">
          <iframe title="Mapa da loja A Novidade, Rua Augusto Maynard, 96, Itabaiana" src={mapsEmbedUrl}
            loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}
