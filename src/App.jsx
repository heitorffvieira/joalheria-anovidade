import { useLayoutEffect } from 'react';
import Header from './components/Header.jsx';
import FloatingContact from './components/FloatingContact.jsx';
import StoreIntro from './sections/StoreIntro.jsx';
import About from './sections/About.jsx';
import Categories from './sections/Categories.jsx';
import Differentials from './sections/Differentials.jsx';
import Occasions from './sections/Occasions.jsx';
import Location from './sections/Location.jsx';
import Conversion from './sections/Conversion.jsx';
import Instagram from './sections/Instagram.jsx';
import Faq from './sections/Faq.jsx';
import Footer from './sections/Footer.jsx';

export default function App() {
  const saveData = navigator.connection?.saveData;

  useLayoutEffect(() => {
    const locationTarget = document.getElementById(window.location.hash.slice(1));
    locationTarget?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div id="inicio" tabIndex={-1}>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Header />
      <StoreIntro animate={!saveData} />
      <div id="pagina-inicial" tabIndex={-1}>
        <main id="conteudo" tabIndex={-1}>
          <Differentials />
          <Categories />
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
