import ContactLink from '../components/ContactLink.jsx';

export default function Conversion() {
  return (
    <section className="final-cta" aria-labelledby="final-title">
      <div className="container final-grid">
        <div>
          <h2 id="final-title">Podemos ajudar você a escolher?</h2>
          <p>Fale com a equipe da A Novidade para consultar peças ou planejar sua visita.</p>
        </div>
        <ContactLink>Fale com a loja</ContactLink>
      </div>
    </section>
  );
}
