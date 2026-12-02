import { Layout } from '@/components/layout/Layout.component';
import { EduCols, RolesAccordion } from '@/components/vespra/blocks';
import { MAIL, PROFILES } from '@/components/vespra/site';
import { Clock, Fill, SHead, Words } from '@/components/vespra/primitives';
import { en } from '@/i18n';
import { breadcrumbLd, personLd, Seo } from '@/utils/seo';
import { Link } from '@tanstack/react-router';

const { bio, experience, education, credentials } = en.bio;
const present = experience.experience.filter((e) => /present/i.test(e.date));

const BioPage = () => {
  return (
    <Layout title="Bio">
      <Seo
        title="Bio"
        description="The story behind Sal Anvarov — full stack developer and Co-founder of Cleanlist.ai. Education, work history, and the path from CS undergrad to building AI-powered B2B tooling."
        path="/bio"
        type="profile"
        jsonLd={[
          personLd(),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Bio', path: '/bio' },
          ]),
        ]}
      />
      <section className="phero">
        <nav className="phero__crumb mono" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span>{bio.details.heading}</span>
        </nav>
        <h1 className="phero__title" data-inview="">
          <Words text={bio.details.name.split(' ')[0]} />{' '}
          <span className="it">
            <Words text={`${bio.details.name.split(' ').slice(1).join(' ')}.`} start={1} />
          </span>
        </h1>
        <div className="phero__foot">
          <span className="mono muted">({bio.details.heading}) — Toronto, Canada</span>
          <p className="lead">{en.landing.bio.caption}</p>
        </div>
      </section>

      <section className="section wrap manifesto">
        <div className="manifesto__label mono muted">
          (01) — {bio.details.heading}
          <b>The short version.</b>
        </div>
        <Fill className="about-fill" parts={[bio.details.description]} />
      </section>

      <section className="section wrap grid grid-cols-1 items-end gap-[clamp(30px,5vw,80px)] lg:grid-cols-[0.8fr_1.2fr]">
        <div className="h5wrap w-full max-w-[460px]" data-reveal="">
          <div className="h5portrait" style={{ background: 'linear-gradient(180deg, var(--sun-p), var(--sun))' }}>
            <img className="ph object-contain object-bottom" src={bio.media} alt={bio.details.name} />
          </div>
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
          {present.map((r) => (
            <div key={r.company}>
              <span className="mono muted">Currently</span>
              <b>
                {r.title}, <span className="it">{r.company}</span>
              </b>
            </div>
          ))}
          <div>
            <span className="mono muted">Say hello</span>
            <b>
              <a className="ulink" href={`mailto:${MAIL}`}>
                {MAIL}
              </a>
            </b>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <SHead
          lead={experience.heading}
          meta={
            <>
              <span>(02) — Recent roles</span>
              <Link to="/credentials" className="c-paper ulink">
                Full résumé ↗
              </Link>
            </>
          }
        />
        <RolesAccordion roles={experience.experience} />
      </section>

      <EduCols
        cols={[
          {
            heading: education.heading,
            items: education.education.map((e) => ({ title: e.degree, sub: e.university, y: e.date })),
          },
          {
            heading: 'Profiles',
            items: PROFILES.map((p) => ({
              title: p.label,
              sub: p.href.replace(/^https?:\/\//, ''),
              y: (
                <a href={p.href} target="_blank" rel="noreferrer noopener" aria-label={`${p.label} profile`}>
                  ↗
                </a>
              ),
            })),
          },
        ]}
      />

      <Link to="/credentials" className="next-proj">
        <span className="mono muted">
          {credentials.heading} — {credentials.caption}
        </span>
        <span className="next-proj__t block">
          Credentials <span className="it">→</span>
        </span>
      </Link>
    </Layout>
  );
};

export default BioPage;
