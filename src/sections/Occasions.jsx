import Photo, { hasImage } from '../components/Photo.jsx';
import ContactLink from '../components/ContactLink.jsx';
import { MESSAGES } from '../config/company.js';

const OCCASIONS = ['Aniversários', 'Noivados', 'Casamentos', 'Formaturas', 'Datas comemorativas', 'Presentes especiais'];

export default function Occasions() {
  return (
    <section className="section gifts" id="presentes" tabIndex={-1} aria-labelledby="gifts-title">
      <div className="container gifts-grid">
        <div className="gifts-media">
          <Photo name="presentes" fallback="editorial-presentes" alt="Joia embalada para presente" />
          {!hasImage('presentes') && <span className="image-note">Imagem ilustrativa</span>}
        </div>
        <div className="gifts-copy">
          <p className="eyebrow"><span /> Guia de presentes</p>
          <h2 id="gifts-title">Um presente à altura do momento.</h2>
          <p>Conte a ocasião para nossa equipe. A gente ajuda você a escolher uma peça de acordo com o estilo de quem vai receber.</p>
          <ul className="occasion-list" aria-label="Ocasiões">
            {OCCASIONS.map((occasion) => <li key={occasion}>{occasion}</li>)}
          </ul>
          <ContactLink message={MESSAGES.gift} variant="dark">Pedir ajuda para escolher</ContactLink>
        </div>
      </div>
    </section>
  );
}
