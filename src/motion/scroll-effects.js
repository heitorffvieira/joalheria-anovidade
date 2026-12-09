import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_SHIFT = 12;

/**
 * Efeitos ligados diretamente à posição da rolagem (scrub).
 * - [data-parallax]: a foto se move mais devagar que a moldura.
 * - [data-drift]: elemento desliza na vertical (em px) enquanto atravessa a tela.
 * - [data-marquee]: faixa de texto desliza na horizontal (-1 para a esquerda, 1 para a direita).
 * As animações de entrada (aparecer ao rolar) ficam em CSS, em motion.css.
 */
export function initScrollEffects(root = document) {
  const context = gsap.context(() => {
    root.querySelectorAll('[data-parallax]').forEach((photo) => {
      const amount = Number.parseFloat(photo.dataset.parallax) || 8;
      gsap.fromTo(photo,
        { yPercent: -amount, scale: 1.2 },
        {
          yPercent: amount, scale: 1.2, ease: 'none',
          scrollTrigger: { trigger: photo.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
    });

    root.querySelectorAll('[data-drift]').forEach((element) => {
      const distance = Number.parseFloat(element.dataset.drift) || -40;
      gsap.fromTo(element,
        { y: -distance },
        {
          y: distance, ease: 'none',
          scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: .6 },
        });
    });

    root.querySelectorAll('[data-marquee]').forEach((row) => {
      const toRight = Number(row.dataset.marquee) > 0;
      gsap.fromTo(row,
        { xPercent: toRight ? -MARQUEE_SHIFT : 0 },
        {
          xPercent: toRight ? 0 : -MARQUEE_SHIFT, ease: 'none',
          scrollTrigger: { trigger: row.parentElement, start: 'top bottom', end: 'bottom top', scrub: .5 },
        });
    });
  }, root);

  // Imagens carregadas depois mudam a altura da página; recalcula as posições.
  let frame;
  const resize = new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => ScrollTrigger.refresh());
  });
  resize.observe(document.body);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    context.revert();
  };
}
