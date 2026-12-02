/**
 * Content blocks in the Vespra patterns, shared by several pages:
 * experience accordion, case-study index rows (with hover peek), journal
 * note rows and the two-column education/recognition lists.
 */
import type { ContentEntry } from '@/utils/content';
import { studyName } from '@/utils/content';
import { Link } from '@tanstack/react-router';
import { postDate } from './site';
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';

const pad = (n: number) => String(n).padStart(2, '0');

export type Role = {
  date: string;
  title: string;
  company: string;
  description?: string;
};

/** Experience accordion (template: .acc.xp). Rows without a description are static. */
export const RolesAccordion = ({ roles, open: initial = 0 }: { roles: Role[]; open?: number }) => {
  const [open, setOpen] = useState<number | null>(roles[initial]?.description ? initial : null);
  const id = useId();
  return (
    <div className="acc xp" data-reveal="">
      {roles.map((r, i) => {
        const isOpen = open === i;
        const head = (
          <>
            <span className="yr">{r.date.replace(' - ', ' — ').replace('Present', 'Now')}</span>
            <span className="acc__t">{r.title}</span>
            <span className="co">{r.company}</span>
            {r.description ? <span className="acc__pm" aria-hidden="true" /> : <span />}
          </>
        );
        return (
          <div key={`${r.company}-${r.title}`} className={`acc__item ${isOpen ? 'is-open' : ''}`}>
            {r.description ? (
              <button
                type="button"
                className="acc__head"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {head}
              </button>
            ) : (
              <div className="acc__head">{head}</div>
            )}
            {r.description ? (
              <AccBody id={`${id}-${i}`} open={isOpen} html={r.description} />
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

/** Collapsed bodies stay in the DOM for the height animation, so they are
    made inert (no focus, hidden from assistive tech) while closed. */
const AccBody = ({ id, open, html }: { id: string; open: boolean; html: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.inert = !open;
  }, [open]);
  return (
    <div ref={ref} className="acc__body" id={id} role="region">
      <div>
        <div className="acc__inner">
          <p dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
    </div>
  );
};

/** Case studies as index rows; on desktop a thumbnail follows the cursor. */
export const WorkRows = ({ studies }: { studies: ContentEntry[] }) => {
  const [peek, setPeek] = useState<{ src: string; x: number; y: number } | null>(null);
  const fine = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  return (
    <div className="irows" onPointerLeave={() => setPeek(null)}>
      {studies.map((s, i) => (
        <Link
          key={s.slug}
          to="/portfolio/$entry"
          params={{ entry: s.slug }}
          className="irow"
          data-reveal=""
          onPointerMove={
            fine
              ? (e) => setPeek({ src: s.metadata.thumbnail, x: e.clientX, y: e.clientY })
              : undefined
          }
        >
          <span className="mono">{pad(i + 1)}</span>
          <span className="irow__t">{studyName(s.metadata.title)}</span>
          <span className="mono">{s.metadata.category}</span>
          <span className="mono line-clamp-2 pr-6 normal-case tracking-normal">
            {s.metadata.description}
          </span>
          <span className="mono">Case study</span>
          <span className="irow__ar" aria-hidden="true">
            ↗
          </span>
        </Link>
      ))}
      {fine ? (
        <div
          className={`hover-peek is-img ${peek ? 'is-on' : ''}`}
          style={{ left: peek?.x ?? 0, top: peek?.y ?? 0 }}
          aria-hidden="true"
        >
          {peek ? <img src={peek.src} alt="" /> : null}
        </div>
      ) : null}
    </div>
  );
};


/** Journal rows (template: .note). */
export const NoteRows = ({ items }: { items: ContentEntry[] }) => (
  <div>
    {items.map((p) => (
      <Link
        key={p.slug}
        to="/blog/$post"
        params={{ post: p.slug }}
        className="note"
        data-reveal=""
      >
        <span className="mono">{postDate(p)}</span>
        <h3>{p.metadata.title}</h3>
        <span className="chip mono">{p.metadata.category}</span>
        {p.metadata.thumbnail ? (
          <span className="note__th">
            <img src={p.metadata.thumbnail} alt="" loading="lazy" className="size-full object-cover" />
          </span>
        ) : (
          <span />
        )}
      </Link>
    ))}
  </div>
);

export type EduItem = { title: string; sub: string; y: ReactNode };

/** Two titled lists side by side (template: .edu). */
export const EduCols = ({ cols }: { cols: { heading: string; items: EduItem[] }[] }) => (
  <section className="section wrap edu">
    {cols.map((c) => (
      <div key={c.heading} data-reveal="">
        <h3>{c.heading}</h3>
        <ul>
          {c.items.map((it) => (
            <li key={it.title}>
              <b>{it.title}</b>
              <span className="mono">{it.sub}</span>
              <span className="y">{it.y}</span>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </section>
);

export type Capability = { name: string; percent: string; description?: string };

/** Capability rings (template: .rings/.skr). The ring fills to years / 10. */
export const SkillRings = ({ caps, details = false }: { caps: Capability[]; details?: boolean }) => (
  <div className="rings">
    {caps.map((c) => {
      const years = parseInt(c.percent, 10);
      return (
        <div key={c.name} className="skr spot" style={{ '--v': Math.min(years / 10, 1) } as CSSProperties}>
          <svg viewBox="0 0 160 160" aria-hidden="true">
            <circle className="bg" cx="80" cy="80" r="68" />
            <circle className="fg" cx="80" cy="80" r="68" />
          </svg>
          <div className="skr__v">
            <span data-count={years}>{years}</span>+
          </div>
          <b>{c.name}</b>
          <span className="mono muted">{c.percent}</span>
          {details && c.description ? <p className="text-[15px] text-paper-2">{c.description}</p> : null}
        </div>
      );
    })}
  </div>
);
