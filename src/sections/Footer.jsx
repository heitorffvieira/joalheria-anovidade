import { Instagram, MapPin, Phone } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import logo from '../assets/images/logo.jpg';
import { COMPANY, fullAddress, mapsUrl } from '../config/company.js';

export default function Footer() {
  return (
    <footer className="footer">
      <Reveal className="container footer-grid" effect="fade">
        <div>
          <a className="footer-logo" href="#inicio" aria-label="A Novidade Joalheria, início"><img src={logo} width="94" height="94" loading="lazy" alt="A Novidade Joalheria" /></a>
          <p>Joalheria em Itabaiana, Sergipe, desde {COMPANY.since}.</p>
        </div>
        <nav className="footer-links" aria-label="Rodapé">
          <a href="#colecoes">Coleções</a>
          {COMPANY.catalogUrl && <a href={COMPANY.catalogUrl} target="_blank" rel="noopener noreferrer">Catálogo</a>}
          <a href="#marca">Nossa história</a>
          <a href="#presentes">Presentes</a>
          <a href="#duvidas">Dúvidas frequentes</a>
        </nav>
        <div className="footer-links">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
            <MapPin size={16} aria-hidden="true" />{fullAddress}
          </a>
          <a href={`tel:+${COMPANY.phone}`}><Phone size={16} aria-hidden="true" />{COMPANY.phoneDisplay}</a>
          <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer">
            <Instagram size={16} aria-hidden="true" />{COMPANY.instagramHandle}
          </a>
        </div>
      </Reveal>
      <div className="container footer-base">© {new Date().getFullYear()} A Novidade Joalheria.</div>
    </footer>
  );
}
