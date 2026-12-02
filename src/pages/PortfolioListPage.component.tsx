import { Layout } from '@/components/layout/Layout.component';
import { Words } from '@/components/vespra/primitives';
import { caseStudies, studyName } from '@/utils/content';
import { breadcrumbLd, Seo } from '@/utils/seo';
import { Link } from '@tanstack/react-router';
import { useState } from 'react';

const pad = (n: number) => String(n).padStart(2, '0');
const CATEGORIES = Array.from(new Set(caseStudies.map((s) => s.metadata.category)));

const PortfolioListPage = () => {
  const [filter, setFilter] = useState<string | null>(null);
  const shown = caseStudies.filter((s) => !filter || s.metadata.category === filter);
  return (
    <Layout title="Portfolio">
      <Seo
        title="Portfolio"
        description="Selected case studies from Sal Anvarov — full stack engagements across SaaS, logistics, e-commerce, and AI tooling. Includes Cleanlist.ai, Hopin Technologies, Flurrish, Hellotax, and Natura Market."
        path="/portfolio"
        jsonLd={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: caseStudies.map((entry, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: `${(
                import.meta.env.VITE_SITE_URL ?? 'https://www.sal-anvarov.com'
              ).replace(/\/+$/, '')}/portfolio/${entry.slug}`,
              name: entry.metadata.title,
            })),
          },
        ]}
      />
      <section className="phero">
        <nav className="phero__crumb mono" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span>Portfolio</span>
        </nav>
        <h1 className="phero__title" data-inview="">
          <Words text="Selected" />{' '}
          <span className="it">
            <Words text="work" start={1} />
          </span>
        </h1>
        <div className="phero__foot">
          <span className="mono muted">
            ({pad(shown.length)}) — Case studies
          </span>
          <div className="chips lg:col-span-2 lg:justify-self-end" role="group" aria-label="Filter by category">
            {[null, ...CATEGORIES].map((c) => (
              <button
                key={c ?? 'all'}
                type="button"
                className="chip mono"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
              >
                {c ?? 'All'}
                <sup>{pad(c ? caseStudies.filter((s) => s.metadata.category === c).length : caseStudies.length)}</sup>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap">
        <div className="wgrid">
          {shown.map((s, i) => {
            const isCover = String(s.metadata.cover) === 'true';
            return (
              <Link
                key={s.slug}
                to="/portfolio/$entry"
                params={{ entry: s.slug }}
                className="wcard"
                data-reveal=""
              >
                <div className="art pfx">
                  <img
                    src={s.metadata.thumbnail}
                    alt=""
                    loading={i < 2 ? 'eager' : 'lazy'}
                    className={isCover ? '' : '!object-contain bg-ink-2 p-[18%]'}
                  />
                </div>
                <div className="wcard__tags">
                  <span className="tag mono">{s.metadata.category}</span>
                </div>
                <span className="wcard__num" aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <span className="wcard__arrow" aria-hidden="true">
                  ↗
                </span>
                <div className="wcard__cap">
                  <h2 className="text-[clamp(22px,2.1vw,30px)] font-bold tracking-[-0.04em]">
                    {studyName(s.metadata.title)}
                  </h2>
                  <span className="mono line-clamp-2 max-w-[60%]">{s.metadata.description}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </Layout>
  );
};

export default PortfolioListPage;
