/**
 * Behaviour layer ported from the Vespra template's vespra.js (used under
 * licence). Markup is rendered by React components; these functions only add
 * classes, set CSS variables and attach listeners, and each returns a cleanup.
 *
 * - initGlobal(): once per app — header scroll state, custom cursor, smooth
 *   wheel scrolling.
 * - initPage(root): after every route render — reveal on scroll, count-ups,
 *   scroll text fill, stacking cards, spotlight cards, button fill origin.
 */

type Cleanup = () => void;

const docEl = document.documentElement;
const mq = (q: string) => window.matchMedia(q).matches;
const reduce = () => mq('(prefers-reduced-motion: reduce)');
const finePointer = () => mq('(hover: hover) and (pointer: fine)');
const lerp = (a: number, b: number, n: number) => a + (b - a) * n;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) =>
  Array.from(c.querySelectorAll<T & Element>(s)) as T[];

const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
window.addEventListener(
  'pointermove',
  (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  },
  { passive: true },
);

const onScroll = (fn: () => void): Cleanup => {
  let ticking = false;
  const h = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      fn();
    });
  };
  window.addEventListener('scroll', h, { passive: true });
  window.addEventListener('resize', h);
  fn();
  return () => {
    window.removeEventListener('scroll', h);
    window.removeEventListener('resize', h);
  };
};

/* ── Smooth scroll: inertia wheel scrolling (desktop only) ─────────── */

export const smooth = {
  to: (y: number) =>
    window.scrollTo({ top: y, behavior: reduce() ? 'auto' : 'smooth' }),
  stop: () => {},
};

const smoothScroll = (): Cleanup => {
  if (reduce() || !finePointer()) return () => {};
  docEl.classList.add('has-smooth');
  let cur = window.scrollY;
  let target = cur;
  let running = false;
  let raf = 0;
  const max = () => docEl.scrollHeight - window.innerHeight;
  const loop = () => {
    cur = lerp(cur, target, 0.1);
    if (Math.abs(target - cur) < 0.5) {
      cur = target;
      running = false;
    }
    window.scrollTo(0, cur);
    if (running) raf = requestAnimationFrame(loop);
  };
  const start = () => {
    if (!running) {
      running = true;
      raf = requestAnimationFrame(loop);
    }
  };
  const canNativeScroll = (n: Element | null, e: WheelEvent) => {
    for (; n && n !== document.body; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 2)
        return true;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && /(auto|scroll)/.test(cs.overflowX))
        return true;
    }
    return false;
  };
  const wheel = (e: WheelEvent) => {
    if (e.ctrlKey || docEl.classList.contains('is-menu-open')) return;
    if (canNativeScroll(e.target as Element, e)) return;
    e.preventDefault();
    if (!running) target = cur = window.scrollY;
    const d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1);
    target = clamp(target + d, 0, max());
    start();
  };
  const scroll = () => {
    if (!running) target = cur = window.scrollY;
  };
  window.addEventListener('wheel', wheel, { passive: false });
  window.addEventListener('scroll', scroll, { passive: true });
  smooth.to = (y) => {
    cur = window.scrollY;
    target = clamp(y, 0, max());
    start();
  };
  // Route changes jump to the top; stop any glide still in flight.
  smooth.stop = () => {
    cancelAnimationFrame(raf);
    running = false;
    target = cur = window.scrollY;
  };
  return () => {
    window.removeEventListener('wheel', wheel);
    window.removeEventListener('scroll', scroll);
    cancelAnimationFrame(raf);
    docEl.classList.remove('has-smooth');
  };
};

/* ── Header: shrink once scrolled, hide on scroll down ──────────────── */

const header = (): Cleanup => {
  const h = document.querySelector('.hdr');
  if (!h) return () => {};
  let last = window.scrollY;
  return onScroll(() => {
    const y = window.scrollY;
    h.classList.toggle('is-scrolled', y > 40);
    if (!docEl.classList.contains('is-menu-open'))
      h.classList.toggle('is-hidden', y > 300 && y > last + 2);
    if (y < last - 2) h.classList.remove('is-hidden');
    last = y;
  });
};

/* ── Custom cursor (fine pointers, motion allowed) ─────────────────── */

const cursor = (): Cleanup => {
  if (!finePointer() || reduce()) return () => {};
  const c = document.createElement('div');
  c.className = 'cursor';
  c.setAttribute('aria-hidden', 'true');
  c.innerHTML = '<div class="cursor__ring"></div><div class="cursor__dot"></div>';
  document.body.appendChild(c);
  docEl.classList.add('has-cursor');
  const ring = c.firstElementChild as HTMLElement;
  const dot = c.lastElementChild as HTMLElement;
  let rx = mouse.x;
  let ry = mouse.y;
  let raf = 0;
  const loop = () => {
    rx = lerp(rx, mouse.x, 0.18);
    ry = lerp(ry, mouse.y, 0.18);
    dot.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    raf = requestAnimationFrame(loop);
  };
  loop();
  const over = (e: PointerEvent) => {
    c.style.opacity = '1';
    const t = e.target as Element;
    c.classList.toggle('is-hover', !!t.closest?.('a, button, label, .chip, [data-cursor-hover]'));
  };
  const leave = () => {
    c.style.opacity = '0';
  };
  document.addEventListener('pointerover', over);
  document.documentElement.addEventListener('pointerleave', leave);
  return () => {
    cancelAnimationFrame(raf);
    document.removeEventListener('pointerover', over);
    document.documentElement.removeEventListener('pointerleave', leave);
    c.remove();
    docEl.classList.remove('has-cursor');
  };
};

export const initGlobal = (): Cleanup => {
  docEl.classList.add('js');
  const fns = [smoothScroll(), header(), cursor()];
  return () => fns.forEach((f) => f());
};

/* ── Per page ───────────────────────────────────────────────────────── */

const countUp = (el: HTMLElement) => {
  const to = parseFloat(el.dataset.count ?? '0');
  const pad = parseInt(el.dataset.pad ?? '0', 10);
  const fmt = (v: number) => {
    const s = v.toFixed(0);
    return pad ? s.padStart(pad, '0') : s;
  };
  if (reduce()) {
    el.textContent = fmt(to);
    return;
  }
  const t0 = performance.now();
  const d = 1800;
  const f = (n: number) => {
    const p = clamp((n - t0) / d, 0, 1);
    el.textContent = fmt(to * (1 - Math.pow(1 - p, 4)));
    if (p < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
};

const reveal = (root: ParentNode): Cleanup => {
  const targets = $$('[data-reveal], [data-inview], [data-count], .skr', root);
  const show = (t: HTMLElement) => {
    t.classList.add('is-in');
    if (t.dataset.count) countUp(t);
  };
  if (!('IntersectionObserver' in window) || reduce()) {
    targets.forEach(show);
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        show(en.target as HTMLElement);
        io.unobserve(en.target);
      }),
    { rootMargin: '0px 0px -4% 0px', threshold: 0.01 },
  );
  targets.forEach((t) => io.observe(t));
  return () => io.disconnect();
};

const textFill = (root: ParentNode): Cleanup => {
  const els = $$('[data-fill]', root).map((r) => ({ r, words: $$('.fill-w', r) }));
  if (!els.length) return () => {};
  if (reduce()) {
    els.forEach(({ words }) => words.forEach((w) => w.classList.add('is-lit')));
    return () => {};
  }
  return onScroll(() => {
    const vh = window.innerHeight;
    els.forEach(({ r, words }) => {
      const b = r.getBoundingClientRect();
      if (b.bottom < -100 || b.top > vh + 100) return;
      const p = clamp((vh * 0.82 - b.top) / (b.height + vh * 0.25), 0, 1);
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('is-lit', i < n));
    });
  });
};

const stackCards = (root: ParentNode): Cleanup => {
  const stacks = $$('[data-stack]', root);
  if (!stacks.length) return () => {};
  const all = stacks.map((st) => {
    const cards = $$('.stack__card', st);
    cards.forEach((c, i) => c.style.setProperty('--i', String(i)));
    return cards;
  });
  if (reduce()) return () => {};
  return onScroll(() =>
    all.forEach((cards) =>
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const a = c.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        const p = clamp(1 - (b.top - a.top) / a.height, 0, 1);
        c.style.transform = `scale(${(1 - p * 0.06).toFixed(4)})`;
        c.style.filter = `brightness(${(1 - p * 0.45).toFixed(3)})`;
      }),
    ),
  );
};

const pointerVars = (root: ParentNode): Cleanup => {
  if (!finePointer()) return () => {};
  // Spotlight cards follow the pointer; buttons grow their fill from it.
  const move = (e: PointerEvent) => {
    const t = e.target as Element;
    const spot = t.closest?.<HTMLElement>('.spot');
    if (spot) {
      const r = spot.getBoundingClientRect();
      spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
      spot.style.setProperty('--my', `${e.clientY - r.top}px`);
    }
  };
  const btn = (e: PointerEvent) => {
    const b = (e.target as Element).closest?.<HTMLElement>('.btn');
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--bx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    b.style.setProperty('--by', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  };
  const el = root as HTMLElement;
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerover', btn);
  el.addEventListener('pointerout', btn);
  return () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerover', btn);
    el.removeEventListener('pointerout', btn);
  };
};

export const initPage = (root: ParentNode = document): Cleanup => {
  smooth.stop();
  const fns = [reveal(root), textFill(root), stackCards(root), pointerVars(root)];
  return () => fns.forEach((f) => f());
};
