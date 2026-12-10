import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import Reveal, { Words } from '../components/Reveal.jsx';
import Photo, { hasImage } from '../components/Photo.jsx';
import CatalogButton from '../components/CatalogButton.jsx';
import ContactLink from '../components/ContactLink.jsx';
import { CATEGORIES, catalogReady, MESSAGES } from '../config/company.js';

const CATALOG_CATEGORIES = new Set(['aneis', 'aliancas', 'brincos', 'colares', 'pulseiras', 'relogios']);

const FILTERS = [
  { id: 'todas', label: 'Todas' },
  { id: 'joias', label: 'Joias', matches: (item) => !['relogios', 'semijoias'].includes(item.id) },
  { id: 'relogios', label: 'Relógios', matches: (item) => item.id === 'relogios' },
  { id: 'semijoias', label: 'Semijoias', matches: (item) => item.id === 'semijoias' },
];

export default function Categories() {
  const [filter, setFilter] = useState(FILTERS[0]);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const matches = filter.matches ? CATEGORIES.filter(filter.matches) : CATEGORIES;
  const count = matches.length;
  const hasIllustrations = matches.some((item) => !hasImage(item.id));

  useLayoutEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  function showCategory(event, item) {
    trigger.current = event.currentTarget;
    setSelected(item);
  }

  function restoreFocus() {
    setSelected(null);
    trigger.current?.focus({ preventScroll: true });
  }

  function onBackdrop(event) {
    if (event.target === event.currentTarget) dialog.current.close();
  }

  return (
    <section className="section collections" id="colecoes" tabIndex={-1} aria-labelledby="collections-title">
      <div className="container">
        <header className="section-heading collection-heading">
          <div>
            <Reveal as="p" effect="fade" className="eyebrow">Nossas coleções</Reveal>
            <Reveal as="h2" effect="words" id="collections-title"><Words>Encontre a sua próxima joia.</Words></Reveal>
          </div>
          <Reveal as="p" effect="up" delay={300}>Explore as categorias e consulte nossa equipe sobre os modelos disponíveis na loja.</Reveal>
        </header>
        <Reveal className="collection-tools" effect="up">
          <div className="filters" role="group" aria-label="Filtrar coleções">
            {FILTERS.map((option) => (
              <button key={option.id} type="button" aria-pressed={filter.id === option.id}
                aria-controls="collection-results" onClick={() => setFilter(option)}>
                {option.label}
              </button>
            ))}
          </div>
          <p className="collection-count" aria-live="polite">{count} {count === 1 ? 'categoria' : 'categorias'}</p>
        </Reveal>
        <ul id="collection-results" className="collection-grid">
          {matches.map((item, index) => (
            <li key={item.id}>
              <button className="category-card" type="button" aria-haspopup="dialog"
                onClick={(event) => showCategory(event, item)}>
                <Reveal as="span" effect="clip" delay={(index % 4) * 110} className="category-media"><Photo name={item.id} fallback={`editorial-${item.id}`} /></Reveal>
                <Reveal as="span" effect="up" delay={(index % 4) * 110 + 250} className="category-info">
                  <span><strong>{item.name}</strong><span>{item.text}</span></span>
                  <ArrowUpRight size={20} strokeWidth={1.45} aria-hidden="true" />
                </Reveal>
              </button>
            </li>
          ))}
        </ul>
        {hasIllustrations && <p className="collection-caption">Imagens ilustrativas. Consulte os modelos disponíveis.</p>}
        <Reveal className="catalog" id="catalogo" effect="up">
          <div>
            <h3>{catalogReady ? 'Veja o catálogo completo' : 'Procurando uma peça específica?'}</h3>
            <p>{catalogReady ? 'Confira os modelos no catálogo digital da A Novidade.' : 'Nossa equipe pode informar os modelos e valores disponíveis na loja.'}</p>
          </div>
          {catalogReady ? <CatalogButton /> : <ContactLink variant="dark">Consultar com a loja</ContactLink>}
        </Reveal>
      </div>
      <dialog className="category-dialog" ref={dialog} aria-labelledby="category-dialog-title"
        onClose={restoreFocus} onClick={onBackdrop}>
        <div className="dialog-content">
          <button className="dialog-close" type="button" aria-label="Fechar detalhes"
            onClick={() => dialog.current.close()} autoFocus>
            <X size={22} aria-hidden="true" />
          </button>
          {selected && (
            <>
              <div className="dialog-media">
                <Photo name={selected.id} fallback={`editorial-${selected.id}`} />
                {!hasImage(selected.id) && <span className="image-note">Imagem ilustrativa</span>}
              </div>
              <div className="dialog-copy">
                <p className="eyebrow">Coleções</p>
                <h2 id="category-dialog-title">{selected.name}</h2>
                <p>{selected.text} Fale com nossa equipe para consultar modelos, valores e disponibilidade.</p>
                {catalogReady && (
                  <CatalogButton variant="dark" category={CATALOG_CATEGORIES.has(selected.id) ? selected.id : undefined}>
                    Ver no catálogo
                  </CatalogButton>
                )}
                <ContactLink message={MESSAGES.category(selected.name)} variant={catalogReady ? 'outline' : 'dark'}>Consultar disponibilidade</ContactLink>
              </div>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
