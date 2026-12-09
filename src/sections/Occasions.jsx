import Reveal, { Words } from '../components/Reveal.jsx';
import Photo, { hasImage } from '../components/Photo.jsx';
import ContactLink from '../components/ContactLink.jsx';
import { MESSAGES } from '../config/company.js';

const OCCASIONS = ['Aniversários', 'Noivados', 'Casamentos', 'Formaturas', 'Datas comemorativas', 'Presentes especiais'];

export default function Occasions() {
  return (
    <section className="section gifts" id="presentes" tabIndex={-1} aria-labelledby="gifts-title">
      <div className="container gifts-grid">
        <Reveal effect="clip" className="gifts-media">
          <Photo name="presentes" fallback="editorial-presentes" alt="Joia embalada para presente" parallax="8" />
          {!hasImage('presentes') && <span className="image-note">Imagem ilustrativa</span>}
        </Reveal>
        <div className="gifts-copy">
          <Reveal as="p" effect="fade" className="eyebrow">Guia de presentes</Reveal>
          <Reveal as="h2" effect="words" id="gifts-title"><Words>Um presente à altura do momento.</Words></Reveal>
          <Reveal as="p" effect="up" delay={250}>Conte a ocasião para nossa equipe. A gente ajuda você a escolher uma peça de acordo com o estilo de quem vai receber.</Reveal>
          <ul className="occasion-list" aria-label="Ocasiões">
            {OCCASIONS.map((occasion, index) => (
              <Reveal as="li" effect="zoom" delay={350 + index * 70} key={occasion}>{occasion}</Reveal>
            ))}
          </ul>
          <Reveal effect="up" delay={500}>
            <ContactLink message={MESSAGES.gift} variant="dark">Pedir ajuda para escolher</ContactLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
