import { MessageCircle, Phone } from 'lucide-react';
import { contactHref, hasWhatsApp } from '../config/company.js';

export default function FloatingContact({ className = '' }) {
  const Icon = hasWhatsApp ? MessageCircle : Phone;
  return (
    <a
      className={`float-contact ${className}`}
      href={contactHref()}
      aria-label={hasWhatsApp ? 'Conversar pelo WhatsApp' : 'Ligar para a A Novidade'}
      {...(hasWhatsApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
    </a>
  );
}
