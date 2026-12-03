// The driver module. One variable, distance travelled, feeds every trace on the page:
// the grey ground line (input), the red seat line (spring-damper output), the seat photo that
// rides the red line and the tags that name the ground. Speed = idle drive + scroll speed + pointer.
import { gsap } from 'gsap';
import { onPage, onScroll, prefersReducedMotion, ease } from '../engine';
import { drive, ground, groundAt, sample, points, type GroundKey } from '../lib/terrain';

type T = {
  el: HTMLElement; h: SVGPolylineElement; y: SVGPolylineElement; fn: (x: number) => number; amp: number;
  gain: { v: number }; always: boolean; hot: boolean; visible: boolean; offset: number; x: number;
  out: { h: Float32Array; y: Float32Array }; tags?: { h: HTMLElement; y: HTMLElement; names: Record<string, string>; prefix: string; last: string };
  seat?: HTMLElement; stage?: HTMLElement;
};

const N = 150, SPAN = 18;
let traces: T[] = [];
let speed = 0, scrollBoost = 0, pointerBoost = 0, lastPX = 0;

function draw(tr: T, w: number) {
  sample(tr.fn, tr.x + tr.offset, SPAN, N, tr.out);
  const a = tr.amp * tr.gain.v;
  tr.h.setAttribute('points', points(tr.out.h, 1000, 50, a));
  tr.y.setAttribute('points', points(tr.out.y, 1000, 50, a));
  const box = tr.el.getBoundingClientRect();
  const toPx = (v: number) => ((50 - v * a) / 100) * box.height;
  if (tr.seat && tr.stage) {
    const i = Math.round(0.76 * (N - 1));
    const sy = box.top - tr.stage.getBoundingClientRect().top + toPx(tr.out.y[i]);
    const slope = (toPx(tr.out.y[i + 4]) - toPx(tr.out.y[i - 4])) / ((8 / (N - 1)) * box.width);
    const deg = Math.max(-5, Math.min(5, Math.atan(slope) * 57.3 * 0.3)); // the seat tilts a little, never like the ground
    tr.seat.style.transform = `translate3d(0, ${sy.toFixed(1)}px, 0) rotate(${deg.toFixed(2)}deg)`;
  }
  if (tr.tags) {
    const ih = Math.round(0.035 * (N - 1));
    const x = 0.035 * box.width;
    // each tag sits on the side of its line away from the other line, so they never collide
    const ph = toPx(tr.out.h[ih]), py = toPx(tr.out.y[ih]), above = ph < py;
    tr.tags.h.style.transform = `translate3d(${x}px, ${(ph + (above ? -30 : 14)).toFixed(1)}px, 0)`;
    tr.tags.y.style.transform = `translate3d(${x}px, ${(py + (above ? 14 : -30)).toFixed(1)}px, 0)`;
    const g = groundAt(tr.x + tr.offset + SPAN * 0.5);
    if (g !== tr.tags.last) { tr.tags.last = g; tr.tags.h.lastChild!.textContent = `${tr.tags.prefix} · ${tr.tags.names[g] ?? g}`; }
  }
}

function tick(_t: number, dtMs: number) {
  const dt = Math.min(dtMs, 50) / 1000;
  scrollBoost *= 0.92; pointerBoost *= 0.9;
  speed = 0.9 + scrollBoost + pointerBoost;
  for (const tr of traces) {
    if (!tr.visible) continue;
    if (!tr.always && !tr.hot && tr.gain.v <= 1.001) continue;
    tr.x += dt * (tr.always ? speed : tr.hot ? 3.2 : 1.2);
    draw(tr, 0);
  }
}

export function startRide() {
  if (prefersReducedMotion()) {
    // Still place the seat and tags on the static lines.
    onPage(() => {
      traces = collect();
      traces.forEach((tr) => draw(tr, 0));
      const onR = () => traces.forEach((tr) => draw(tr, 0));
      addEventListener('resize', onR);
      return () => { removeEventListener('resize', onR); traces = []; };
    });
    return;
  }
  gsap.ticker.add(tick);
  onScroll(({ velocity }) => { scrollBoost = Math.min(7, scrollBoost + Math.abs(velocity) * 0.06); });
  addEventListener('pointermove', (e) => { const d = Math.abs(e.clientX - lastPX); lastPX = e.clientX; pointerBoost = Math.min(2.5, pointerBoost + d * 0.01); }, { passive: true });

  onPage(({ intro }) => {
    traces = collect();
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const tr = traces.find((t) => t.el === e.target); if (tr) tr.visible = e.isIntersecting;
    }));
    traces.forEach((tr) => { io.observe(tr.el); draw(tr, 0); });

    // Hero intro: the drive starts. The traces wipe in from the left, the seat drops onto its line.
    const hero = traces.find((t) => t.seat);
    if (hero) {
      const svg = hero.el.querySelector('svg')!;
      const inner = hero.seat!.querySelector<HTMLElement>('.hero__seat-drop')!;
      gsap.set(svg, { clipPath: 'inset(0% 100% 0% 0%)' });
      gsap.set(inner, { y: -60, autoAlpha: 0 });
      gsap.set(Object.values(hero.tags ? { a: hero.tags.h, b: hero.tags.y } : {}), { autoAlpha: 0 });
      intro.add(gsap.to(svg, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: ease.inOut }), 0.15);
      intro.add(gsap.to(inner, { y: 0, autoAlpha: 1, duration: 1.1, ease: ease.settle }), 1.05);
      if (hero.tags) intro.add(gsap.to([hero.tags.h, hero.tags.y], { autoAlpha: 1, duration: 0.6, stagger: 0.08 }), 1.4);
    }

    // Index rows: the ground gets rougher and starts moving while the row is hovered or focused.
    const offs: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-row]').forEach((row) => {
      const tr = traces.find((t) => row.contains(t.el)); if (!tr) return;
      const on = () => { tr.hot = true; gsap.to(tr.gain, { v: 1.7, duration: 0.6, ease: ease.settle, overwrite: true }); };
      const off = () => { tr.hot = false; gsap.to(tr.gain, { v: 1, duration: 0.8, ease: ease.out, overwrite: true }); };
      row.addEventListener('pointerenter', on); row.addEventListener('pointerleave', off);
      row.addEventListener('focus', on); row.addEventListener('blur', off);
      offs.push(() => { row.removeEventListener('pointerenter', on); row.removeEventListener('pointerleave', off); row.removeEventListener('focus', on); row.removeEventListener('blur', off); });
    });
    const onR = () => traces.forEach((tr) => draw(tr, 0));
    addEventListener('resize', onR);
    return () => { io.disconnect(); offs.forEach((f) => f()); removeEventListener('resize', onR); traces = []; };
  });
}

function collect(): T[] {
  return [...document.querySelectorAll<HTMLElement>('[data-trace]')].map((el, i) => {
    const key = el.dataset.trace as GroundKey | 'drive';
    const stage = el.closest<HTMLElement>('[data-stage]') ?? undefined;
    const th = el.querySelector<HTMLElement>('[data-tag="h"]'), ty = el.querySelector<HTMLElement>('[data-tag="y"]');
    const names = stage?.dataset.names ? JSON.parse(stage.dataset.names) : {};
    return {
      el, h: el.querySelector('.trace__h')!, y: el.querySelector('.trace__y')!,
      fn: key === 'drive' ? drive : ground[key], amp: parseFloat(el.dataset.amp || '30'), gain: { v: 1 },
      always: el.hasAttribute('data-always'), hot: false, visible: true, offset: 3, x: 0,
      out: { h: new Float32Array(N), y: new Float32Array(N) },
      tags: th && ty ? { h: th, y: ty, names, prefix: stage?.dataset.prefix ?? '', last: '' } : undefined,
      seat: stage?.querySelector<HTMLElement>('[data-ride-seat]') ?? undefined, stage,
    };
  });
}
