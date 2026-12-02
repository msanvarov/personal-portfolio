import { Layout } from '@/components/layout/Layout.component';
import { EduCols, NoteRows, RolesAccordion, SkillRings, WorkRows } from '@/components/vespra/blocks';
import { CALENDLY, MAIL } from '@/components/vespra/site';
import {
  BtnContent,
  Clock,
  Fill,
  Letters,
  Marquee,
  Rotate,
  SHead,
  Words,
} from '@/components/vespra/primitives';
import { en } from '@/i18n';
import { caseStudies, posts } from '@/utils/content';
import { personLd, Seo, websiteLd } from '@/utils/seo';
import { STUDIO } from '@/utils/studio';
import { Link } from '@tanstack/react-router';

const { bio, facts } = en.landing;
const pad = (n: number) => String(n).padStart(2, '0');
const ITALIC = 'UX rich and performant';
const [introA, introB] = bio.description.split(ITALIC);
const cred = en.credentials;
const os = en.opensource;
const present = cred.experience.experience.filter((e) => /present/i.test(e.date));
const strip = (html: string) => html.replace(/<[^>]+>/g, '');
const num = (s: string) => parseInt(s, 10);

const STACK = [...cred.capabilities.capabilities.map((c) => c.name), 'FastAPI'];

/** Circular text badge that spins beside the portrait. */
const Badge = () => (
  <svg className="h5portrait__badge spin-slow" viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
    </defs>
    <circle cx="60" cy="60" r="60" fill="var(--sun)" />
    <text fill="var(--ink)" fontFamily="var(--f-mono)" fontSize="10.5" letterSpacing="2.6">
      <textPath href="#badge-circle">SAL ANVAROV · TORONTO · DBS LABS ·</textPath>
    </text>
    <circle cx="60" cy="60" r="16" fill="var(--ink)" />
  </svg>
);

const Hero = () => (
  <section className="h5hero" aria-label="Introduction">
    <div className="h5hero__top">
      <span className="avail mono" data-reveal="fade">
        <span className="dot" aria-hidden="true" />
        {bio.location.replace('📍 ', '').replace(/\.$/, '')} — studio: {STUDIO.name}
      </span>
      <span className="mono muted" data-reveal="fade">
        (Home ⁄ 01) — Portfolio &amp; writing
      </span>
    </div>
    <h1 className="h5hero__name">
      <Letters text="Sal" />
      <Letters text="Anvarov." className="it" delay={3} />
    </h1>
    <div className="h5hero__grid">
      <div className="h5hero__intro" data-reveal="">
        <p className="lead">
          {introB === undefined ? (
            bio.description
          ) : (
            <>
              {introA}
              <span className="it">{ITALIC}</span>
              {introB}
            </>
          )}
        </p>
        <p className="h5role">
          <Rotate items={[bio.caption, ...present.map((r) => r.title)]} />
        </p>
        <div className="h5hero__btns">
          <a className="btn btn--solid" href={`mailto:${MAIL}`}>
            <BtnContent label="Email me" icon="↗" />
          </a>
          <Link className="btn" to="/bio">
            <BtnContent label="Read bio" />
          </Link>
        </div>
      </div>
      <div className="h5wrap" data-reveal="">
        <div className="h5portrait" style={{ background: 'linear-gradient(180deg, var(--sun-p), var(--sun))' }}>
          <img className="ph object-contain object-bottom" src="/assets/3d-headshot-lg.png" alt="Sal Anvarov" />
        </div>
        <Badge />
        <span className="h5chip h5chip--1 float">✺ {facts.quickFacts[0].count} years</span>
        <span className="h5chip h5chip--2 float">{facts.quickFacts[2].count} production apps</span>
      </div>
      <div className="h5facts" data-reveal="">
        <div>
          <span className="mono muted">Based in</span>
          <b>
            Toronto{' '}
            <span className="it">
              <Clock format="h12" />
            </span>
          </b>
        </div>
        {present.slice(0, 2).map((r) => (
          <div key={r.company}>
            <span className="mono muted">Currently</span>
            <b>
              {r.title}, <span className="it">{r.company}</span>
            </b>
          </div>
        ))}
        <div>
          <span className="mono muted">Experience</span>
          <b>
            <span data-count={num(facts.quickFacts[0].count)}>{num(facts.quickFacts[0].count)}</span>+{' '}
            <span className="it">years</span>
          </b>
        </div>
        <div>
          <span className="mono muted">Consultations</span>
          <b>
            <span data-count={num(facts.quickFacts[1].count)}>{num(facts.quickFacts[1].count)}</span>+{' '}
            <span className="it">conducted</span>
          </b>
        </div>
      </div>
    </div>
  </section>
);

const Tape = () => (
  <div className="tapes" aria-hidden="true">
    <Marquee className="tape" copies={2}>
      <span className="tape__item">
        {STACK.map((s, i) => (
          <span key={s}>
            {i % 2 === 1 ? <span className="it">{s}</span> : s} <span className="tape__star">✺</span>{' '}
          </span>
        ))}
        <span className="it">LLM papers</span> <span className="tape__star">✺</span>{' '}
        AI-native software <span className="tape__star">✺</span>{' '}
      </span>
    </Marquee>
  </div>
);

const About = () => (
  <section id="about" className="section wrap manifesto">
    <div className="manifesto__label mono muted">
      (01) — About
      <b>The short version.</b>
    </div>
    <div>
      <Fill
        className="about-fill"
        parts={[
          strip(cred.bio.description[0]),
          { it: 'Fast forward to today,' },
          strip(cred.bio.description[1]).replace(/^Fast forward to today,\s*/, ''),
        ]}
      />
      <div className="sign">
        <span className="sign__name">Sal Anvarov</span>
        <Link to="/bio" className="mono muted ulink">
          Designer &amp; full stack developer — read bio ↗
        </Link>
      </div>
    </div>
  </section>
);

const Experience = () => (
  <section id="experience" className="section wrap">
    <div className="shead">
      <h2 data-inview="">
        <Words text="Experi" />
        <span className="it c-sun">
          <Words text="ence" start={1} />
        </span>
      </h2>
      <div className="shead__meta mono">
        <span>(02) — 2015 → Now</span>
        <Link to="/credentials" className="c-paper ulink">
          Full résumé ↗
        </Link>
      </div>
    </div>
    <RolesAccordion roles={cred.experience.experience.slice(0, 6)} />
  </section>
);

const Skills = () => (
  <section id="skills" className="section wrap">
    <div className="svc-head">
      <h2 data-inview="">
        <Words text="Skills" />{' '}
        <span className="it">
          <Words text="&" start={1} />
        </span>
        <br />
        <Words text="tools." start={2} />
      </h2>
      <p className="lead">{cred.capabilities.heading}: the languages and tools behind the work, in years of use.</p>
    </div>
    <SkillRings caps={cred.capabilities.capabilities.slice(0, 4)} />
    <div className="tools">
      {[...cred.capabilities.capabilities.slice(4).map((c) => c.name), ...cred.expertise.expertise.map((e) => e.name)].map(
        (t) => (
          <span key={t}>{t}</span>
        ),
      )}
    </div>
  </section>
);

const BuiltInPublic = () => {
  const [ref, tool] = [os.featured, os.tools[0]];
  return (
    <section id="open-source" className="section wrap">
      <SHead
        lead="Built in"
        accent="public"
        meta={
          <>
            <span>(03) — {os.caption}</span>
            <a className="c-paper ulink" href={os.github} target="_blank" rel="noreferrer noopener">
              GitHub ↗
            </a>
          </>
        }
      />
      <p className="lead mb-12 max-w-2xl" data-reveal="">
        {os.description}
      </p>
      <div className="stack" data-stack="">
        <article className="stack__card">
          <div className="art pfx">
            <img className="ph" src={os.repos[0].media} alt="" loading="lazy" />
          </div>
          <div className="stack__body">
            <span className="mono muted">01 — Machine learning · PyTorch</span>
            <div>
              <h3>
                LLM papers, <span className="it">recreated</span>
              </h3>
              <ul className="mt-6 flex flex-col">
                {os.repos.map((r) => (
                  <li key={r.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line py-2.5">
                    <a href={r.repo} target="_blank" rel="noreferrer noopener" className="font-mono text-sm hover:text-sun">
                      {r.name} ↗
                    </a>
                    <span className="mono muted">
                      {r.org} · arXiv {r.arxiv} ·{' '}
                      <a href={r.demo} target="_blank" rel="noreferrer noopener" className="ulink c-paper">
                        Demo
                      </a>{' '}
                      ·{' '}
                      <Link to="/blog/$post" params={{ post: r.post }} className="ulink c-paper">
                        Post
                      </Link>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="stack__meta">
              <div>
                <span className="mono muted">Papers</span>
                <b>{String(os.repos.length).padStart(2, '0')}</b>
              </div>
              <div>
                <span className="mono muted">From</span>
                <b>{[...new Set(os.repos.map((r) => r.org))].join(' · ')}</b>
              </div>
            </div>
          </div>
        </article>
        {[ref, tool].map((p, i) => (
          <article key={p.name} className={`stack__card ${i === 0 ? 'stack__card--paper' : 'stack__card--sun'}`}>
            <div className="art pfx">
              <img className="ph" src={p.media} alt="" loading="lazy" />
            </div>
            <div className="stack__body">
              <span className="mono">
                {pad(i + 2)} — {p.tags.join(' · ')}
              </span>
              <div>
                <h3>
                  {p.name.split(' ').slice(0, -1).join(' ')} <span className="it">{p.name.split(' ').slice(-1)}</span>
                </h3>
                <p className="mt-4">{p.description}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a className="btn btn--ink" href={p.live} target="_blank" rel="noreferrer noopener">
                  <BtnContent label="Open live" icon="↗" />
                </a>
                <a className="btn btn--ink" href={p.repo} target="_blank" rel="noreferrer noopener">
                  <BtnContent label="Source" icon="↗" />
                </a>
                {'post' in p && typeof p.post === 'string' ? (
                  <Link className="btn btn--ink" to="/blog/$post" params={{ post: p.post }}>
                    <BtnContent label="Read post" />
                  </Link>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

const Work = () => (
  <section id="work" className="section wrap">
    <SHead
      lead="Selected"
      accent="work"
      meta={
        <>
          <span>(04) — {pad(caseStudies.length)} case studies</span>
          <Link to="/portfolio" className="c-paper ulink">
            All work ↗
          </Link>
        </>
      }
    />
    <WorkRows studies={caseStudies} />
  </section>
);

const Writing = () => (
  <section id="writing" className="section wrap">
    <SHead
      lead="Latest"
      accent="writing"
      meta={
        <>
          <span>(05) — {pad(posts.length)} posts</span>
          <Link to="/blog" className="c-paper ulink">
            All posts ↗
          </Link>
        </>
      }
    />
    <NoteRows items={posts.slice(0, 4)} />
  </section>
);

const Together = () => {
  const rows = [
    { n: '01', lead: 'Product', it: 'engineering', p: 'Consulting and product engineering now run through my studio.', href: STUDIO.url, price: 'dbs-labs.ai' },
    ...(CALENDLY ? [{ n: '02', lead: 'Book a', it: 'chat', p: 'Pick a time on Calendly.', href: CALENDLY, price: 'Calendly' }] : []),
    { n: CALENDLY ? '03' : '02', lead: 'Write', it: 'to me', p: MAIL, href: `mailto:${MAIL}`, price: 'Email' },
  ];
  return (
    <section id="services" className="section wrap">
      <div className="flex-between">
        <h2 className="serif-head" data-inview="">
          <Words text="Ways to" /> <b><Words text="work" start={2} /></b> <Words text="together" start={3} />
        </h2>
        <span className="mono muted">(06) — Studio: {STUDIO.name}</span>
      </div>
      <div className="rates mt-12">
        {rows.map((r) => (
          <a key={r.n} className="rate" href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer noopener" data-reveal="">
            <span className="mono muted">{r.n}</span>
            <b>
              {r.lead} <span className="it">{r.it}</span>
            </b>
            <p>{r.p}</p>
            <span className="price">{r.price}</span>
          </a>
        ))}
      </div>
    </section>
  );
};

const LandingPage = () => {
  return (
    <Layout>
      <Seo
        title="Sal Anvarov — Full Stack Developer & Co-founder of Cleanlist.ai"
        description="Sal Anvarov is a full stack developer and Co-founder of Cleanlist.ai based in Toronto. Portfolio of React, TypeScript, Node.js, and AI-engineering work, plus a writing archive on software architecture, devex, and frontend safety."
        path="/"
        keywords="Sal Anvarov, full stack developer, Toronto, React, TypeScript, Next.js, Cleanlist.ai, AI engineer, portfolio"
        jsonLd={[personLd(), websiteLd()]}
      />
      <Hero />
      <Tape />
      <About />
      <Experience />
      <Skills />
      <BuiltInPublic />
      <Work />
      <Writing />
      <Together />
      <EduCols
        cols={[
          {
            heading: 'Education',
            items: en.bio.education.education.map((e) => ({ title: e.degree, sub: e.university, y: e.date })),
          },
          {
            heading: 'In numbers',
            items: facts.quickFacts.map((f) => ({
              title: f.label.replace(/<br \/>/g, ' ').toLowerCase().replace(/^./, (c) => c.toUpperCase()),
              sub: 'Since 2015',
              y: f.count,
            })),
          },
        ]}
      />
    </Layout>
  );
};

export default LandingPage;
