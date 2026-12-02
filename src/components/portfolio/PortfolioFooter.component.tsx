import { caseStudies, studyName } from '@/utils/content';
import { Link } from '@tanstack/react-router';

/** "Next project" band (template: .next-proj) — wraps around to the first. */
export const PortfolioFooter = ({ slug }: { slug?: string }) => {
  const i = caseStudies.findIndex((s) => s.slug === slug);
  const next = caseStudies[(i + 1) % caseStudies.length];
  if (!next) return null;
  const name = studyName(next.metadata.title);
  return (
    <Link to="/portfolio/$entry" params={{ entry: next.slug }} className="next-proj">
      <span className="mono muted">Next case study — {next.metadata.category}</span>
      <span className="next-proj__t block">
        {name} <span className="it">→</span>
      </span>
    </Link>
  );
};
