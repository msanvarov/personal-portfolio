import { Layout } from '@/components/layout/Layout.component';
import { NoteRows } from '@/components/vespra/blocks';
import { postDate } from '@/components/vespra/site';
import { SHead } from '@/components/vespra/primitives';
import { en } from '@/i18n';
import { getPostBySlug, posts } from '@/utils/content';
import { articleLd, breadcrumbLd, Seo, SITE_URL } from '@/utils/seo';
import { MDXProvider } from '@mdx-js/react';
import { Link, useLocation, useNavigate, useParams } from '@tanstack/react-router';
import { DiscussionEmbed } from 'disqus-react';
import { useEffect, useRef, useState } from 'react';

const disqusShortname = import.meta.env.VITE_DISQUS_SHORTNAME;

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Headings of the rendered article, with ids, for the contents rail. */
const useToc = (key: string) => {
  const ref = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<{ id: string; text: string }[]>([]);
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const hs = Array.from(ref.current?.querySelectorAll<HTMLElement>('h2') ?? []);
    hs.forEach((h) => {
      if (!h.id) h.id = slugify(h.textContent ?? '');
    });
    setItems(hs.map((h) => ({ id: h.id, text: h.textContent ?? '' })));
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (en) => en.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-20% 0px -70% 0px' },
    );
    hs.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [key]);
  return { ref, items, active };
};

/** Thin bar at the top that tracks how far through the article you are. */
const ReadProgress = ({ target }: { target: React.RefObject<HTMLElement> }) => {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const r = target.current?.getBoundingClientRect();
      if (!r || !bar.current) return;
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight * 0.6)));
      bar.current.style.setProperty('--p', String(p));
    };
    window.addEventListener('scroll', on, { passive: true });
    on();
    return () => window.removeEventListener('scroll', on);
  }, [target]);
  return <div ref={bar} className="read-progress" aria-hidden="true" />;
};

const PostPage = () => {
  const { post } = useParams({ from: '/blog/$post' });
  const entry = post ? getPostBySlug(post) : undefined;
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { ref, items, active } = useToc(entry?.slug ?? '');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!entry) navigate({ to: '/blog', replace: true });
  }, [entry, navigate]);

  if (!entry) return null;

  const { metadata, Component, slug } = entry;
  const path = `/blog/${slug}`;
  const image = metadata.thumbnail ? `${SITE_URL}${metadata.thumbnail}` : undefined;
  const url = `${SITE_URL}${pathname}`;
  const more = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <Layout title={metadata.title}>
      <Seo
        title={metadata.title}
        description={metadata.description}
        path={path}
        type="article"
        keywords={[metadata.category, metadata.tag].filter(Boolean).join(', ')}
        image={image}
        jsonLd={[
          articleLd({
            title: metadata.title,
            description: metadata.description,
            path,
            image,
            created: metadata.created,
            modified: metadata.modified,
            category: metadata.category,
            tag: metadata.tag,
          }),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: metadata.title, path },
          ]),
        ]}
      />
      <ReadProgress target={ref} />
      <header className="post-hero">
        <div className="post-hero__meta mono" data-reveal="fade">
          <Link to="/blog" className="ulink">
            ← Blog
          </Link>
          <Link to="/blog" search={{ q: metadata.category }} className="chip">
            {metadata.category}
          </Link>
          <span>{postDate(entry)}</span>
          {metadata.tag ? <span>{metadata.tag}</span> : null}
        </div>
        <h1 data-reveal="">{metadata.title}</h1>
        {metadata.description ? (
          <p className="lead mx-auto max-w-3xl" data-reveal="">
            {metadata.description}
          </p>
        ) : null}
        <div className="author-mini justify-center" data-reveal="fade">
          <i className="overflow-hidden" style={{ background: 'var(--sun)' }}>
            <img src="/assets/3d-headshot.png" alt="" className="size-full object-cover" />
          </i>
          <div className="text-left">
            <b>Sal Anvarov</b>
            <span className="mono muted">{en.landing.bio.caption}</span>
          </div>
        </div>
      </header>
      {metadata.thumbnail ? (
        <div className="post-cover" data-reveal="">
          <img src={metadata.thumbnail} alt={metadata.title} className="size-full object-cover" />
        </div>
      ) : null}

      <div className="post-layout">
        <nav className="toc" aria-label="Contents">
          {items.length ? (
            <>
              <h6 className="mono">Contents</h6>
              {items.map((it) => (
                <a key={it.id} href={`#${it.id}`} className={active === it.id ? 'is-active' : undefined}>
                  {it.text}
                </a>
              ))}
            </>
          ) : null}
        </nav>
        <article className="min-w-0">
          <div ref={ref} className="prose">
            <MDXProvider>
              <Component />
            </MDXProvider>
          </div>
          <div className="post-tags">
            <span className="mono muted mr-2 self-center">Tagged</span>
            {[metadata.category, metadata.tag].filter(Boolean).map((t) => (
              <Link key={t} to="/blog" search={{ q: t }} className="chip mono">
                {t}
              </Link>
            ))}
          </div>
          <div className="author-box">
            <div className="author-box__pic" style={{ background: 'var(--sun)' }}>
              <img src="/assets/3d-headshot.png" alt="" className="size-full object-cover" />
            </div>
            <div>
              <b>Sal Anvarov</b>
              <p>{en.landing.bio.description}</p>
            </div>
          </div>
          {disqusShortname ? (
            <div className="mt-12">
              <DiscussionEmbed
                shortname={disqusShortname}
                config={{ url, identifier: metadata.uid, title: metadata.title }}
              />
            </div>
          ) : null}
        </article>
        <aside className="share" aria-label="Share">
          <button
            type="button"
            className="circle-btn"
            aria-label={copied ? 'Link copied' : 'Copy link to this post'}
            onClick={() => {
              navigator.clipboard?.writeText(url).catch(() => {});
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1400);
            }}
          >
            {copied ? '✓' : 'Link'}
          </button>
          <Link to="/blog" className="circle-btn" aria-label="All posts">
            ↖
          </Link>
        </aside>
      </div>

      <section className="section wrap">
        <SHead
          lead="More"
          accent="posts"
          meta={
            <Link to="/blog" className="c-paper ulink">
              All posts ↗
            </Link>
          }
        />
        <NoteRows items={more} />
      </section>
    </Layout>
  );
};

export default PostPage;
