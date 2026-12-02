import { Words } from '@/components/vespra/primitives';
import { caseStudies, studyName } from '@/utils/content';
import { Link } from '@tanstack/react-router';

type PortfolioHeaderProps = {
  media: string;
  /** Frontmatter of the case study (passed in by PortfolioEntryPage). */
  metadata?: Record<string, string>;
};

/**
 * Case-study hero (template: project single): breadcrumb, giant title with
 * the last word in serif italic, a meta row, then the cover image.
 */
export const PortfolioHeader = ({ media, metadata }: PortfolioHeaderProps) => {
  const name = studyName(metadata?.title);
  const words = name.split(' ');
  const last = words.length > 1 ? words.pop() : undefined;
  const index = caseStudies.findIndex((s) => s.metadata.title === metadata?.title);
  const isCover = String(metadata?.cover) === 'true';
  return (
    <header>
      {metadata ? (
        <div className="phero">
          <nav className="phero__crumb mono" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span>
            <Link to="/portfolio">Portfolio</Link> <span aria-hidden="true">/</span>
            <span>{name}</span>
          </nav>
          <h1 className="proj-hero__title" data-inview="">
            <Words text={words.join(' ')} />
            {last ? (
              <>
                {' '}
                <span className="it">
                  <Words text={last} start={words.length} />
                </span>
              </>
            ) : null}
          </h1>
          <div className="proj-meta" data-reveal="">
            <div>
              <span className="mono">Project</span>
              <b>{name}</b>
            </div>
            <div>
              <span className="mono">Category</span>
              <b>{metadata.category}</b>
            </div>
            <div className="lg:col-span-3">
              <span className="mono">Summary</span>
              <b className="font-normal text-paper-2">{metadata.description}</b>
            </div>
            <div>
              <span className="mono">Case study</span>
              <b>
                {String(index + 1).padStart(2, '0')} / {String(caseStudies.length).padStart(2, '0')}
              </b>
            </div>
          </div>
        </div>
      ) : null}
      <div className="proj-cover" data-reveal="">
        <img
          src={media}
          alt={`${name} cover`}
          className={isCover ? 'size-full object-cover' : 'size-full bg-ink-2 object-contain p-[8%]'}
        />
      </div>
    </header>
  );
};
