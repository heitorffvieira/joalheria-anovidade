import { Instagram as InstagramIcon } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import Photo, { hasImage } from '../components/Photo.jsx';
import { COMPANY } from '../config/company.js';

const SLOTS = ['ig-1', 'ig-2', 'ig-3', 'ig-4', 'ig-5', 'ig-6'];

export default function Instagram() {
  const available = SLOTS.filter(hasImage);
  return (
    <section className="social" id="instagram" aria-labelledby="social-title">
      <div className="container">
        <Reveal className="social-inner" effect="up">
          <div>
            <h2 id="social-title">A Novidade no Instagram</h2>
            <p>Acompanhe as publicações da loja.</p>
          </div>
          <a className="btn btn--outline" href={COMPANY.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon size={18} aria-hidden="true" />{COMPANY.instagramHandle}
          </a>
        </Reveal>
        {available.length > 0 && (
          <ul className="social-grid">
            {available.map((name, index) => (
              <Reveal as="li" effect="zoom" delay={index * 90} key={name}>
                <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer"
                  aria-label={`Ver publicação ${index + 1} no perfil da A Novidade no Instagram`}>
                  <Photo name={name} />
                </a>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
