import { useEffect, useRef, useState } from 'react';

/**
 * Observador único para todos os elementos que aparecem ao rolar.
 * Quando o elemento entra na tela, ele recebe a classe `is-in` e o CSS (motion.css)
 * dispara a animação. Cada elemento é animado uma única vez.
 */
const callbacks = new WeakMap();
let shared;
function observer() {
  if (!shared) {
    shared = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        callbacks.get(entry.target)?.();
        shared.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -9% 0px', threshold: 0 });
  }
  return shared;
}

/**
 * effect: up | fade | left | right | zoom | line | clip | words | odometer
 * delay: atraso em milissegundos (use para escalonar itens de uma lista)
 */
export default function Reveal({ as: Tag = 'div', effect = 'up', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const io = observer();
    callbacks.set(element, () => setInView(true));
    io.observe(element);
    return () => {
      io.unobserve(element);
      callbacks.delete(element);
    };
  }, []);

  return (
    <Tag ref={ref} className={`reveal reveal--${effect}${inView ? ' is-in' : ''} ${className}`.trim()}
      style={{ '--delay': `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

/** Divide um texto em palavras, cada uma dentro de uma máscara para a animação de subida. */
export function Words({ children, start = 0 }) {
  const words = String(children).split(' ');
  return words.map((word, index) => (
    <span key={`${word}-${index}`}>
      <span className="word"><span className="word-inner" style={{ '--w': start + index }}>{word}</span></span>
      {index < words.length - 1 ? ' ' : null}
    </span>
  ));
}

/** Número em que cada dígito rola até o valor final. O texto real fica disponível para leitores de tela. */
export function Odometer({ value }) {
  const digits = String(value).split('');
  return (
    <span className="odometer">
      <span className="sr-only">{value}</span>
      {digits.map((digit, index) => (
        <span className="odo-col" key={index} aria-hidden="true" style={{ '--d': digit, '--n': index }}>
          <span className="odo-strip">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <span key={n}>{n}</span>)}
          </span>
        </span>
      ))}
    </span>
  );
}
