/**
 * Site chrome in the Vespra layout: fixed header with live meta, full-screen
 * menu, cream contact footer, back-to-top ring, first-visit preloader and the
 * route-change curtain.
 */
import { en } from '@/i18n';
import { smooth } from '@/lib/vespra';
import { useTheme } from '@/providers/ThemeProvider';
import { STUDIO } from '@/utils/studio';
import { Link, useLocation } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { BtnContent, Clock, Letters, Roll, Words } from './primitives';
import { CALENDLY, COUNTS, MAIL, NAV, PROFILES } from './site';

const pad = (n: number) => String(n).padStart(2, '0');

const isActive = (pathname: string, path: string) =>
  path === '/' ? pathname === '/' : pathname.startsWith(path);

/** Shows the mode you switch to: a sun in dark mode, a moon in light mode. */
const ThemeSwitch = ({ labelled = false }: { labelled?: boolean }) => {
  const { theme, toggleTheme } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  const label = `Switch to ${next} mode`;
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={labelled ? 'inline-flex items-center gap-2 text-left' : '-m-3 shrink-0 p-3'}
      aria-label={label}
      title={label}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {next === 'light' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
      {labelled ? <Roll text={next === 'light' ? 'Light mode' : 'Dark mode'} /> : null}
    </button>
  );
};

export const Header = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Close on navigation.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const doc = document.documentElement;
    doc.classList.toggle('is-menu-open', open);
    const page = document.getElementById('page');
    const menu = menuRef.current;
    if (menu) menu.inert = !open;
    if (page) page.inert = open;
    if (!open) return;
    const t = window.setTimeout(
      () => menu?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }),
      500,
    );
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      btnRef.current?.focus();
    };
    document.addEventListener('keydown', key);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  return (
    <>
      <header className="hdr">
        <Link to="/" className="hdr__logo" aria-label="Sal Anvarov — home">
          <img className="logo-mark" src="/favicon.svg" alt="" aria-hidden="true" />
          SAL ANVAROV
        </Link>
        <div className="hdr__meta mono">
          <span className="muted">Designer &amp; full stack developer</span>
          <br />
          <span className="muted">{en.contact.contact.location.location}</span>
        </div>
        <div className="hdr__status mono">
          {CALENDLY ? (
            <a href={CALENDLY} target="_blank" rel="noreferrer noopener">
              <span className="dot" aria-hidden="true" />
              Book a chat ↗
            </a>
          ) : (
            <span>
              <span className="dot" aria-hidden="true" />
              {STUDIO.name}
            </span>
          )}
          <br />
          <span className="muted">
            Toronto <Clock />
          </span>
        </div>
        <nav className="hdr__nav mono" aria-label="Primary">
          {NAV.filter((n) => n.path !== '/' && n.path !== '/credentials').map((n) => (
            <Link
              key={n.path}
              to={n.path}
              aria-current={isActive(pathname, n.path) ? 'page' : undefined}
            >
              <Roll text={n.label} />
              {COUNTS[n.path] ? <sup>{pad(COUNTS[n.path])}</sup> : null}
            </Link>
          ))}
          <ThemeSwitch />
          <button
            ref={btnRef}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
            <span className="menu-btn__icon" aria-hidden="true" />
          </button>
        </nav>
      </header>

      <div className="menu" id="site-menu" ref={menuRef} aria-label="Site menu">
        <nav className="menu__main" aria-label="Main menu">
          <ul>
            {NAV.map((n, i) => (
              <li key={n.path}>
                <Link
                  to={n.path}
                  aria-current={isActive(pathname, n.path) ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="mono">{pad(i + 1)}</span>
                  <span className="t">{n.label}</span>
                  <span className="it" aria-hidden="true">
                    {n.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__side">
          <div className="menu__group">
            <h6 className="mono">Studio</h6>
            <div className="menu__links">
              <a href={STUDIO.url} target="_blank" rel="noopener">
                {STUDIO.name} ↗
              </a>
              {CALENDLY ? (
                <a href={CALENDLY} target="_blank" rel="noreferrer noopener">
                  Book a chat ↗
                </a>
              ) : null}
            </div>
          </div>
          <div className="menu__group">
            <h6 className="mono">More</h6>
            <div className="menu__links">
              <a href="/rss.xml">RSS feed</a>
              <a href="/llms.txt">llms.txt</a>
              <ThemeSwitch labelled />
            </div>
          </div>
          <div className="menu__group">
            <h6 className="mono">Say hello</h6>
            <a className="ulink text-2xl font-semibold tracking-tight" href={`mailto:${MAIL}`}>
              {MAIL}
            </a>
          </div>
          <div className="menu__foot mono">
            {PROFILES.map((p) => (
              <a key={p.label} href={p.href} target="_blank" rel="noreferrer noopener">
                {p.label} ↗
              </a>
            ))}
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </>
  );
};

const CopyButton = ({ text }: { text: string }) => {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="copy-btn"
      aria-label={done ? 'Copied' : 'Copy e-mail address'}
      onClick={() => {
        navigator.clipboard?.writeText(text).catch(() => {});
        setDone(true);
        window.setTimeout(() => setDone(false), 1400);
      }}
    >
      {done ? '✓' : '⧉'}
    </button>
  );
};

export const Footer = ({ slim = false }: { slim?: boolean }) => (
  <footer className="ft ft--cream" id="contact">
    <div className="ft-me__top mono">
      <span>(Contact) — Let’s collaborate</span>
      <span>{en.contact.contact.location.location}</span>
      <span>
        Toronto <Clock />
      </span>
    </div>
    {slim ? null : (
      <>
        <h2 className="ft__title" data-inview="">
          <Words text="Let’s collaborate" />{' '}
          <span className="it">
            <Words text="together." start={2} />
          </span>
        </h2>
        <div className="ft-me__mail">
          <a className="mail" href={`mailto:${MAIL}`}>
            {MAIL}
          </a>
          <CopyButton text={MAIL} />
          {CALENDLY ? (
            <a className="btn btn--ink" href={CALENDLY} target="_blank" rel="noreferrer noopener">
              <BtnContent label="Book a chat" icon="↗" />
            </a>
          ) : null}
        </div>
      </>
    )}
    <div className="ft__cols">
      <div>
        <span className="mono">Elsewhere</span>
        {PROFILES.map((p) => (
          <a key={p.label} href={p.href} target="_blank" rel="noreferrer noopener">
            {p.label} ↗
          </a>
        ))}
        <a href={STUDIO.url} target="_blank" rel="noopener">
          {STUDIO.name} ↗
        </a>
      </div>
      <div>
        <span className="mono">Writing</span>
        <Link to="/blog">Blog</Link>
        <a href="/rss.xml">RSS feed</a>
        <a href="/llms.txt">llms.txt</a>
      </div>
      <div>
        <span className="mono">Pages</span>
        {NAV.slice(1).map((n) => (
          <Link key={n.path} to={n.path}>
            {n.label}
          </Link>
        ))}
      </div>
      <div>
        <span className="mono">© {new Date().getFullYear()}</span>
        <span>Sal Anvarov</span>
        <span>Made with 💙 and ☕</span>
        <span>{en.contact.contact.location.location}</span>
      </div>
    </div>
    <div className="ft__giant" aria-hidden="true">
      <Letters text="SAL" />
      <span className="o" />
    </div>
  </footer>
);

export const ToTop = () => {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const b = ref.current;
    if (!b) return;
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      b.classList.toggle('is-on', window.scrollY > 600);
      b.style.setProperty('--p', String(h > 0 ? window.scrollY / h : 0));
    };
    window.addEventListener('scroll', on, { passive: true });
    on();
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <button ref={ref} type="button" className="to-top" aria-label="Back to top" onClick={() => smooth.to(0)}>
      <svg viewBox="0 0 62 62" aria-hidden="true">
        <circle cx="31" cy="31" r="29" />
      </svg>
      ↑
    </button>
  );
};

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** First visit per session: 000 → 100 counter with the eclipse orb. */
export const Preloader = () => {
  const [state, setState] = useState<'run' | 'done' | 'gone'>(() => {
    try {
      if (reduceMotion() || sessionStorage.getItem('sal-visited')) return 'gone';
      sessionStorage.setItem('sal-visited', '1');
    } catch {
      return 'gone';
    }
    return 'run';
  });
  const count = useRef<HTMLDivElement>(null);
  const moon = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state !== 'run') return;
    const start = performance.now();
    const dur = 1700;
    let raf = 0;
    const frame = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      if (count.current) count.current.textContent = String(Math.round(e * 100)).padStart(3, '0');
      moon.current?.style.setProperty('--p', `${100 - e * 100}%`);
      if (p < 1) raf = requestAnimationFrame(frame);
      else
        window.setTimeout(() => {
          setState('done');
          window.setTimeout(() => setState('gone'), 1200);
        }, 250);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [state]);
  if (state === 'gone') return null;
  return (
    <div className={`preloader ${state === 'done' ? 'is-done' : ''}`} aria-hidden="true">
      <div className="preloader__orb">
        <div className="preloader__moon" ref={moon} />
      </div>
      <div className="preloader__count" ref={count}>
        000
      </div>
      <div className="preloader__label mono">Sal Anvarov — Toronto</div>
    </div>
  );
};

/** Curtain that lifts off each newly opened page, showing its name. */
export const Curtain = () => {
  const { pathname } = useLocation();
  const prev = useRef(pathname);
  const [phase, setPhase] = useState<'' | 'is-cover' | 'is-out'>('');
  useEffect(() => {
    // Only on navigation, never on first load (StrictMode re-runs effects).
    if (prev.current === pathname) return;
    prev.current = pathname;
    if (reduceMotion()) return;
    setPhase('is-cover');
    let t = 0;
    const r = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setPhase('is-out');
        t = window.setTimeout(() => setPhase(''), 1100);
      }),
    );
    return () => {
      cancelAnimationFrame(r);
      window.clearTimeout(t);
    };
  }, [pathname]);
  const idx = NAV.findIndex((n) => isActive(pathname, n.path));
  const label = NAV[idx]?.label ?? 'Sal';
  return (
    <div className={`curtain ${phase}`} aria-hidden="true">
      <span />
      <span />
      <b className="curtain__label">
        {label} <i>{pad(idx + 1)}</i>
      </b>
    </div>
  );
};
