import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// One authored moment on load (grid draws, name sets in), then section
// numerals step in as they arrive. Content is visible without JS; every
// tween starts from a state GSAP sets itself, and reduced motion skips all.
export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const ease = 'expo.out';

    gsap.from('[data-grid-line]', {
      scaleY: 0,
      duration: 1.1,
      ease,
      stagger: 0.04,
    });

    const lines = gsap.utils.toArray<HTMLElement>('[data-set-line]');
    if (lines.length) {
      gsap.from(lines, {
        yPercent: 105,
        duration: 1,
        ease,
        stagger: 0.09,
        delay: 0.15,
      });
    }

    gsap.utils.toArray<HTMLElement>('[data-section-num]').forEach((el) => {
      gsap.from(el, {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.7,
        ease,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
  });
}
