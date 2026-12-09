import { useEffect, useRef } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { contactHref, hasWhatsApp } from '../config/company.js';

export default function FloatingContact({ className = '' }) {
  const Icon = hasWhatsApp ? MessageCircle : Phone;
  const link = useRef(null);
  const floating = !className.includes('header-phone');

  // O botão flutuante aparece depois que a abertura da loja termina.
  useEffect(() => {
    if (!floating) return undefined;
    const element = link.current;
    function sync() {
      element.classList.toggle('is-visible', window.scrollY > window.innerHeight * 1.1);
    }
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    return () => window.removeEventListener('scroll', sync);
  }, [floating]);

  return (
    <a
      ref={link}
      className={`float-contact ${className}`}
      href={contactHref()}
      aria-label={hasWhatsApp ? 'Conversar pelo WhatsApp' : 'Ligar para a A Novidade'}
      {...(hasWhatsApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
    </a>
  );
}
