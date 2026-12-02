/**
 * React versions of the Vespra template's markup helpers. They render the
 * same structure the template's JS would have produced (split words, letters,
 * roll labels, rotating words), so vespra.css styles them unchanged and the
 * runtime in lib/vespra.ts only has to toggle classes.
 */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** Words that slide up on reveal (template: data-split). */
export const Words = ({ text, start = 0 }: { text: string; start?: number }) => (
  <>
    {text
      .split(/\s+/)
      .filter(Boolean)
      .map((w, i, all) => (
        <span key={i}>
          <span className="split-word">
            <span style={vars({ '--i': start + i })}>{w}</span>
          </span>
          {i < all.length - 1 ? ' ' : null}
        </span>
      ))}
  </>
);

/** Per-letter intro + hover wave (template: data-letters). */
export const Letters = ({
  text,
  className = '',
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) => (
  <span className={`letters ${className}`} data-inview="">
    <span className="sr-only">{text}</span>
    {text.split('').map((ch, i) => (
      <span key={i} className="l" aria-hidden="true" style={vars({ '--i': i + delay })}>
        <span>{ch === ' ' ? ' ' : ch}</span>
      </span>
    ))}
  </span>
);

export type FillPart = string | { it: string };

/** Paragraph whose words light up as it scrolls through (template: data-fill). */
export const Fill = ({ parts, className }: { parts: FillPart[]; className?: string }) => {
  const words = (t: string) =>
    t
      .split(/\s+/)
      .filter(Boolean)
      .map((w, i) => (
        <span key={i}>
          <span className="fill-w">{w}</span>{' '}
        </span>
      ));
  return (
    <p className={className} data-fill="">
      {parts.map((p, i) =>
        typeof p === 'string' ? (
          <span key={i}>{words(p)}</span>
        ) : (
          <span key={i} className="it c-sun">
            {words(p.it)}
          </span>
        ),
      )}
    </p>
  );
};

/** Button inner: screen-reader label, rolling letters, round icon. */
export const BtnContent = ({ label, icon = '→' }: { label: string; icon?: ReactNode }) => (
  <>
    <span className="sr-only">{label}</span>
    <span className="roll-label" aria-hidden="true">
      {label.split('').map((ch, i) => (
        <span key={i} style={vars({ '--c': i })}>
          {ch}
        </span>
      ))}
    </span>
    <i className="btn__icon" aria-hidden="true">
      {icon}
    </i>
  </>
);

/** Nav link text that rolls to an accent copy on hover. */
export const Roll = ({ text }: { text: string }) => (
  <span className="roll">
    <span data-text={text}>{text}</span>
  </span>
);

const useReducedMotion = () => {
  const [reduce, set] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => set(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return reduce;
};

/** Words that take turns sliding in (template: data-rotate). */
export const Rotate = ({ items }: { items: string[] }) => {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [out, setOut] = useState<number | null>(null);
  useEffect(() => {
    if (reduce || items.length < 2) return;
    const id = window.setInterval(() => {
      setI((cur) => {
        setOut(cur);
        return (cur + 1) % items.length;
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, [reduce, items.length]);
  return (
    <span className="rotate">
      {items.map((t, n) => (
        <b
          key={t}
          className={n === i ? 'is-on' : n === out ? 'is-out' : undefined}
          aria-hidden={n !== i}
        >
          {t}
        </b>
      ))}
    </span>
  );
};

/** Live local time (template: data-clock). Decorative, so hidden from AT. */
export const Clock = ({
  tz = 'America/Toronto',
  format = 'hms',
}: {
  tz?: string;
  format?: 'hm' | 'hms' | 'h12';
}) => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const o: Intl.DateTimeFormatOptions = {
    hour: format === 'h12' ? 'numeric' : '2-digit',
    minute: '2-digit',
    hour12: format === 'h12',
    timeZone: tz,
  };
  if (format === 'hms') o.second = '2-digit';
  const s = new Intl.DateTimeFormat('en-GB', o).format(now);
  if (format === 'h12') {
    const [t, ap = ''] = s.split(' ');
    return (
      <span aria-hidden="true">
        {t} <span className="it">{ap.toLowerCase()}</span>
      </span>
    );
  }
  return <span aria-hidden="true">{s}</span>;
};

/**
 * Infinite marquee. The track holds two identical halves (animated to -50%);
 * only the first copy is exposed to assistive tech.
 */
export const Marquee = ({
  children,
  className = '',
  copies = 2,
  reverse = false,
}: {
  children: ReactNode;
  className?: string;
  copies?: number;
  reverse?: boolean;
}) => {
  const half = Array.from({ length: copies }, (_, i) => i);
  return (
    <div className={`${className} ${reverse ? 'marquee--rev' : ''}`} data-marquee="">
      <div className="marquee__track">
        {[...half, ...half].map((n, i) => (
          <div key={i} className="flex flex-none" aria-hidden={i > 0 || undefined}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Section head: giant title with a serif-italic accent word, mono meta. */
export const SHead = ({
  lead,
  accent,
  meta,
  as: H = 'h2',
  className = '',
  joined = false,
}: {
  lead: string;
  accent?: string;
  /** Accent continues the same word ("Experi" + "ence"). */
  joined?: boolean;
  meta?: ReactNode;
  as?: 'h1' | 'h2';
  className?: string;
}) => (
  <div className={`shead ${className}`}>
    <H data-inview="">
      <Words text={lead} />
      {accent ? (
        <>
          {joined ? null : ' '}
          <span className="it c-sun">
            <Words text={accent} start={lead.split(/\s+/).length} />
          </span>
        </>
      ) : null}
    </H>
    {meta ? <div className="shead__meta mono">{meta}</div> : null}
  </div>
);
