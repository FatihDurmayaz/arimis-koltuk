// Interface behaviour: header state, mobile menu, index preview, explainer chapters, catalog filter, quote form.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, isTouch, prefersReducedMotion, ease } from '../engine';

export function startUI() {
  // Header: hairline once scrolled; steps aside on the way down, returns on the way up.
  let last = 0;
  onScroll(({ y }) => {
    const h = document.documentElement.classList;
    h.toggle('is-scrolled', y > 8);
    if (Math.abs(y - last) < 6) return;
    h.toggle('frame-away', y > 240 && y > last && !document.querySelector('.mnav.is-open'));
    last = y;
  });

  onPage(() => {
    document.documentElement.classList.remove('frame-away', 'is-scrolled');
    const offs: (() => void)[] = [];
    const on = (el: EventTarget, ev: string, fn: EventListener) => { el.addEventListener(ev, fn); offs.push(() => el.removeEventListener(ev, fn)); };

    // Mobile menu: dialog with focus trap and Escape.
    const menu = document.querySelector<HTMLElement>('[data-menu]');
    const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
    if (menu && openBtn) {
      const focusables = () => [...menu.querySelectorAll<HTMLElement>('a, button')];
      const close = () => { menu.classList.remove('is-open'); openBtn.setAttribute('aria-expanded', 'false'); document.documentElement.style.overflow = ''; openBtn.focus(); };
      on(openBtn, 'click', () => { menu.classList.add('is-open'); openBtn.setAttribute('aria-expanded', 'true'); document.documentElement.style.overflow = 'hidden'; setTimeout(() => focusables()[0]?.focus(), 50); });
      on(menu.querySelector('[data-menu-close]')!, 'click', close);
      on(menu, 'keydown', ((e: KeyboardEvent) => {
        if (e.key === 'Escape') close();
        if (e.key !== 'Tab') return;
        const f = focusables(); const first = f[0], lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }) as EventListener);
    }

    // Index list: a preview of the group follows the pointer.
    const preview = document.querySelector<HTMLElement>('[data-preview]');
    if (preview && !isTouch() && !prefersReducedMotion()) {
      const img = preview.querySelector('img')!;
      const x = gsap.quickTo(preview, 'x', { duration: 0.55, ease: 'power3.out' });
      const y = gsap.quickTo(preview, 'y', { duration: 0.55, ease: 'power3.out' });
      let open = false;
      const show = (src: string) => {
        if (!img.src.endsWith(src)) img.src = src;
        if (!open) gsap.to(preview, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.out, overwrite: 'auto' });
        open = true;
      };
      const hide = () => { open = false; gsap.to(preview, { clipPath: 'inset(50% 50% 50% 50%)', duration: 0.45, ease: ease.soft, overwrite: 'auto' }); };
      const list = document.querySelector<HTMLElement>('[data-index]')!;
      on(list, 'pointermove', ((e: PointerEvent) => {
        const row = (e.target as HTMLElement).closest<HTMLElement>('[data-row]');
        // never cover the group name: sit right of the pointer and right of the name
        const lab = row?.querySelector('.idx__label')?.getBoundingClientRect();
        const px = Math.max(e.clientX + 28, lab ? lab.right + 40 : 0);
        x(Math.min(px, innerWidth - preview.offsetWidth - 16)); y(e.clientY - preview.offsetHeight / 2);
        if (row) show(row.dataset.img!); else hide();
      }) as EventListener);
      on(list, 'pointerleave', hide);
      const onS = onScroll(() => { if (open && !list.matches(':hover')) hide(); });
      offs.push(() => { onS(); });
    }

    // Explainer: the figure caption names the chapter being read.
    const label = document.querySelector<HTMLElement>('[data-chapter-label]');
    const num = document.querySelector<HTMLElement>('[data-chapter-num]');
    document.querySelectorAll<HTMLElement>('[data-chapter]').forEach((ch, i, all) => {
      ScrollTrigger.create({
        trigger: ch, start: 'top 55%', end: 'bottom 55%',
        onToggle: (st) => {
          if (!st.isActive || !label) return;
          label.textContent = ch.dataset.chapter!;
          const mark = document.querySelector<HTMLElement>('[data-mark]');
          const [mx, my] = (ch.dataset.markAt || '50 50').split(' ');
          if (mark) mark.style.translate = `${mx}% ${my}%`;
          if (num) num.textContent = `${String(i + 1).padStart(2, '0')} / ${String(all.length).padStart(2, '0')}`;
          if (!prefersReducedMotion()) gsap.fromTo(label, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: ease.settle });
        },
      });
    });

    // Catalog: group chips + code search, all client side over static cards.
    const cat = document.querySelector<HTMLElement>('[data-catalog]');
    if (cat) {
      const cards = [...cat.querySelectorAll<HTMLElement>('[data-card]')];
      const chips = [...cat.querySelectorAll<HTMLButtonElement>('[data-chip]')];
      const q = cat.querySelector<HTMLInputElement>('[data-q]')!;
      const count = cat.querySelector<HTMLElement>('[data-count]')!;
      const empty = cat.querySelector<HTMLElement>('[data-empty]')!;
      const tpl = count.dataset.tpl!;
      const norm = (s: string) => s.toLowerCase().replace(/[\s\-\/._]/g, '');
      let group = new URLSearchParams(location.search).get('g') || 'all';
      const apply = () => {
        const term = norm(q.value);
        let n = 0;
        for (const c of cards) {
          const ok = (group === 'all' || c.dataset.cats!.split(' ').includes(group)) && (!term || norm(c.dataset.code!).includes(term));
          c.hidden = !ok; if (ok) n++;
        }
        chips.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.chip === group)));
        count.textContent = tpl.replace('{n}', String(n));
        empty.hidden = n > 0;
        ScrollTrigger.refresh();
      };
      chips.forEach((b) => on(b, 'click', () => { group = b.dataset.chip!; const u = new URL(location.href); if (group === 'all') u.searchParams.delete('g'); else u.searchParams.set('g', group); history.replaceState(history.state, '', u); apply(); }));
      on(q, 'input', apply);
      apply();
    }

    // Quote form → mailto with everything filled in.
    const form = document.querySelector<HTMLFormElement>('[data-quote-form]');
    if (form) on(form, 'submit', ((e: SubmitEvent) => {
      e.preventDefault();
      const f = new FormData(form);
      const get = (k: string) => String(f.get(k) || '').trim();
      const lines = [get('message'), '', get('models') && `Model: ${get('models')}`, '', get('name'), get('company'), get('email'), get('phone')].filter((l) => l !== false);
      const subject = get('subject') || form.dataset.subject!;
      location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    }) as EventListener);

    return () => offs.forEach((f) => f());
  });
}
