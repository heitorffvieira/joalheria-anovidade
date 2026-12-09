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
  const cue = stage.querySelector('.store-intro-cue');
  const view = { retreat: 0, threshold: 0, street: 0, wide: 0 };
  let layout;
  let stopped = false;
  let animation;

  function measure() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const cover = ratio => Math.max(width, height * ratio);
    const roomWidth = cover(ASPECT.inside);
    const facadeWidth = cover(ASPECT.facade);

    // The lettering spans 42% of the last entrance frame and 18.5% of the first wide frame.
    const signRatio = .42 / .185;
    const doorWidth = Math.max(cover(ASPECT.door), facadeWidth * 1.12 / signRatio);
    const matchWidth = doorWidth * signRatio;
    const matchX = Math.min(width / 2, doorWidth * .305);
    const matchY = Math.max(height * .58, height - matchWidth / ASPECT.facade * (1 - .775));
    layout = {
      width, height, roomWidth, doorWidth, facadeWidth, matchWidth, matchX, matchY,
      landscape: unit((width / height - .7) / .8),
      corners: [[0, 0], [width, 0], [width, height], [0, height]],
    };
    lens.style.width = `${roomWidth}px`;
    door.style.width = `${doorWidth}px`;
    facade.style.width = `${facadeWidth}px`;
  }

  function frame(layer, ratio, baseWidth, width, x, y) {
    const height = width / ratio;
    const left = gsap.utils.clamp(layout.width - width, 0, x);
    const top = gsap.utils.clamp(layout.height - height, 0, y);
    layer.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${width / baseWidth})`;
    return { left, top, width, height };
  }

  function draw() {
    const { retreat, threshold, street, wide } = view;
    const { width, height, landscape, roomWidth, doorWidth, facadeWidth, matchWidth, matchX, matchY } = layout;

    // Pull back to the sign, then keep it in the same place across the cut.
    const startWidth = Math.max(width * 1.42, height * ASPECT.door * 2);
    const passageWidth = lerp(startWidth, doorWidth * 1.06, threshold);
    const doorSize = lerp(passageWidth, doorWidth, street);
    const doorFrame = frame(door, ASPECT.door, doorWidth, doorSize,
      lerp(width / 2 - doorSize * .70, matchX - doorSize * .305, street),
      lerp(height / 2 - doorSize / ASPECT.door * .755, matchY - doorSize / ASPECT.door * .54, street));

    inside.style.opacity = threshold > .72 ? 0 : 1;
    if (threshold < 1) {
      const roomSize = roomWidth * lerp(1.025, 1, retreat);
      const focus = lerp(lerp(.235, .35, retreat), .5, landscape);
      frame(lens, ASPECT.inside, roomWidth, roomSize, width / 2 - roomSize * focus,
        (height - roomSize / ASPECT.inside) / 2);
      const opening = unit((threshold - .05) / .95);
      inside.style.clipPath = opening === 0 ? '' : `polygon(${ENTRANCE.map(([u, v], i) => {
        const [x, y] = layout.corners[i];
        const edgeX = doorFrame.left + u * doorFrame.width;
        const edgeY = doorFrame.top + v * doorFrame.height;
        return `${lerp(x, edgeX, opening)}px ${lerp(y, edgeY, opening)}px`;
      }).join(',')})`;
      innerVideo.draw(retreat);
    }
    if (threshold > 0) doorVideo.draw(street);

    // A timed dissolve always finishes, even when scrolling stops at the cut.
    facadeView.style.opacity = street >= 1 ? 1 : 0;
    if (street > .1) {
      const wideSize = lerp(matchWidth, facadeWidth, wide);
      const finalX = width * .64 - facadeWidth * lerp(.77, .64, landscape);
      frame(facade, ASPECT.facade, facadeWidth, wideSize,
        lerp(matchX - matchWidth * .462, finalX, wide),
        lerp(matchY - matchWidth / ASPECT.facade * .775, height - facadeWidth / ASPECT.facade, wide));
      facadeVideo.draw(wide);
    }

    const cueProgress = unit((retreat - .06) / .38);
    cue.style.setProperty('--cue-opacity', 1 - cueProgress);
    cue.style.setProperty('--cue-shift', `${10 * cueProgress}px`);
    cue.style.setProperty('--cue-visibility', cueProgress >= 1 ? 'hidden' : 'visible');
    const phase = wide >= .83 ? 'revealed' : 'film';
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
    for (const layer of [inside, lens, door, facadeView, facade, cue]) {
      layer.removeAttribute('style');
    }
    ScrollTrigger.refresh();
  }

  function mediaError() {
    stop();
    onMediaError();
  }

  const doorVideo = scrubVideo(door.querySelector('video'), `${media}entrada.mp4`, mediaError);
  const facadeVideo = scrubVideo(facade.querySelector('video'), `${media}fachada.mp4`, mediaError);
  const innerVideo = scrubVideo(lens.querySelector('video'), `${media}interior.mp4`, mediaError, doorVideo.load);
  innerVideo.load();

  intro.classList.add('has-scroll-scene');
  measure();
  animation = gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate: draw,
    scrollTrigger: {
      trigger: intro,
      start: 'top top',
      end: () => `+=${intro.offsetHeight - stage.offsetHeight}`,
      scrub: .16,
      onRefresh: () => {
        measure();
        draw();
      },
    },
  });
  animation.to(view, { retreat: 1, duration: .39 }, 0);
  animation.to(view, { threshold: 1, duration: .22, ease: 'sine.inOut' }, .19);
  animation.to(view, { street: 1, duration: .32, ease: 'sine.inOut' }, .39);
  animation.to(view, { wide: 1, duration: .29, ease: 'sine.out' }, .71);
  // Keep the final composition pinned briefly before the next section enters.
  animation.to({}, { duration: .08 }, 1);
  draw();
  ScrollTrigger.refresh();

  return stop;
}
