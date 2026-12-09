import { useEffect, useLayoutEffect } from 'react';
import Header from './components/Header.jsx';
import FloatingContact from './components/FloatingContact.jsx';
import StoreIntro from './sections/StoreIntro.jsx';
import About from './sections/About.jsx';
import Categories from './sections/Categories.jsx';
import Marquee from './sections/Marquee.jsx';
import Differentials from './sections/Differentials.jsx';
import Occasions from './sections/Occasions.jsx';
import Location from './sections/Location.jsx';
import Conversion from './sections/Conversion.jsx';
import Instagram from './sections/Instagram.jsx';
import Faq from './sections/Faq.jsx';
import Footer from './sections/Footer.jsx';

const motionQuery = '(prefers-reduced-motion: reduce)';

export default function App() {
  const saveData = navigator.connection?.saveData;

  useLayoutEffect(() => {
    const locationTarget = document.getElementById(window.location.hash.slice(1));
    locationTarget?.scrollIntoView({ behavior: 'instant' });
  }, []);

  // Efeitos de rolagem (parallax, faixa de coleções). Carregam depois da página e
  // ficam desligados com "reduzir movimento" ou economia de dados.
  useEffect(() => {
    const motion = window.matchMedia(motionQuery);
    let dispose;
    let cancelled = false;

    function start() {
      if (dispose || cancelled || motion.matches || saveData) return;
      import('./motion/scroll-effects.js').then(({ initScrollEffects }) => {
        if (cancelled || dispose) return;
        dispose = initScrollEffects(document.getElementById('inicio'));
      }).catch(() => {});
    }
    function stop() {
      dispose?.();
      dispose = undefined;
    }
    function onChange() {
      if (motion.matches) stop(); else start();
    }

    start();
    motion.addEventListener('change', onChange);
    return () => {
      cancelled = true;
      motion.removeEventListener('change', onChange);
      stop();
    };
  }, [saveData]);

  return (
    <div id="inicio" tabIndex={-1}>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Header />
      <StoreIntro animate={!saveData} />
      <div id="pagina-inicial" tabIndex={-1}>
        <main id="conteudo" tabIndex={-1}>
          <Differentials />
          <Categories />
          <Marquee />
          <About />
          <Occasions />
          <Location />
          <Faq />
          <Instagram />
          <Conversion />
        </main>
        <Footer />
        <FloatingContact />
      </div>
    </div>
  );
}
