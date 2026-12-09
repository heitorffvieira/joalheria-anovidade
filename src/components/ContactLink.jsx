import { MessageCircle, Phone } from 'lucide-react';
import { contactHref, hasWhatsApp, MESSAGES } from '../config/company.js';

/** Botão de contato: usa o WhatsApp confirmado ou, enquanto não houver, o telefone publicado. */
export default function ContactLink({ children, message = MESSAGES.general, variant = 'gold', className = '' }) {
  const Icon = hasWhatsApp ? MessageCircle : Phone;
  return (
    <a
      className={`btn btn--${variant} ${className}`}
      href={contactHref(message)}
      {...(hasWhatsApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
      {children}
    </a>
  );
}
