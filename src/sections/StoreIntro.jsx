import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ChevronDown, SkipForward } from 'lucide-react';
import { Words } from '../components/Reveal.jsx';
import CatalogButton from '../components/CatalogButton.jsx';
import { catalogReady } from '../config/company.js';
import './store-intro.css';

const media = `${import.meta.env.BASE_URL}abertura/`;
const motionQuery = '(prefers-reduced-motion: reduce)';

function jumpToSection(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const { hash } = event.currentTarget;
  const site = document.getElementById(hash.slice(1));
  if (!site) return;

  event.preventDefault();
  if (window.location.hash !== hash) history.pushState(null, '', hash);
  site.focus({ preventScroll: true });
  site.scrollIntoView({ behavior: 'instant' });
}

function SceneShot({ name, className, priority = false }) {
  return (
    <picture className={`store-intro-shot ${className}`}>
      <source media="(orientation: portrait)" srcSet={`${media}${name}-vertical.webp`} />
      <img src={`${media}${name}-horizontal.webp`} alt="" decoding="async"
        loading={priority ? 'eager' : 'lazy'} fetchpriority={priority ? 'high' : 'auto'} />
    </picture>
  );
}

export default function StoreIntro({ animate }) {
  const intro = useRef(null);
  const stage = useRef(null);
  const [initialPhase] = useState(() => animate && !window.matchMedia(motionQuery).matches ? 'film' : 'revealed');

  useEffect(() => {
    const room = intro.current;
    const screen = stage.current;
    const motion = window.matchMedia(motionQuery);
    const masthead = room.previousElementSibling?.querySelector('.header');
    let dispose;
    let observer;
    let generation = 0;
    let unavailable = false;

    const visibleTop = () => (masthead?.getBoundingClientRect().bottom ?? 0) + 48;
    const reveal = () => {
      unavailable = true;
      room.dataset.introPhase = 'revealed';
    };

    function syncPendingPhase() {
      if (dispose || unavailable) return;
      const phase = room.getBoundingClientRect().bottom > visibleTop() ? 'film' : 'revealed';
      if (room.dataset.introPhase !== phase) room.dataset.introPhase = phase;
    }

    function configureScene() {
      const attempt = ++generation;
      observer?.disconnect();
      dispose?.();
      dispose = undefined;
      unavailable = false;
      if (!animate || motion.matches) {
        reveal();
        return;
      }
      syncPendingPhase();

      observer = new IntersectionObserver(async ([entry]) => {
        if (entry.intersectionRatio === 0) return;
        observer.disconnect();
        try {
          const { createStoreScene } = await import('./store-scene.js');
          if (attempt !== generation) return;
          const bounds = room.getBoundingClientRect();
          if (bounds.bottom > visibleTop() && bounds.top < window.innerHeight) {
            dispose = createStoreScene(room, screen, reveal);
          } else {
            observer.observe(room);
          }
        } catch {
          if (attempt === generation) reveal();
        }
      }, { rootMargin: `-${visibleTop()}px 0px 0px 0px`, threshold: 0.01 });
      observer.observe(room);
    }

    configureScene();
    motion.addEventListener('change', configureScene);
    window.addEventListener('scroll', syncPendingPhase, { passive: true });
    return () => {
      generation++;
      observer?.disconnect();
      dispose?.();
      motion.removeEventListener('change', configureScene);
      window.removeEventListener('scroll', syncPendingPhase);
    };
  }, [animate]);

  function advance() {
    const scrollDistance = intro.current.offsetHeight - stage.current.offsetHeight;
    if (scrollDistance > 0) {
      const stickyTop = Number.parseFloat(getComputedStyle(stage.current).top);
      const start = intro.current.getBoundingClientRect().top + window.scrollY - stickyTop;
      const next = window.scrollY + scrollDistance * .5;
      if (next < start + scrollDistance) {
        window.scrollTo({ top: next, behavior: 'smooth' });
      } else {
        const site = document.getElementById('pagina-inicial');
        site?.focus({ preventScroll: true });
        site?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  return (
    <section ref={intro} className="store-intro" data-intro-phase={initialPhase} aria-labelledby="hero-title">
      <div ref={stage} className="store-intro-stage">
        <div className="store-intro-view" aria-hidden="true">
          <SceneShot name="sala" className="store-intro-interior" priority />
          <SceneShot name="porta" className="store-intro-door" />
          <SceneShot name="loja" className="store-intro-facade" />
        </div>

        <div className="container store-intro-controls">
          <button className="store-intro-cue" type="button" onClick={advance}
            aria-label="Role para sair da loja. Avançar pela abertura">
            <span>Role para sair <em>da loja</em></span>
            <ChevronDown size={22} strokeWidth={1.6} aria-hidden="true" />
          </button>
          <a className="store-intro-skip" href="#pagina-inicial" onClick={jumpToSection}>
            Pular abertura <SkipForward size={16} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        <div className="store-intro-hero">
          <div className="store-intro-shade" aria-hidden="true" />
          <div className="container store-intro-content">
            <p className="eyebrow hero-item" style={{ '--i': 0 }}>Joias, alianças e relógios</p>
            <h1 id="hero-title">
              <Words>Joias para histórias</Words>
              <em><Words start={3}>que ficam.</Words></em>
            </h1>
            <p className="store-intro-description hero-item" style={{ '--i': 3 }}>Encontre a peça que tem a ver com você, marque um compromisso ou surpreenda quem você ama.</p>
            <div className="store-intro-actions hero-item" style={{ '--i': 4 }}>
              {catalogReady ? <CatalogButton /> : (
                <a className="btn btn--gold" href="#colecoes" onClick={jumpToSection}>
                  Explorar coleções <ArrowDown size={17} aria-hidden="true" />
                </a>
              )}
              <a className="text-link text-link--light" href="#contato" onClick={jumpToSection}>
                Visite a loja <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
