import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FPS = 30;
const ASPECT = { inside: 704 / 402, door: 608 / 1080, facade: 568 / 346 };
// Coordinates of the glass entrance in the first frame of entrada.mp4.
const ENTRANCE = [[.413, .592], [1.01, .56], [1.01, .98], [.387, 1.015]];

const unit = gsap.utils.clamp(0, 1);
const lerp = gsap.utils.interpolate;

function scrubVideo(element, source, onError, onReady) {
  let progress = 0;

  function seek() {
    if (!Number.isFinite(element.duration) || element.seeking) return;
    const lastFrame = Math.max(0, Math.round(element.duration * FPS) - 1);
    const target = Math.round(lastFrame * progress) / FPS;
    if (Math.abs(element.currentTime - target) > .5 / FPS) element.currentTime = target;
  }

  function showFirstFrame() {
    seek();
    element.classList.add('has-frame');
    onReady?.();
  }

  function load() {
    if (element.hasAttribute('src')) return;
    element.preload = 'auto';
    element.src = source;
  }

  element.addEventListener('loadeddata', showFirstFrame);
  element.addEventListener('loadedmetadata', seek);
  element.addEventListener('seeked', seek);
  element.addEventListener('error', onError);
  return {
    load,
    draw(value) {
      progress = value;
      load();
      seek();
    },
    dispose() {
      element.removeEventListener('loadeddata', showFirstFrame);
      element.removeEventListener('loadedmetadata', seek);
      element.removeEventListener('seeked', seek);
      element.removeEventListener('error', onError);
      element.classList.remove('has-frame');
      element.removeAttribute('src');
      element.load();
    },
  };
}

export function createStoreScene(intro, stage, media, onMediaError) {
  const inside = stage.querySelector('.store-intro-interior');
  const lens = stage.querySelector('.store-intro-lens');
  const door = stage.querySelector('.store-intro-exterior');
  const facadeView = stage.querySelector('.store-intro-facade-view');
  const facade = stage.querySelector('.store-intro-facade');
  const ambient = stage.querySelector('.store-intro-ambient');
  const cue = stage.querySelector('.store-intro-cue');
  const view = { retreat: 0, threshold: 0, street: 0, wide: 0, settled: 0 };
  let layout;
  let stopped = false;
  let animation;
  let lastCueProgress = 0;

  function measure() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const landscape = unit((width / height - .88) / .62);
    const cover = (ratio) => {
      const w = Math.max(width, height * ratio);
      return { w, h: w / ratio };
    };
    layout = {
      width, height, landscape,
      inside: cover(ASPECT.inside), door: cover(ASPECT.door), facade: cover(ASPECT.facade),
      corners: [[0, 0], [width, 0], [width, height], [0, height]],
    };
    lens.style.width = `${layout.inside.w}px`;
    door.style.width = `${layout.door.w}px`;
    facade.style.width = `${layout.facade.w}px`;
  }

  function camera(base, zoom, focusX, focusY, bounded = true) {
    const w = base.w * zoom;
    const h = base.h * zoom;
    const x = layout.width / 2 - w * focusX;
    const y = layout.height / 2 - h * focusY;
    return {
      w, h,
      x: bounded && w >= layout.width ? gsap.utils.clamp(layout.width - w, 0, x) : x,
      y: h >= layout.height ? gsap.utils.clamp(layout.height - h, 0, y) : y,
    };
  }

  function setView(layer, position, scale) {
    layer.style.transform = `translate3d(${position.x}px,${position.y}px,0) scale(${scale})`;
  }

  function draw() {
    const { retreat, threshold, street, wide } = view;
    const { landscape } = layout;
    const roomZoom = lerp(lerp(1.08, 1.07, landscape), 1.014, retreat);
    const portraitFocus = lerp(.485, .435, retreat) * (568 / 704);
    const landscapeFocus = lerp(.50, .46, retreat);
    const room = camera(layout.inside, roomZoom, lerp(portraitFocus, landscapeFocus, landscape), lerp(.51, .53, retreat));
    const doorZoom = lerp(lerp(lerp(3.24, 1.83, landscape), lerp(1.18, .94, landscape), threshold),
      lerp(1.014, .64, landscape), street);
    const doorway = camera(layout.door, doorZoom,
      lerp(.70, lerp(.43, .51, landscape), street),
      lerp(lerp(.755, lerp(.713, .655, landscape), threshold), lerp(.5, .6, landscape), street),
      landscape === 0,
    );

    setView(lens, room, roomZoom);
    setView(door, doorway, doorZoom);

    const opening = unit((threshold - .06) / .78);
    const jamb = unit((threshold - .87) / .13);
    inside.hidden = threshold >= 1;
    if (threshold < 1) {
      // During the passage, the interior shot disappears behind the door jamb.
      inside.style.clipPath = opening === 0 ? '' : `polygon(${ENTRANCE.map(([u, v], i) => {
        const [x, y] = layout.corners[i];
        const [edgeX, edgeY] = ENTRANCE[i === 0 ? 1 : i === 3 ? 2 : i];
        const stopX = doorway.x + lerp(u, edgeX, jamb) * doorway.w;
        const stopY = doorway.y + lerp(v, edgeY, jamb) * doorway.h;
        return `${lerp(x, stopX, opening)}px ${lerp(y, stopY, opening)}px`;
      }).join(',')})`;
      innerVideo.draw(retreat);
    }
    if (threshold > .08) doorVideo.draw(street);

    const reveal = unit(wide / .18);
    const wideZoom = lerp(lerp(1.17, 1.13, landscape), 1.015, wide);
    const wideX = lerp(lerp(.46, .60, landscape), lerp(.45, .55, landscape), wide);
    const wideCamera = camera(layout.facade, wideZoom, wideX, lerp(.57, .52, wide));
    setView(facade, wideCamera, wideZoom);
    const edge = (1 - reveal) * 105;
    facadeView.style.clipPath = reveal >= 1 ? 'none'
      : `polygon(${Math.min(100, edge + 4)}% 0, 100% 0, 100% 100%, ${Math.min(100, edge - 1)}% 100%)`;
    if (street > .16) facadeVideo.load();
    if (wide > 0) facadeVideo.draw(wide);

    ambient.style.transform = `translate3d(${-14 * street}px,${-20 * wide}px,0) scale(${1.13 - .038 * wide})`;
    const playhead = animation?.progress() ?? 0;
    const cueProgress = unit((playhead - .025) / .15);
    if (cueProgress !== lastCueProgress) {
      cue.style.setProperty('--cue-opacity', 1 - cueProgress);
      cue.style.setProperty('--cue-shift', `${10 * cueProgress}px`);
      cue.style.setProperty('--cue-visibility', cueProgress >= 1 ? 'hidden' : 'visible');
      lastCueProgress = cueProgress;
    }
    const phase = view.settled > 0 ? 'revealed' : 'film';
    if (intro.dataset.introPhase !== phase) intro.dataset.introPhase = phase;
  }

  function stop() {
    if (stopped) return;
    stopped = true;
    animation?.revert();
    innerVideo.dispose();
    doorVideo.dispose();
    facadeVideo.dispose();
    intro.classList.remove('has-scroll-scene');
    inside.hidden = false;
    for (const layer of [inside, lens, door, facadeView, facade, ambient, cue]) {
      layer.removeAttribute('style');
    }
    ScrollTrigger.refresh();
  }

  function mediaError() {
    stop();
    onMediaError();
  }

  const suffix = window.matchMedia('(max-width: 700px)').matches ? '-mobile' : '';
  const doorVideo = scrubVideo(door.querySelector('video'), `${media}entrada${suffix}.mp4`, mediaError);
  const facadeVideo = scrubVideo(facade.querySelector('video'), `${media}fachada${suffix}.mp4`, mediaError);
  const innerVideo = scrubVideo(lens.querySelector('video'), `${media}interior${suffix}.mp4`, mediaError, doorVideo.load);
  innerVideo.load();

  intro.classList.add('has-scroll-scene');
  measure();
  animation = gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate: draw,
    scrollTrigger: {
      trigger: intro,
      start: 'top top',
      end: 'bottom bottom',
      scrub: .22,
      onRefresh: () => {
        measure();
        draw();
      },
    },
  });
  animation.to(view, { retreat: 1, duration: .40 }, 0);
  animation.to(view, { threshold: 1, duration: .40, ease: 'sine.inOut' }, .13);
  animation.to(view, { street: 1, duration: .34, ease: 'sine.out' }, .53);
  animation.to(view, { wide: 1, duration: .25, ease: 'sine.out' }, .75);
  animation.to(view, { settled: 1, duration: .08 }, 1);
  draw();
  ScrollTrigger.refresh();

  return stop;
}
