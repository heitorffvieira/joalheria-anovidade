import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createStoreScene(intro, stage, onMediaError) {
  const interior = stage.querySelector('.store-intro-interior');
  const door = stage.querySelector('.store-intro-door');
  const facade = stage.querySelector('.store-intro-facade');
  const cue = stage.querySelector('.store-intro-cue');
  const photos = [interior, door, facade].map(shot => shot.querySelector('img'));
  let stopped = false;

  // Finish each dissolve in real time so pausing the scroll leaves a sharp photo.
  function updateScene() {
    const progress = timeline.progress();
    const shot = progress < .29 ? 'inside' : progress < .57 ? 'door' : 'outside';
    if (stage.dataset.shot !== shot) stage.dataset.shot = shot;
    const phase = progress < .83 ? 'film' : 'revealed';
    if (intro.dataset.introPhase !== phase) intro.dataset.introPhase = phase;
  }

  intro.classList.add('has-scroll-scene');
  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: intro,
      start: 'top top',
      end: () => `+=${intro.offsetHeight - stage.offsetHeight}`,
      scrub: .2,
    },
  });

  // Overlap camera movement on either side of both transitions.
  timeline.fromTo(interior, { scale: 1.13 }, { scale: 1, duration: .37 }, 0);
  timeline.fromTo(door, { scale: 1.24 }, { scale: 1, duration: .44 }, .21);
  timeline.fromTo(facade, { scale: 1.34 }, { scale: 1, duration: .46, ease: 'power1.out' }, .54);
  timeline.to(cue, {
    '--cue-opacity': 0, '--cue-shift': '12px', duration: .12,
  }, .025);
  timeline.set(cue, { '--cue-visibility': 'hidden' }, .145);
  timeline.eventCallback('onUpdate', updateScene);
  ScrollTrigger.refresh();
  updateScene();

  function stop() {
    if (stopped) return;
    stopped = true;
    for (const photo of photos) photo.removeEventListener('error', mediaError);
    timeline.revert();
    delete stage.dataset.shot;
    intro.classList.remove('has-scroll-scene');
    ScrollTrigger.refresh();
  }

  function mediaError() {
    stop();
    onMediaError();
  }

  for (const photo of photos) photo.addEventListener('error', mediaError);
  if (photos.some(photo => photo.complete && !photo.naturalWidth)) mediaError();
  return stop;
}
