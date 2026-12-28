import {
  ArrowRight,
  Award,
  Check,
  Compass,
  Minus,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { AppIcon } from '../components/Icon';
import { CAREER_SERVICES } from '../data/siteData';
import { navigateTo } from '../utils/router';

const SERVICE_META: readonly {
  theme: 'mint' | 'cobalt' | 'gold' | 'violet';
  outcome: string;
}[] = [
  { theme: 'mint', outcome: 'ATS-aligned role positioning' },
  { theme: 'cobalt', outcome: 'Stronger recruiter visibility' },
  { theme: 'gold', outcome: 'Focused application tracking' },
  { theme: 'violet', outcome: 'Clear target role roadmap' },
  { theme: 'mint', outcome: 'Confident project storytelling' },
  { theme: 'cobalt', outcome: 'Evidence-backed credibility' },
];

const BEFORE_POINTS = [
  'Listing completed course titles without concrete proof of work',
  'Generic resumes that miss role-specific keywords and structure',
  'Unfocused LinkedIn profile with limited project visibility',
  'Applying broadly without a clear target domain or narrative',
] as const;

const AFTER_POINTS = [
  'Portfolio-backed resume highlighting real labs, assignments, and outcomes',
  'Optimized LinkedIn profile connecting projects, skills, and goals',
  'Structured application workflow tailored to matching opportunities',
  'Interview-ready talking points grounded in hands-on experience',
] as const;

export function CareerPage() {
  return (
    <>
      {/* Split Dark Mint/Gold Aurora Hero */}
      <section className="studio-hero studio-hero--mint">
        <div className="container studio-hero-inner studio-hero-split">
          <div>
            <div className="studio-pill">
              <TrendingUp size={13} aria-hidden="true" />
              Career Development
            </div>

            <h1>
              From skills to{' '}
              <span className="studio-hero-accent--mint">career opportunities</span>
            </h1>

            <p className="studio-hero-lead">
              Learning is only the beginning. DigitalEarn helps participants present their
              skills professionally and approach the job market strategically.
            </p>

            <div className="studio-hero-proof">
              <span className="studio-hero-proof-item">
                <Check size={15} aria-hidden="true" />
                ATS-friendly positioning
              </span>
              <span className="studio-hero-proof-item">
                <Check size={15} aria-hidden="true" />
                LinkedIn &amp; portfolio polish
              </span>
              <span className="studio-hero-proof-item">
                <Check size={15} aria-hidden="true" />
                Interview storytelling
              </span>
            </div>

            <div className="studio-hero-actions">
              <button
                type="button"
                className="btn studio-btn-gold"
                onClick={() => navigateTo('/contact')}
              >
                <span>Get Career Support</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => navigateTo('/internships')}
              >
                Explore Internships
              </button>
            </div>
          </div>

          <div className="studio-media-frame">
            <div className="studio-media-box">
              <img
                src="/images/tile-career.jpg"
                alt="Young technology professional reviewing their portfolio and preparing for interviews"
              />
              <div className="studio-media-scrim" aria-hidden="true" />
            </div>
            <div className="studio-float-card">
              <div>
                <strong>Evidence-Backed Readiness</strong>
                <span>Resume, LinkedIn, projects &amp; strategic guidance</span>
              </div>
              <div className="studio-float-icon">
                <Award size={20} aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Career Growth Formula Ribbon */}
      <section className="studio-overlap" aria-label="Career Growth Formula">
        <div className="container">
          <div className="formula-shell">
            <div className="formula-label">The DigitalEarn Career Growth Formula</div>
            <div className="formula-track">
              <span className="formula-node">Skills</span>
              <span className="formula-op" aria-hidden="true">+</span>
              <span className="formula-node">Projects</span>
              <span className="formula-op" aria-hidden="true">+</span>
              <span className="formula-node">Resume</span>
              <span className="formula-op" aria-hidden="true">+</span>
              <span className="formula-node">LinkedIn</span>
              <span className="formula-op" aria-hidden="true">+</span>
              <span className="formula-node">Strategic Guidance</span>
              <span className="formula-op" aria-hidden="true">=</span>
              <span className="formula-node formula-node--result">
                <Sparkles size={14} aria-hidden="true" />
                Career Momentum
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Career Support Services */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Career Support Pillars</div>
              <h2 className="section-title">Present what you can do with clarity.</h2>
            </div>
            <p className="section-desc">
              Six practical areas designed to translate coursework and project execution into a
              credible professional presence.
            </p>
          </div>

          <div className="career-grid">
            {CAREER_SERVICES.map((service, index) => {
              const meta = SERVICE_META[index % SERVICE_META.length];
              return (
                <article key={service.title} className="career-card">
                  <div className="career-card-head">
                    <div className={`career-icon career-icon--${meta.theme}`}>
                      <AppIcon name={service.icon} size={24} />
                    </div>
                    <span className="career-index">0{index + 1}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="career-outcome">
                    <Check size={15} strokeWidth={2.75} aria-hidden="true" />
                    <span>{meta.outcome}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Before / After Positioning Contrast */}
      <section className="section surface-soft" style={{ borderBlock: '1px solid var(--de-border)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Positioning Shift</div>
              <h2 className="section-title">Why practical evidence changes conversations.</h2>
            </div>
            <p className="section-desc">
              Instead of relying on certificates alone, structured positioning helps recruiters
              quickly see how you solve problems.
            </p>
          </div>

          <div className="readiness-grid">
            <article className="readiness-card readiness-card--before">
              <div className="eyebrow">Before Positioning</div>
              <h3>Course-only profile</h3>
              <ul className="readiness-list">
                {BEFORE_POINTS.map((item) => (
                  <li key={item}>
                    <span className="readiness-dot readiness-dot--muted">
                      <Minus size={13} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="readiness-card readiness-card--after">
              <div className="eyebrow eyebrow--light">With DigitalEarn Guidance</div>
              <h3>Evidence-backed candidate</h3>
              <ul className="readiness-list">
                {AFTER_POINTS.map((item) => (
                  <li key={item}>
                    <span className="readiness-dot readiness-dot--mint">
                      <Check size={13} strokeWidth={2.75} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="section">
        <div className="container">
          <div className="studio-banner">
            <div>
              <div className="eyebrow eyebrow--light">Next Step</div>
              <h2>Ready to strengthen your professional profile?</h2>
              <p>
                Connect with DigitalEarn for resume, LinkedIn, and career direction guidance, or
                read practical guides in our blog.
              </p>
            </div>
            <div className="studio-banner-actions">
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => navigateTo('/blog')}
              >
                <Compass size={16} aria-hidden="true" />
                <span>Read Career Guides</span>
              </button>
              <button
                type="button"
                className="btn studio-btn-gold"
                onClick={() => navigateTo('/contact')}
              >
                <span>Get Career Support</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
