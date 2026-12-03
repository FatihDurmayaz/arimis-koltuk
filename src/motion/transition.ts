// Page transition: the dark curtain rises with a ground-shaped top edge (a wave of terrain rolls
// up over the page), then on the new page its bottom edge rolls up and away. Under 1 s each way.
import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';
import { ground } from '../lib/terrain';

const STEPS = 28;
function edge(level: number, phase: number, amp: number, top: boolean) {
  // level: 0..100 (% from top where the edge sits), amp in %
  const pts: string[] = [];
  for (let i = 0; i <= STEPS; i++) {
    const x = (i / STEPS) * 100;
    const y = level - ground.field(phase + i * 0.45) * amp;
    pts.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
  }
  return top ? `polygon(${pts.join(',')}, 100% 100%, 0% 100%)` : `polygon(0% 0%, 100% 0%, ${pts.reverse().join(',')})`;
}

export function terrainTransition() {
  setTransition({
    leave: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      const s = { p: 0 };
      gsap.set(c, { autoAlpha: 1 });
      return gsap.to(s, {
        p: 1, duration: 0.75, ease: ease.inOut,
        onUpdate: () => { panel.style.clipPath = edge(112 - s.p * 124, s.p * 4, 6 * (1 - s.p) + 1, true); },
      });
    },
    enter: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      const s = { p: 0 };
      return gsap.to(s, {
        p: 1, duration: 0.8, ease: ease.inOut,
        onUpdate: () => { panel.style.clipPath = edge(112 - s.p * 124, 4 + s.p * 4, 6 * s.p + 1, false); },
        onComplete: () => { gsap.set(c, { autoAlpha: 0 }); panel.style.clipPath = ''; },
      });
    },
  });
}
