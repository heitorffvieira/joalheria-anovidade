import Reveal, { Words } from '../components/Reveal.jsx';
import ContactLink from '../components/ContactLink.jsx';

export default function Conversion() {
  return (
    <section className="final-cta" aria-labelledby="final-title">
      <div className="container final-grid">
        <div>
          <Reveal as="h2" effect="words" id="final-title"><Words>Podemos ajudar você a escolher?</Words></Reveal>
          <Reveal as="p" effect="up" delay={300}>Fale com a equipe da A Novidade para consultar peças ou planejar sua visita.</Reveal>
        </div>
        <Reveal effect="up" delay={450}><ContactLink>Fale com a loja</ContactLink></Reveal>
      </div>
    </section>
  );
}
