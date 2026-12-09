import { ArrowRight } from 'lucide-react';
import Emblem from '../components/Emblem.jsx';
import Photo, { hasImage } from '../components/Photo.jsx';
import { COMPANY } from '../config/company.js';

export default function About() {
  return (
    <section className="section heritage" id="marca" tabIndex={-1} aria-labelledby="about-title">
      <div className="container heritage-grid">
        <div className="heritage-copy">
          <p className="eyebrow"><span /> Nossa história</p>
          <h2 id="about-title">Joias que acompanham <em>gerações.</em></h2>
          <p>Desde {COMPANY.since}, a A Novidade faz parte da história de Itabaiana. É aqui que ajudamos famílias a escolher suas alianças, celebrar conquistas e encontrar presentes para quem faz parte da sua vida.</p>
          <a className="text-link text-link--light" href="#contato">Conheça nossa loja <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        {hasImage('marca') ? (
          <div className="heritage-photo"><Photo name="marca" alt="Detalhe da joalheria A Novidade" /></div>
        ) : (
          <div className="heritage-seal" aria-hidden="true">
            <div className="heritage-frame">
              <Emblem thread={false} />
              <span>Desde</span>
              <strong>{COMPANY.since}</strong>
              <span>Itabaiana · Sergipe</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
