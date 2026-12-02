import { Layout } from '@/components/layout/Layout.component';
import { NoteRows } from '@/components/vespra/blocks';
import { Words } from '@/components/vespra/primitives';
import { posts as entries } from '@/utils/content';
import { breadcrumbLd, Seo, SITE_URL } from '@/utils/seo';
import { Link, useNavigate, useSearch } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';

const posts = entries.map((e) => ({ ...e, filePath: `${e.slug}.mdx` }));
const CATEGORIES = Array.from(new Set(posts.map((p) => p.metadata.category)));
const TAGS = Array.from(new Set(posts.map((p) => p.metadata.tag).filter(Boolean)));
const pad = (n: number) => String(n).padStart(2, '0');

/** Search field that submits to /blog?q=… and follows the URL. */
const Search = ({ q }: { q?: string }) => {
  const navigate = useNavigate();
  const isCategory = CATEGORIES.some((c) => c.toLowerCase() === q?.toLowerCase());
  const [query, setQuery] = useState(isCategory ? '' : (q ?? ''));
  useEffect(() => setQuery(isCategory ? '' : (q ?? '')), [q, isCategory]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const t = query.trim();
    navigate({ to: '/blog', search: t ? { q: t } : {} });
  };
  return (
    <form role="search" onSubmit={submit} className="input-pill input-pill--dark w-full lg:col-span-2">
      <input
        type="search"
        enterKeyHint="search"
        placeholder="Find a post by name or category"
        aria-label="Find a post by name or category"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
};

const PostsListPage = () => {
  const { q } = useSearch({ from: '/blog/' });
  const needle = q?.toLowerCase();
  const visible = needle
    ? entries.filter(({ metadata: m }) =>
        [m.title, m.category, m.description, m.tag].some((v) => v?.toLowerCase().includes(needle)),
      )
    : entries;
  const active = CATEGORIES.find((c) => c.toLowerCase() === needle) ?? (q ? null : 'All');

  return (
    <Layout title="Blog">
      <Seo
        title="Blog"
        description="Long-form posts by Sal Anvarov: software architecture, developer experience, PyTorch internals, frontend safety, and the trade-offs behind every line of code."
        path="/blog"
        jsonLd={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            url: `${SITE_URL}/blog`,
            name: 'Sal Anvarov — Blog',
            author: { '@type': 'Person', name: 'Sal Anvarov', url: SITE_URL },
            blogPost: posts.map((p) => ({
              '@type': 'BlogPosting',
              headline: p.metadata.title,
              url: `${SITE_URL}/blog/${p.filePath.replace(/\.mdx?$/, '')}`,
              datePublished: p.metadata.created,
              dateModified: p.metadata.modified ?? p.metadata.created,
            })),
          },
        ]}
      />
      <section className="phero">
        <nav className="phero__crumb mono" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span>Blog</span>
        </nav>
        <h1 className="phero__title" data-inview="">
          <Words text="Latest" />{' '}
          <span className="it">
            <Words text="writing" start={1} />
          </span>
        </h1>
        <div className="phero__foot">
          <span className="mono muted">({pad(visible.length)}) — Posts</span>
          <Search q={q} />
        </div>
        <nav className="chips mt-8" aria-label="Blog categories">
          {['All', ...CATEGORIES].map((c) => (
            <Link
              key={c}
              to="/blog"
              search={c === 'All' ? {} : { q: c }}
              className={`chip mono ${active === c ? 'is-active' : ''}`}
              aria-current={active === c ? 'page' : undefined}
            >
              {c}
              <sup>{pad(c === 'All' ? entries.length : entries.filter((p) => p.metadata.category === c).length)}</sup>
            </Link>
          ))}
        </nav>
      </section>
      <section className="wrap mt-16">
        {visible.length ? (
          <NoteRows items={visible} />
        ) : (
          <p className="lead py-16">
            No posts match “{q}”.{' '}
            <Link to="/blog" className="ulink c-paper">
              Show all posts
            </Link>
          </p>
        )}
        <div className="mt-16 flex flex-col gap-4">
          <span className="mono muted">Tags</span>
          <div className="chips">
            {TAGS.map((t) => (
              <Link key={t} to="/blog" search={{ q: t }} className="chip mono">
                {t}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PostsListPage;
