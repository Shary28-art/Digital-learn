import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Globe2,
  GraduationCap,
  Layers,
  Rocket,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { ABOUT_PROCESS, IMPACT_STATS } from '../data/siteData';
import { navigateTo, routeHref } from '../utils/router';

const STAT_STYLES = [
  { icon: Users, tone: 'cobalt' },
  { icon: Layers, tone: 'mint' },
  { icon: Globe2, tone: 'violet' },
  { icon: Sparkles, tone: 'gold' },
] as const;

const ECOSYSTEM_LINKS = [
  {
    title: 'Training Tracks',
    description: 'Structured courses across cybersecurity, cloud, data, AI/ML, and software.',
    href: '/courses',
    icon: GraduationCap,
    tone: 'cobalt',
  },
  {
    title: 'DigitalEarn LMS',
    description: 'Free self-paced starter modules and an interactive member progress space.',
    href: '/lms',
    icon: BookOpen,
    tone: 'mint',
  },
  {
    title: 'Internships',
    description: 'Hands-on assignments, real projects, mentorship, and verified records.',
    href: '/internships',
    icon: Rocket,
    tone: 'violet',
  },
  {
    title: 'Career Support',
    description: 'Resume positioning, LinkedIn polish, and strategic job-market guidance.',
    href: '/career',
    icon: TrendingUp,
    tone: 'gold',
  },
] as const;

export function AboutPage() {
  return (
    <>
      {/* Split Dark Aurora Hero with Photo Collage */}
      <section className="studio-hero">
        <div className="container studio-hero-inner studio-hero-split">
          <div>
            <div className="studio-pill">
              <Sparkles size={13} aria-hidden="true" />
              About DigitalEarn
            </div>

            <h1>
              Learning that connects to{' '}
              <span className="studio-hero-accent">real opportunity</span>
            </h1>

            <p className="studio-hero-lead">
              Digitalearn Solution is an IT training, internship, career development, and
              skill-development company focused on practical capability.
            </p>

            <div className="studio-hero-proof">
              <span className="studio-hero-proof-item">
                <Check size={15} aria-hidden="true" />
                Practical learning
              </span>
              <span className="studio-hero-proof-item">
                <Check size={15} aria-hidden="true" />
                Human guidance
              </span>
              <span className="studio-hero-proof-item">
                <Check size={15} aria-hidden="true" />
                Career momentum
              </span>
            </div>

            <div className="studio-hero-actions">
              <button
                type="button"
                className="btn studio-btn-gold"
                onClick={() => navigateTo('/contact')}
              >
                <span>Contact Us</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => navigateTo('/courses')}
              >
                Explore Training
              </button>
            </div>
          </div>

          <div className="about-collage">
            <div className="about-photo about-photo--wide">
              <img
                src="/images/tile-students.jpg"
                alt="University students learning programming and cybersecurity together on laptops"
              />
            </div>
            <div className="about-photo">
              <img
                src="/images/tile-internship.jpg"
                alt="Tech interns collaborating around a dashboard monitor"
              />
            </div>
            <div className="about-photo">
              <img
                src="/images/tile-future.jpg"
                alt="Learners exploring cloud computing and data science concepts"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Impact Stats */}
      <section className="studio-overlap" aria-label="DigitalEarn Impact">
        <div className="container">
          <div className="studio-stat-strip">
            {IMPACT_STATS.map((stat, index) => {
              const cfg = STAT_STYLES[index % STAT_STYLES.length];
              const Icon = cfg.icon;
              return (
                <div key={stat.label} className="studio-stat-card">
                  <div className={`studio-stat-icon studio-stat-icon--${cfg.tone}`}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                    <small>{stat.detail}</small>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Are + Mission & Vision */}
      <section className="section">
        <div className="container about-story-grid">
          <article className="about-who-card">
            <div className="eyebrow eyebrow--light">Who We Are</div>
            <h2>Practical learning. Human guidance. Career momentum.</h2>
            <p>
              We bridge learning and real-world experience through expert-led training, practical
              projects, industry-oriented internships, and career-focused support.
            </p>
            <div className="about-pillars">
              <span className="about-pillar-chip">
                <Check size={13} aria-hidden="true" />
                Expert-Led Training
              </span>
              <span className="about-pillar-chip">
                <Check size={13} aria-hidden="true" />
                Hands-On Projects
              </span>
              <span className="about-pillar-chip">
                <Check size={13} aria-hidden="true" />
                Guided Internships
              </span>
              <span className="about-pillar-chip">
                <Check size={13} aria-hidden="true" />
                Career Positioning
              </span>
            </div>
          </article>

          <div className="about-mv-stack">
            <article className="about-mv-card about-mv-card--cobalt">
              <div className="about-mv-head">
                <div className="studio-stat-icon studio-stat-icon--cobalt">
                  <Target size={22} aria-hidden="true" />
                </div>
                <div className="eyebrow">Mission</div>
              </div>
              <h3>
                Make industry-relevant technology skills accessible through practical learning,
                mentorship, real-world projects, and career-focused opportunities.
              </h3>
            </article>

            <article className="about-mv-card about-mv-card--mint">
              <div className="about-mv-head">
                <div className="studio-stat-icon studio-stat-icon--mint">
                  <Compass size={22} aria-hidden="true" />
                </div>
                <div className="eyebrow" style={{ color: 'var(--de-mint-600)' }}>
                  Vision
                </div>
              </div>
              <h3>
                Become a trusted global platform for technology learning and professional
                development.
              </h3>
            </article>
          </div>
        </div>
      </section>

      {/* 8-Step Learning Process Roadmap */}
      <section className="section surface-soft" style={{ borderBlock: '1px solid var(--de-border)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Our Process</div>
              <h2 className="section-title">
                From discovery to lasting career momentum.
              </h2>
            </div>
            <p className="section-desc">
              Discover &rarr; Choose &rarr; Learn &rarr; Practice &rarr; Build &rarr; Develop
              &rarr; Grow &rarr; Continue
            </p>
          </div>

          <div className="roadmap-grid">
            {ABOUT_PROCESS.map((step) => {
              const isPhase2 = step.number >= 5;
              return (
                <article
                  key={step.number}
                  className={`roadmap-card${isPhase2 ? ' roadmap-card--phase2' : ''}`}
                >
                  <div className="roadmap-card-top">
                    <span className="roadmap-num">0{step.number}</span>
                    <span className="roadmap-phase-tag">
                      {isPhase2 ? 'Build & Grow' : 'Foundation'}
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

      {/* Ecosystem Exploration */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Our Ecosystem</div>
              <h2 className="section-title">Explore how everything connects.</h2>
            </div>
          </div>

          <div className="eco-grid">
            {ECOSYSTEM_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.title} href={routeHref(item.href)} className="eco-card">
                  <div className={`studio-stat-icon studio-stat-icon--${item.tone}`}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="eco-go">
                    <span>Explore</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="section-tight">
        <div className="container">
          <div className="studio-banner">
            <div>
              <div className="eyebrow eyebrow--light">Let&rsquo;s Connect</div>
              <h2>Have questions about a course, internship, or partnership?</h2>
              <p>
                Reach out to DigitalEarn and we&rsquo;ll help you map the most practical next step
                for your goals.
              </p>
            </div>
            <div className="studio-banner-actions">
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => navigateTo('/programs')}
              >
                View Programs
              </button>
              <button
                type="button"
                className="btn studio-btn-gold"
                onClick={() => navigateTo('/contact')}
              >
                <span>Contact DigitalEarn</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
