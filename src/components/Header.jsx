import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Brand from './Brand.jsx';
import ContactLink from './ContactLink.jsx';
import FloatingContact from './FloatingContact.jsx';
import { COMPANY, catalogReady } from '../config/company.js';

const LINKS = [
  ['#colecoes', 'Coleções'],
  ['#marca', 'Nossa história'],
  ['#presentes', 'Presentes'],
  ['#contato', 'Visite a loja'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const shell = useRef(null);
  const header = useRef(null);
  const progress = useRef(null);
  const toggle = useRef(null);

  const [active, setActive] = useState(null);

  useEffect(() => {
    const chrome = shell.current;
    const track = progress.current;
    let lastY = Math.max(0, window.scrollY);

    function syncScroll() {
      const y = Math.max(0, window.scrollY);
      const distance = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      chrome.classList.toggle('is-scrolled', y > 24);
      track.style.transform = `scaleX(${Math.min(1, y / distance)})`;

      // O cabeçalho some ao descer e volta ao subir. Só depois da abertura da loja,
      // para não interferir na cena controlada pela rolagem.
      const site = document.getElementById('pagina-inicial');
      const afterIntro = site ? site.offsetTop + 240 : 600;
      const delta = y - lastY;
      if (Math.abs(delta) > 6) {
        chrome.classList.toggle('is-hidden', delta > 0 && y > afterIntro);
        lastY = y;
      }
      if (y < afterIntro) chrome.classList.remove('is-hidden');
    }

    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    window.addEventListener('resize', syncScroll);
    const observer = new ResizeObserver(syncScroll);
    observer.observe(chrome.parentElement);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', syncScroll);
      window.removeEventListener('resize', syncScroll);
    };
  }, []);

  // Destaca no menu a seção que ocupa o centro da tela.
  useEffect(() => {
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting);
      const current = LINKS.find(([href]) => visible.get(href.slice(1)));
      setActive(current ? current[0] : null);
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    for (const [href] of LINKS) {
      const section = document.getElementById(href.slice(1));
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    function onKey(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function onPointer(event) {
      if (!header.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  function navigate(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setOpen(false);
    const destination = document.querySelector(event.currentTarget.hash);
    destination?.focus({ preventScroll: true });
  }

  return (
    <div className="site-top" ref={shell}>
      <header className={`header ${open ? 'has-open-menu' : ''}`} ref={header}>
        <div className="container header-inner">
          <Brand onClick={navigate} />
          <div className="mobile-actions">
            <FloatingContact className="header-phone" />
            <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open}
              aria-controls="menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen(!open)}>
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
          <nav className={`nav ${open ? 'is-open' : ''}`} id="menu" aria-label="Principal">
            {catalogReady && (
              <a href={COMPANY.catalogUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                Catálogo
              </a>
            )}
            {LINKS.map(([href, label]) => (
              <a key={href} href={href} onClick={navigate} className={active === href ? 'is-active' : undefined}
                aria-current={active === href ? 'location' : undefined}>{label}</a>
            ))}
            <ContactLink variant="outline" className="nav-contact">Fale com a loja</ContactLink>
          </nav>
          <ContactLink variant="outline" className="header-contact">Fale com a loja</ContactLink>
        </div>
      </header>
      <span className="site-progress" aria-hidden="true" ref={progress} />
    </div>
  );
}
