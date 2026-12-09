import { ArrowRight } from 'lucide-react';
import Reveal, { Odometer, Words } from '../components/Reveal.jsx';
import Photo, { hasImage } from '../components/Photo.jsx';
import { COMPANY } from '../config/company.js';

export default function About() {
  return (
    <section className="section heritage" id="marca" tabIndex={-1} aria-labelledby="about-title">
      <div className="container heritage-grid">
        <div className="heritage-copy">
          <Reveal as="p" effect="fade" className="eyebrow">Nossa história</Reveal>
          <Reveal as="h2" effect="words" id="about-title"><Words>Joias que acompanham gerações.</Words></Reveal>
          <Reveal as="p" effect="up" delay={250}>Desde {COMPANY.since}, a A Novidade faz parte da história de Itabaiana. É aqui que ajudamos famílias a escolher suas alianças, celebrar conquistas e encontrar presentes para quem faz parte da sua vida.</Reveal>
          <Reveal effect="up" delay={400}>
            <a className="text-link text-link--light" href="#contato">Conheça nossa loja <ArrowRight size={17} aria-hidden="true" /></a>
          </Reveal>
        </div>
        {hasImage('marca') ? (
          <Reveal effect="clip" className="heritage-photo"><Photo name="marca" alt="Detalhe da joalheria A Novidade" parallax="9" /></Reveal>
        ) : (
          <Reveal effect="odometer" className="heritage-year" data-drift="-40">
            <i className="rule" aria-hidden="true" />
            <span>Desde</span>
            <strong><Odometer value={COMPANY.since} /></strong>
            <span>Itabaiana · Sergipe</span>
            <i className="rule" aria-hidden="true" />
          </Reveal>
        )}
      </div>
    </section>
  );
}
