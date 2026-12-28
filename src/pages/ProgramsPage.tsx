import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Minus, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { AppIcon } from '../components/Icon';
import {
  COMPARISON_ROWS,
  PROGRAM_FAQS,
  PROGRAM_STEPS,
  SUBSCRIPTION_PROGRAMS,
} from '../data/siteData';
import { navigateTo } from '../utils/router';

interface ProgramsPageProps {
  onEnroll: (subject: string) => void;
}

type AudienceFilter = 'all' | 'kids' | 'annual' | 'usa-internship';

const AUDIENCE_FILTERS: readonly { id: AudienceFilter; label: string }[] = [
  { id: 'all', label: 'All Paths' },
  { id: 'kids', label: 'School / Parents' },
  { id: 'annual', label: 'Career Builders' },
  { id: 'usa-internship', label: 'Global Internship' },
];

function renderCompareValue(val: string | boolean) {
  if (val === true) {
    return (
      <span className="prog-check-pill" aria-label="Included">
        <Check size={15} strokeWidth={2.75} aria-hidden="true" />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="prog-dash-pill" aria-label="Not included">
        <Minus size={14} aria-hidden="true" />
      </span>
    );
  }
  return <span className="prog-value-chip">{val}</span>;
}

export function ProgramsPage({ onEnroll }: ProgramsPageProps) {
  const [audience, setAudience] = useState<AudienceFilter>('all');
  const [openFaqId, setOpenFaqId] = useState<string>(PROGRAM_FAQS[0].id);

  function getCtaClass(theme: 'cobalt' | 'teal' | 'violet'): string {
    if (theme === 'teal') return 'btn prog-cta-gold btn-full';
    if (theme === 'violet') return 'btn prog-cta-violet btn-full';
    return 'btn prog-cta-cobalt btn-full';
  }

  return (
    <>
      {/* Dramatic Aurora Hero with Interactive Path Finder */}
      <section className="prog-hero">
        <div className="container prog-hero-inner">
          <div className="prog-hero-pill">
            <Sparkles size={13} aria-hidden="true" />
            Subscription Programs
          </div>

          <h1>
            Choose your <span className="prog-hero-accent">DigitalEarn path</span>
          </h1>

          <p>
            Three structured memberships crafted to turn curiosity into real projects,
            mentorship, and career-ready confidence.
          </p>

          <div className="prog-proof-row">
            <span className="prog-proof-item">
              <Check size={15} aria-hidden="true" />
              5,000+ learners &amp; interns
            </span>
            <span className="prog-proof-item">
              <Check size={15} aria-hidden="true" />
              Practical project deliverables
            </span>
            <span className="prog-proof-item">
              <Check size={15} aria-hidden="true" />
              Certificates &amp; guidance
            </span>
          </div>

          <div
            className="prog-finder"
            role="group"
            aria-label="Highlight recommended membership by audience"
          >
            {AUDIENCE_FILTERS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="prog-finder-btn"
                aria-pressed={audience === opt.id}
                onClick={() => setAudience(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Overlapping Elevated Pricing Deck */}
      <section className="prog-deck-section" aria-label="Membership Plans">
        <div className="container">
          <div className="prog-deck">
            {SUBSCRIPTION_PROGRAMS.map((program) => {
              const isHighlighted = audience !== 'all' && audience === program.id;
              const isDimmed = audience !== 'all' && audience !== program.id;
              return (
                <article
                  key={program.id}
                  className={[
                    'prog-tier',
                    `prog-tier--${program.theme}`,
                    program.featured ? 'prog-tier--featured' : '',
                    isHighlighted ? 'is-recommended' : '',
                    isDimmed ? 'is-dimmed' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <div className="prog-tier-top">
                    <div className="prog-emblem">
                      <AppIcon name={program.icon} size={24} />
                    </div>
                    <span className="prog-badge">
                      {program.featured && <Star size={11} fill="currentColor" aria-hidden="true" />}
                      {program.badge}
                    </span>
                  </div>

                  <span className="prog-tier-sub">{program.subtitle}</span>
                  <h3>{program.name}</h3>
                  <div className="prog-audience">{program.audience}</div>
                  <p className="prog-tier-desc">{program.description}</p>

                  {isHighlighted && (
                    <div className="prog-match-pill">
                      <Star size={12} fill="currentColor" aria-hidden="true" />
                      Recommended match for your selection
                    </div>
                  )}

                  <div className="prog-price-block">
                    <div className="prog-price-main">
                      <strong>{program.price}</strong>
                      <span>{program.cadence}</span>
                    </div>
                    <div className="prog-price-note">
                      <ShieldCheck size={14} aria-hidden="true" />
                      <span>{program.priceNote}</span>
                    </div>
                  </div>

                  <ul className="prog-features">
                    {program.features.map((feat) => (
                      <li key={feat}>
                        <span className="prog-check-dot">
                          <Check size={13} strokeWidth={2.75} aria-hidden="true" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="prog-cta">
                    <button
                      type="button"
                      className={getCtaClass(program.theme)}
                      onClick={() =>
                        program.ctaRoute ? navigateTo(program.ctaRoute) : onEnroll(program.name)
                      }
                    >
                      <span>{program.ctaLabel}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Step Membership Flow */}
      <section className="prog-steps-section">
        <div className="container">
          <div className="prog-steps-shell">
            {PROGRAM_STEPS.map((item) => (
              <div key={item.step} className="prog-step-item">
                <div className="prog-step-icon">
                  <AppIcon name={item.icon} size={22} />
                </div>
                <div>
                  <small>STEP {item.step}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Elevated Comparison Matrix */}
      <section className="prog-compare-section">
        <div className="container">
          <div className="prog-compare-head">
            <div className="eyebrow">Side-by-Side</div>
            <h2 className="section-title">Compare every membership</h2>
            <p className="section-desc" style={{ marginInline: 'auto', marginBlockStart: '0.5rem' }}>
              Everything included across each tier so you can choose with complete clarity.
            </p>
          </div>

          <div className="prog-table-card">
            <table className="prog-compare-table">
              <thead>
                <tr>
                  <th scope="col" style={{ verticalAlign: 'middle' }}>
                    <span className="prog-th-title" style={{ fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      What&rsquo;s Included
                    </span>
                  </th>
                  <th scope="col">
                    <span className="prog-th-inner">
                      <span className="prog-th-dot" style={{ background: 'var(--de-cobalt-600)' }} aria-hidden="true" />
                      <span className="prog-th-title">Kids Training</span>
                      <span className="prog-th-price">₹499 / mo</span>
                    </span>
                  </th>
                  <th scope="col" className="prog-col-featured">
                    <span className="prog-th-inner">
                      <span className="prog-th-dot" style={{ background: 'var(--de-gold-500)' }} aria-hidden="true" />
                      <span className="prog-th-title">Annual Pack</span>
                      <span className="prog-th-price">₹4,999 / yr</span>
                    </span>
                  </th>
                  <th scope="col">
                    <span className="prog-th-inner">
                      <span className="prog-th-dot" style={{ background: 'var(--de-violet-500)' }} aria-hidden="true" />
                      <span className="prog-th-title">Global Internship</span>
                      <span className="prog-th-price">$100 / mo</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td>{row.feature}</td>
                    <td>{renderCompareValue(row.kids)}</td>
                    <td className="prog-col-featured">{renderCompareValue(row.annual)}</td>
                    <td>{renderCompareValue(row.internship)}</td>
                  </tr>
                ))}
                <tr className="prog-table-cta-row">
                  <td style={{ fontSize: '0.82rem', color: 'var(--de-ink-muted)', fontWeight: 600 }}>
                    Ready to get started?
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-soft"
                      onClick={() => onEnroll('Kids Training')}
                    >
                      Start Kids
                    </button>
                  </td>
                  <td className="prog-col-featured">
                    <button
                      type="button"
                      className="btn prog-cta-gold"
                      onClick={() => onEnroll('Annual Pack')}
                    >
                      Choose Annual
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => navigateTo('/internships')}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive FAQ */}
      <section className="section surface-white">
        <div className="container prog-faq-grid">
          <div>
            <div className="eyebrow">Questions Answered</div>
            <h2 className="section-title">Everything you might wonder before joining.</h2>
            <p className="section-desc" style={{ marginBlockStart: '0.6rem' }}>
              Still deciding between self-paced learning and a mentored internship? Reach out and
              we&rsquo;ll help map your best starting point.
            </p>
            <button
              type="button"
              className="btn btn-outline"
              style={{ marginBlockStart: '1.35rem' }}
              onClick={() => navigateTo('/contact')}
            >
              <span>Ask an Advisor</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="prog-faq-list">
            {PROGRAM_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className={`prog-faq-item${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="prog-faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  >
                    <span>{faq.question}</span>
                    <span className="prog-faq-chevron">
                      <ChevronDown size={17} aria-hidden="true" />
                    </span>
                  </button>
                  {isOpen && (
                    <div id={`${faq.id}-panel`} className="prog-faq-panel">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing Advisor Banner */}
      <section className="section-tight surface-white">
        <div className="container">
          <div className="prog-advisor-card">
            <div>
              <div className="eyebrow eyebrow--light">Still Deciding?</div>
              <h2>Not sure which path fits you best?</h2>
              <p>
                Try our free self-paced courses on the LMS first, or chat with DigitalEarn for a
                personalized recommendation.
              </p>
            </div>
            <div className="prog-advisor-actions">
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => navigateTo('/lms')}
              >
                Try Free LMS
              </button>
              <button
                type="button"
                className="btn prog-cta-gold"
                onClick={() => navigateTo('/contact')}
              >
                <span>Talk to Us</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
