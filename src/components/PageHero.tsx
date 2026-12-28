import { ArrowRight } from 'lucide-react';

interface PageHeroProps {
  kicker: string;
  title: string;
  description: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
}

export function PageHero({
  kicker,
  title,
  description,
  ctaLabel,
  onCtaClick,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <div>
          <div className="eyebrow">{kicker}</div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {ctaLabel && onCtaClick && (
          <button type="button" className="btn btn-primary" onClick={onCtaClick}>
            <span>{ctaLabel}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
