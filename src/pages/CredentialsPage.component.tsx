import { Layout } from '@/components/layout/Layout.component';
import { EduCols, RolesAccordion, SkillRings } from '@/components/vespra/blocks';
import { PROFILES } from '@/components/vespra/site';
import { BtnContent, Fill, SHead, Words } from '@/components/vespra/primitives';
import { en } from '@/i18n';
import { breadcrumbLd, personLd, Seo } from '@/utils/seo';
import { Link } from '@tanstack/react-router';

const { navbar, bio, experience, education, capabilities, expertise } = en.credentials;
const strip = (html: string) => html.replace(/<[^>]+>/g, '');
const pad = (n: number) => String(n).padStart(2, '0');

const CredentialsPage = () => {
  return (
    <Layout title="Credentials">
      <Seo
        title="Credentials"
        description="Resume and capabilities of Sal Anvarov: experience at Oproma, Cleanlist.ai, Permion.ai, and prior roles; expertise across React, TypeScript, Node.js, NestJS, AWS, GCP, and AI engineering."
        path="/credentials"
        type="profile"
        jsonLd={[
          personLd(),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Credentials', path: '/credentials' },
          ]),
        ]}
      />
      <section className="phero">
        <nav className="phero__crumb mono" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span>Credentials</span>
        </nav>
        <h1 className="phero__title" data-inview="">
          <Words text="Creden" />
          <span className="it">
            <Words text="tials." start={1} />
          </span>
        </h1>
        <div className="phero__foot">
          <div className="flex flex-col gap-2">
            <span className="mono muted">{navbar.heading}</span>
            <a className="ulink self-start text-lg font-semibold" href={`mailto:${navbar.email}`}>
              {navbar.email}
            </a>
          </div>
          <div className="mono flex gap-5">
            {PROFILES.map((p) => (
              <a key={p.label} className="ulink" href={p.href} target="_blank" rel="noreferrer noopener">
                {p.label} ↗
              </a>
            ))}
          </div>
          <Link to={navbar.button.link} className="btn justify-self-start lg:justify-self-end">
            <BtnContent label={navbar.button.text} />
          </Link>
        </div>
      </section>

      <section className="section wrap manifesto">
        <div className="manifesto__label mono muted">
          (01) — About
          <b>{bio.heading}</b>
        </div>
        <div>
          <Fill className="about-fill" parts={[strip(bio.description[0])]} />
          <div className="body-copy mt-10 max-w-3xl text-lg [&_a]:text-paper [&_a]:underline [&_a]:decoration-sun [&_a]:underline-offset-4">
            {bio.description.slice(1).map((p, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <SHead lead="Experi" accent="ence" joined meta={<span>(02) — {experience.experience.length} roles</span>} />
        <RolesAccordion roles={experience.experience} />
      </section>

      <section className="section wrap">
        <SHead lead={capabilities.heading} meta={<span>(03) — Years of use</span>} />
        <SkillRings caps={capabilities.capabilities} details />
      </section>

      <section className="section wrap">
        <SHead lead="Expertise" accent="& tech" meta={<span>(04) — {expertise.heading}</span>} />
        <div className="rates">
          {expertise.expertise.map((e, i) => (
            <div key={e.name} className="rate" data-reveal="">
              <span className="mono muted">{pad(i + 1)}</span>
              <b>{e.name}</b>
              <p className="lg:col-span-2">{e.description}</p>
            </div>
          ))}
        </div>
      </section>

      <EduCols
        cols={[
          {
            heading: education.heading,
            items: education.education.map((e) => ({ title: e.degree, sub: e.university, y: e.date })),
          },
          {
            heading: 'Toolbox',
            items: capabilities.capabilities.map((c) => ({ title: c.name, sub: c.description, y: c.percent })),
          },
        ]}
      />
    </Layout>
  );
};

export default CredentialsPage;
