import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import Reveal, { Words } from '../components/Reveal.jsx';
import { COMPANY, catalogReady, fullAddress, hasWhatsApp } from '../config/company.js';

const FAQ = [
  {
    q: 'Quais tipos de joias encontro na A Novidade?',
    a: 'A A Novidade trabalha com categorias como anéis, alianças, brincos, colares, correntes, pulseiras, relógios e semijoias. Para saber o que há disponível no momento, consulte o catálogo ou fale com a equipe.',
  },
  {
    q: 'Como consultar a disponibilidade de uma peça?',
    catalog: true,
    a: catalogReady
      ? 'Acesse o catálogo digital completo ou fale com nossa equipe para confirmar uma peça específica.'
      : 'Fale com nossa equipe pelos canais de contato. O catálogo digital completo estará disponível em breve.',
  },
  {
    q: 'Como posso encontrar a loja?',
    a: `A loja fica na ${fullAddress}. Use o botão “Traçar rota” na seção de localização para abrir o Google Maps.`,
  },
  {
    q: 'Posso entrar em contato pelo WhatsApp?',
    a: hasWhatsApp ? 'Sim. Use os botões de atendimento do site para conversar com nossa equipe pelo WhatsApp.' :  `Os botões de atendimento ligam para ${COMPANY.phoneDisplay}.`,
  },
  {
    q: 'Como escolher uma joia para presentear?',
    a: 'Pense na ocasião, no estilo de quem vai receber e nas peças que a pessoa já costuma usar. Se preferir, nossa equipe ajuda a escolher.',
  },
  {
    q: 'A loja possui outras unidades?',
    a: `A A Novidade atende em uma única unidade, na ${COMPANY.address.street}, ${COMPANY.address.district}, em ${COMPANY.address.city} – ${COMPANY.address.state}.`,
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
    document.head.appendChild(ld);
    return () => ld.remove();
  }, []);

  return (
    <section className="section faq" id="duvidas" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-intro">
          <Reveal as="p" effect="fade" className="eyebrow">Atendimento</Reveal>
          <Reveal as="h2" effect="words" id="faq-title"><Words>Dúvidas frequentes</Words></Reveal>
          <Reveal as="p" effect="up" delay={250}>Saiba como consultar uma peça e planejar sua visita.</Reveal>
        </div>
        <div className="faq-list">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal effect="up" delay={i * 80} className={`faq-item ${isOpen ? 'is-open' : ''}`} key={f.q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{f.q}</span>
                    <Plus size={20} strokeWidth={1.3} aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-panel" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} aria-hidden={!isOpen}>
                  <div>
                    <p>{f.a}</p>
                    {f.catalog && catalogReady && (
                      <p><a className="text-link" href={COMPANY.catalogUrl} target="_blank" rel="noopener noreferrer">Ver catálogo</a></p>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
