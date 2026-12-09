/**
 * Informações comerciais centralizadas.
 * Preencha `whatsapp` (somente dígitos, com DDI+DDD, ex.: "5579999999999")
 * depois de confirmar que o número recebe mensagens, e `catalogUrl`
 * quando o catálogo independente estiver publicado.
 */
export const COMPANY = {
  name: 'A Novidade - Joalheria',
  shortName: 'A Novidade',
  instagram: 'https://www.instagram.com/joalheriaanovidade/',
  instagramHandle: '@joalheriaanovidade',
  phone: '557934312421',
  phoneDisplay: '(79) 3431-2421',
  whatsapp: '', // PENDENTE: confirmar WhatsApp oficial
  whatsappLink: '',
  catalogUrl: '', // PENDENTE: URL do catálogo independente
  since: 1986,
  address: {
    street: 'Rua Augusto Maynard, 96',
    district: 'Centro',
    city: 'Itabaiana',
    state: 'SE',
  },
};

export const MESSAGES = {
  general: 'Olá! Acessei o site da A Novidade e gostaria de saber mais sobre uma joia.',
  gift: 'Olá! Acessei o site da A Novidade e gostaria de ajuda para escolher um presente.',
  category: (name) => `Olá! Acessei o site da A Novidade e gostaria de consultar os modelos disponíveis na categoria ${name}.`,
  product: (name) => `Olá! Tenho interesse na peça ${name}. Poderiam me passar mais informações?`,
};

export const hasWhatsApp = Boolean(COMPANY.whatsapp || COMPANY.whatsappLink);
export const catalogReady = Boolean(COMPANY.catalogUrl);

const addr = COMPANY.address;
export const fullAddress = `${addr.street} — ${addr.district}, ${addr.city}, ${addr.state}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${addr.street}, ${addr.city}, ${addr.state}`
)}`;
export const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  `${addr.street}, ${addr.city}, ${addr.state}`
)}&output=embed`;

/** Link de contato: WhatsApp quando confirmado; caso contrário, ligação para o telefone publicado. */
export function contactHref(message = MESSAGES.general) {
  const text = encodeURIComponent(message);
  if (COMPANY.whatsappLink) return `${COMPANY.whatsappLink}${COMPANY.whatsappLink.includes('?') ? '&' : '?'}text=${text}`;
  if (COMPANY.whatsapp) return `https://wa.me/${COMPANY.whatsapp}?text=${text}`;
  return `tel:+${COMPANY.phone}`;
}

export const CATEGORIES = [
  { id: 'aneis', name: 'Anéis', text: 'Peças para o dia a dia e para datas marcantes.' },
  { id: 'aliancas', name: 'Alianças', text: 'Símbolos de compromisso e de novas histórias.' },
  { id: 'brincos', name: 'Brincos', text: 'Detalhes que completam cada composição.' },
  { id: 'colares', name: 'Colares', text: 'Elegância junto ao colo, do delicado ao marcante.' },
  { id: 'correntes', name: 'Correntes', text: 'Clássicas, para usar sozinhas ou em camadas.' },
  { id: 'pulseiras', name: 'Pulseiras', text: 'Acabamento que acompanha o movimento.' },
  { id: 'relogios', name: 'Relógios', text: 'Tempo e estilo no mesmo gesto.' },
  { id: 'semijoias', name: 'Semijoias', text: 'Brilho para diferentes ocasiões.' },
];
