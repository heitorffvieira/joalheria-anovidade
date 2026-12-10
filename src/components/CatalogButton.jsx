import { ArrowUpRight } from 'lucide-react';
import { COMPANY, catalogReady } from '../config/company.js';

/** Leva ao catálogo independente. Sem URL definitiva, não aponta para lugar nenhum. */
export default function CatalogButton({ children = 'Ver catálogo', variant = 'gold', category }) {
  if (catalogReady) {
    const href = category ? new URL(`categoria/${category}`, COMPANY.catalogUrl).href : COMPANY.catalogUrl;
    return (
      <a className={`btn btn--${variant}`} href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
      </a>
    );
  }
  return (
    <span className={`btn btn--${variant} is-disabled`} role="link" aria-disabled="true">
      Catálogo completo em breve
    </span>
  );
}
