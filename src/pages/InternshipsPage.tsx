import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Globe2,
  Info,
  Layers,
  Rocket,
  Sparkles,
  Users,
} from 'lucide-react';
import { AppIcon } from '../components/Icon';
import { INTERNSHIP_DOMAINS, INTERNSHIP_STEPS } from '../data/siteData';
import { navigateTo, routeHref } from '../utils/router';

interface InternshipsPageProps {
  onEnroll: (subject: string) => void;
}

type RoadmapPhase = 'all' | 'phase1' | 'phase2';

const DOMAIN_META: readonly {
  theme: 'cobalt' | 'teal' | 'amber' | 'violet';
  tag: string;
  chips: readonly string[];
}[] = [
  {
    theme: 'cobalt',
    tag: 'Security Track',
    chips: ['Lab Audits', 'Risk Reports', 'Tooling'],
  },
  {
    theme: 'teal',
    tag: 'Infrastructure',
    chips: ['Cloud Setup', 'IAM', 'Deployments'],
  },
  {
    theme: 'amber',
    tag: 'Analytics Track',
    chips: ['Dashboards', 'SQL & Python', 'Insights'],
  },
  {
    theme: 'violet',
    tag: 'Applied AI',
    chips: ['Datasets', 'Modeling', 'Evaluation'],
  },
  {
    theme: 'cobalt',
    tag: 'Engineering',
    chips: ['Git Workflows', 'Projects', 'Reviews'],
  },
  {
    theme: 'teal',
    tag: 'Growth Track',
    chips: ['Campaigns', 'Content', 'Reporting'],
  },
  {
    theme: 'violet',
    tag: 'Governance & Risk',
    chips: ['Risk Assessments', 'Compliance', 'Audit Evidence'],
  },
];

export function InternshipsPage({ onEnroll }: InternshipsPageProps) {
  const [phase, setPhase] = useState<RoadmapPhase>('all');

  const visibleSteps = INTERNSHIP_STEPS.filter((step) => {
    if (phase === 'phase1') return step.number <= 4;
    if (phase === 'phase2') return step.number >= 5;
    return true;
  });

  return (
    <>
      {/* Split Dark Violet Aurora Hero */}
      <section className="studio-hero studio-hero--violet">
        <div className="container studio-hero-inner studio-hero-split">
          <div>
            <div className="studio-pill">
              <Rocket size={13} aria-hidden="true" />
              Internship Programs
            </div>

            <h1>
              Experience the work{' '}
              <span className="studio-hero-accent--violet">before the job</span>
            </h1>

            <p className="studio-hero-lead">
              Hands-on internship opportunities where participants complete structured
              assignments, build portfolio-ready projects, and receive practical guidance.
            </p>

            <div className="studio-hero-proof">
              <span className="studio-hero-proof-item">
                <Check size={15} aria-hidden="true" />
                6-month guided roadmap
              </span>
              <span className="studio-hero-proof-item">
                <Check size={15} aria-hidden="true" />
                Real project deliverables
              </span>
              <span className="studio-hero-proof-item">
                <Check size={15} aria-hidden="true" />
                Professional documentation
              </span>
            </div>

            <div className="studio-hero-actions">
              <button
                type="button"
                className="btn studio-btn-gold"
                onClick={() => navigateTo('/programs')}
              >
                <span>View Programs</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => navigateTo('/contact')}
              >
                Ask About Cohorts
              </button>
            </div>
          </div>

          <div className="studio-media-frame">
            <div className="studio-media-box">
              <img
                src="/images/tile-internship.jpg"
                alt="Tech interns collaborating with a mentor on real project deliverables"
              />
              <div className="studio-media-scrim" aria-hidden="true" />
            </div>
            <div className="studio-float-card">
              <div>
                <strong>Global Cohort Experience</strong>
                <span>Assignments, reviews &amp; verified completion records</span>
              </div>
              <div className="studio-float-icon">
                <Globe2 size={20} aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Value Highlights */}
      <section className="studio-overlap" aria-label="Internship Highlights">
        <div className="container">
          <div className="studio-stat-strip">
            <div className="studio-stat-card">
              <div className="studio-stat-icon studio-stat-icon--violet">
                <Layers size={22} aria-hidden="true" />
              </div>
              <div>
                <strong>07+</strong>
                <span>Active Domains</span>
                <small>Tech &amp; digital tracks</small>
              </div>
            </div>

            <div className="studio-stat-card">
              <div className="studio-stat-icon studio-stat-icon--cobalt">
                <Sparkles size={22} aria-hidden="true" />
              </div>
              <div>
                <strong>08</strong>
                <span>Experience Pillars</span>
                <small>Execution to recognition</small>
              </div>
            </div>

            <div className="studio-stat-card">
              <div className="studio-stat-icon studio-stat-icon--mint">
                <Users size={22} aria-hidden="true" />
              </div>
              <div>
                <strong>Guided</strong>
                <span>Mentor Reviews</span>
                <small>Structured feedback loops</small>
              </div>
            </div>

            <div className="studio-stat-card">
              <div className="studio-stat-icon studio-stat-icon--gold">
                <Award size={22} aria-hidden="true" />
              </div>
              <div>
                <strong>Verified</strong>
                <span>Completion Record</span>
                <small>Portfolio documentation</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Domains Showcase */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Internship Domains</div>
              <h2 className="section-title">Choose where you want to build experience.</h2>
            </div>
            <p className="section-desc">
              Pick a domain aligned with your target career path and build practical project
              evidence across cybersecurity, cloud, data, AI/ML, software, digital marketing, and
              GRC.
            </p>
          </div>

          <div className="intern-domain-grid">
            {INTERNSHIP_DOMAINS.map((domain, index) => {
              const meta = DOMAIN_META[index % DOMAIN_META.length];
              return (
                <article
                  key={domain.title}
                  className={`intern-card intern-card--${meta.theme}`}
                >
                  <div className="intern-card-top">
                    <div className="intern-icon">
                      <AppIcon name={domain.icon} size={24} />
                    </div>
                    <span className="intern-tag">{meta.tag}</span>
                  </div>

                  <h3>{domain.title}</h3>

                  <div className="intern-card-body">
                    <p>{domain.description}</p>
                    <div className="intern-focus-list">
                      {meta.chips.map((chip) => (
                        <span key={chip} className="intern-focus-chip">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="intern-card-foot">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => onEnroll(domain.title)}
                    >
                      Enroll Now
                    </button>
                    <a href={routeHref('/courses')}>
                      <span>Explore track</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="intern-note-bar">
            <Info size={18} aria-hidden="true" />
            <p>
              <strong>Track availability note:</strong> The current brochure covers cybersecurity,
              cloud computing, data analytics, digital marketing, AI/ML, GRC, web development, HR,
              and emerging domains. Website development services themselves are handled separately
              by LeadHut rather than marketed as a DigitalEarn service.
            </p>
          </div>
        </div>
      </section>

      {/* Two-Phase 8-Step Roadmap */}
      <section className="section surface-soft" style={{ borderBlock: '1px solid var(--de-border)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">What Interns Experience</div>
              <h2 className="section-title">An 8-step progression built for real readiness.</h2>
            </div>

            <div className="phase-tabs" role="group" aria-label="Filter internship stages">
              <button
                type="button"
                className="phase-tab"
                aria-pressed={phase === 'all'}
                onClick={() => setPhase('all')}
              >
                All 8 Steps
              </button>
              <button
                type="button"
                className="phase-tab"
                aria-pressed={phase === 'phase1'}
                onClick={() => setPhase('phase1')}
              >
                Phase 1: Execution
              </button>
              <button
                type="button"
                className="phase-tab"
                aria-pressed={phase === 'phase2'}
                onClick={() => setPhase('phase2')}
              >
                Phase 2: Outcomes
              </button>
            </div>
          </div>

          <div className="roadmap-grid">
            {visibleSteps.map((step) => {
              const isPhase2 = step.number >= 5;
              return (
                <article
                  key={step.number}
                  className={`roadmap-card${isPhase2 ? ' roadmap-card--phase2' : ''}`}
                >
                  <div className="roadmap-card-top">
                    <span className="roadmap-num">0{step.number}</span>
                    <span className="roadmap-phase-tag">
                      {isPhase2 ? 'Outcome' : 'Execution'}
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="section">
        <div className="container">
          <div className="studio-banner">
            <div>
              <div className="eyebrow eyebrow--light">Global Internship Track</div>
              <h2>Ready to turn practice into documented experience?</h2>
              <p>
                Compare the 6-month Global Internship alongside Kids Training and the Annual Pack,
                or speak with our team about upcoming domain cohorts.
              </p>
            </div>
            <div className="studio-banner-actions">
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => navigateTo('/contact')}
              >
                Talk to an Advisor
              </button>
              <button
                type="button"
                className="btn studio-btn-gold"
                onClick={() => navigateTo('/programs')}
              >
                <span>Compare Programs</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}