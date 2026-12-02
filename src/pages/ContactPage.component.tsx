import { Layout } from '@/components/layout/Layout.component';
import { CALENDLY, PROFILES } from '@/components/vespra/site';
import { BtnContent, Clock, Words } from '@/components/vespra/primitives';
import { en } from '@/i18n';
import { breadcrumbLd, Seo } from '@/utils/seo';
import { ValidationError, useForm } from '@formspree/react';
import { Link } from '@tanstack/react-router';

const formId = import.meta.env.VITE_FORMSPREE_FORM_ID;

const ContactSeo = () => (
  <Seo
    title="Contact"
    description="Reach out to Sal Anvarov — drop a message via the contact form, email, or schedule a chat on Calendly. Available for consulting and full stack engagements."
    path="/contact"
    jsonLd={breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ])}
  />
);

const { contact, profiles, form } = en.contact;
/** "MAIL" → "Mail" */
const sentence = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', n: '01' },
  { name: 'email', label: 'Email', type: 'email', n: '02' },
  { name: 'topic', label: 'Topic', type: 'text', n: '03' },
] as const;

/** Formspree form in the template's underlined-field style. */
const ContactForm = () => {
  const [state, handleSubmit] = useForm(formId as string);
  const errorFor = (field: string) => state.errors?.getFieldErrors?.(field)?.length;
  return (
    <form onSubmit={handleSubmit} className={`form form--bordered ${state.succeeded ? 'is-sent' : ''}`}>
      <div className="form__body">
        <span className="form__label mono">Send a message</span>
        {FIELDS.map((f) => (
          <div key={f.name} className={`field ${errorFor(f.name) ? 'is-error' : ''}`}>
            <input id={f.name} name={f.name} type={f.type} required placeholder=" " autoComplete={f.name === 'topic' ? 'off' : f.name} />
            <label htmlFor={f.name}>{f.label} *</label>
            <span className="field__n mono" aria-hidden="true">
              {f.n}
            </span>
            <ValidationError errors={state.errors} prefix={f.label} field={f.name} className="field__err block" />
          </div>
        ))}
        <div className={`field ${errorFor('message') ? 'is-error' : ''}`}>
          <textarea id="message" name="message" required placeholder=" " />
          <label htmlFor="message">Message *</label>
          <span className="field__n mono" aria-hidden="true">
            04
          </span>
          <ValidationError errors={state.errors} prefix="Message" field="message" className="field__err block" />
        </div>
        <ValidationError errors={state.errors} className="field__err block" />
        <div className="form__send">
          <span className="mono muted">All fields are required</span>
          <button type="submit" className="btn btn--solid" disabled={state.submitting}>
            <BtnContent label={state.submitting ? 'Sending…' : form.button.text} />
          </button>
        </div>
      </div>
      <div className="form__ok" role="status" aria-live="polite">
        <div className="form__ok-orb" aria-hidden="true" />
        <b>{form.onCompletion}</b>
      </div>
    </form>
  );
};

const ContactPage = () => (
  <Layout title="Contact" slimFooter>
    <ContactSeo />
    <section className="phero">
      <nav className="phero__crumb mono" aria-label="Breadcrumb">
        <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span>{contact.heading}</span>
      </nav>
      <h1 className="phero__title" data-inview="">
        <Words text="Let’s" />{' '}
        <span className="it">
          <Words text="chat." start={1} />
        </span>
      </h1>
      <div className="phero__foot">
        <span className="mono muted">({contact.heading}) — {contact.location.location}</span>
        <span className="mono muted">
          Toronto <Clock />
        </span>
      </div>
    </section>

    <section className="section wrap contact-grid">
      <div className="contact-info">
        <div data-reveal="">
          <span className="mono muted">{sentence(contact.mail.heading)}</span>
          {contact.mail.links.map((m) => (
            <a key={m} className="big-link mt-3 block break-all" href={`mailto:${m}`}>
              {m}
            </a>
          ))}
        </div>
        {CALENDLY ? (
          <div data-reveal="">
            <span className="mono muted">{sentence(contact.phone.heading)}</span>
            <a className="big-link mt-3 block" href={CALENDLY} target="_blank" rel="noreferrer noopener">
              {contact.phone.links[0].text} ↗
            </a>
          </div>
        ) : null}
        <div data-reveal="">
          <span className="mono muted">{sentence(contact.location.heading)}</span>
          <p className="big-link mt-3">{contact.location.location}</p>
        </div>
        <div data-reveal="">
          <span className="mono muted">{profiles.heading}</span>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {PROFILES.map((p) => (
              <a key={p.label} className="btn" href={p.href} target="_blank" rel="noreferrer noopener">
                <BtnContent label={p.label} icon="↗" />
              </a>
            ))}
          </div>
        </div>
      </div>
      {formId ? (
        <ContactForm />
      ) : (
        <div className="form form--bordered">
          <p className="mono muted">
            Contact form is not configured. Set <code>VITE_FORMSPREE_FORM_ID</code> to enable it.
          </p>
        </div>
      )}
    </section>
  </Layout>
);

export default ContactPage;
