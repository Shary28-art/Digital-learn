import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Globe2,
  Layers,
  Quote,
  Sparkles,
  Users,
} from 'lucide-react';
import { BlogCard } from '../components/BlogCard';
import { AppIcon } from '../components/Icon';
import {
  BLOGS,
  GALLERY_ITEMS,
  IMPACT_STATS,
  PROJECT_STORIES,
  SUBSCRIPTION_PROGRAMS,
  TESTIMONIALS,
  TRUST_DOMAINS,
} from '../data/siteData';
import { navigateTo, routeHref } from '../utils/router';

interface HomePageProps {
  onSelectDomain: (query: string) => void;
}

const IMPACT_ICONS = [Users, Layers, Globe2, Award] as const;

export function HomePage({ onSelectDomain }: HomePageProps) {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const currentStory = TESTIMONIALS[activeStoryIndex] ?? TESTIMONIALS[0];

  return (
    <>
      {/* Flagship Dark Aurora Hero */}
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div>
            <div className="studio-pill">
              <Sparkles size={13} aria-hidden="true" />
              Building skills. Creating opportunities. Empowering careers.
            </div>
            <h1>
              Learn today.
              <br />
              <span className="studio-hero-accent">Build what comes next.</span>
            </h1>
            <p className="home-hero-lead">
              Practical technology learning, internships and career development for students,
              professionals and businesses &mdash; built around skills you can use, projects you
              can show and opportunities you can pursue.
            </p>
            <div className="home-hero-ctas">
              <button
                type="button"
                className="btn studio-btn-gold"
                onClick={() => navigateTo('/courses')}
              >
                <span>Explore Training</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => navigateTo('/programs')}
              >
                View Programs
              </button>
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => navigateTo('/lms')}
              >
                Start Free Learning
              </button>
            </div>
          </div>

          <div className="home-hero-panel">
            <div className="hero-visual">
              <img
                src="/images/hero-learning.jpg"
                alt="Diverse technology learners and a mentor collaborating on laptops in a bright modern studio"
                fetchPriority="high"
              />
              <div className="hero-visual-scrim" aria-hidden="true" />
              <div className="mini-dash">
                <div className="mini-dash-kicker">
                  <span>Learning Dashboard</span>
                  <span style={{ color: 'var(--de-mint-600)' }}>LIVE</span>
                </div>
                <strong>Build your next skill</strong>
                <div className="mini-dash-row">
                  <span>Cyber Security Fundamentals</span>
                  <span>82%</span>
                </div>
                <div className="mini-line">
                  <i style={{ inlineSize: '82%' }} />
                </div>
                <div className="mini-dash-row mini-dash-row--spaced">
                  <span>Cloud Foundations</span>
                  <span>58%</span>
                </div>
                <div className="mini-line">
                  <i style={{ inlineSize: '58%' }} />
                </div>
              </div>
            </div>
            <div className="home-hero-panel-footer">
              <div>
                <strong>Discover &rarr; Learn &rarr; Practice &rarr; Build &rarr; Grow</strong>
                <span className="sub">
                  One ecosystem for skills, experience and career growth.
                </span>
              </div>
              <span className="pill-tag">Learn &bull; Build</span>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Flagship Stats */}
      <section className="home-stats-overlap" aria-label="Platform highlights">
        <div className="container">
          <div className="home-stats-grid">
            <div className="studio-stat-card">
              <div className="studio-stat-icon studio-stat-icon--cobalt">
                <Users size={22} aria-hidden="true" />
              </div>
              <div>
                <strong>5,000+</strong>
                <span>Students &amp; interns</span>
                <small>Across core technology tracks</small>
              </div>
            </div>
            <div className="studio-stat-card">
              <div className="studio-stat-icon studio-stat-icon--mint">
                <Layers size={22} aria-hidden="true" />
              </div>
              <div>
                <strong>200+</strong>
                <span>Projects &amp; assignments</span>
                <small>Portfolio-ready deliverables</small>
              </div>
            </div>
            <div className="studio-stat-card">
              <div className="studio-stat-icon studio-stat-icon--gold">
                <Globe2 size={22} aria-hidden="true" />
              </div>
              <div>
                <strong>7</strong>
                <span>Countries reached</span>
                <small>Global learner community</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Domain Trust Strip */}
      <div className="home-trust-strip">
        <div className="container">
          <ul className="home-trust-list">
            {TRUST_DOMAINS.map((domain) => (
              <li key={domain.label}>
                <button
                  type="button"
                  className="home-trust-btn"
                  onClick={() => {
                    onSelectDomain(domain.query);
                    navigateTo(domain.query ? '/courses' : '/career');
                  }}
                >
                  {domain.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* What DigitalEarn Does + Gallery */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">What DigitalEarn Does</div>
              <h2 className="section-title">Technology. Learning. Careers. Growth.</h2>
            </div>
            <p className="section-desc">
              Our website is designed around two audiences: people building technology careers and
              businesses developing technology skills.
            </p>
          </div>

          <div className="grid-3">
            <article className="pillar-card pillar-card--cobalt">
              <div className="pillar-icon">
                <AppIcon name="target" size={24} />
              </div>
              <h3>Practical Technology Training</h3>
              <p>
                Industry-oriented programs focused on useful skills, hands-on practice,
                assignments and projects.
              </p>
              <a className="card-link" href={routeHref('/courses')}>
                Explore Training <ArrowRight size={15} aria-hidden="true" />
              </a>
            </article>

            <article className="pillar-card pillar-card--mint">
              <div className="pillar-icon">
                <AppIcon name="rocket" size={24} />
              </div>
              <h3>Internship Programs</h3>
              <p>
                Structured internship experiences with practical tasks, real-world projects,
                guidance and documentation.
              </p>
              <a className="card-link" href={routeHref('/internships')}>
                Explore Internships <ArrowRight size={15} aria-hidden="true" />
              </a>
            </article>

            <article className="pillar-card pillar-card--violet">
              <div className="pillar-icon">
                <AppIcon name="compass" size={24} />
              </div>
              <h3>Career Development</h3>
              <p>
                Resume optimization, LinkedIn support, job application guidance and career
                direction.
              </p>
              <a className="card-link" href={routeHref('/career')}>
                Explore Career Support <ArrowRight size={15} aria-hidden="true" />
              </a>
            </article>
          </div>

          <div className="people-grid">
            {GALLERY_ITEMS.map((item) => (
              <figure key={item.label} className="people-tile">
                <img src={item.image} alt={item.alt} loading="lazy" />
                <figcaption>{item.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Ecosystem */}
      <section className="section surface-navy" id="programs">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow eyebrow--light">Subscription Ecosystem</div>
              <h2 className="section-title section-title--light">
                More than a course. A learning membership.
              </h2>
            </div>
            <p className="section-desc section-desc--light">
              Kids Training, Annual Pack and Global Internship are positioned together as DigitalEarn
              subscription programs.
            </p>
          </div>

          <div className="prog-deck">
            {SUBSCRIPTION_PROGRAMS.map((program) => (
              <article
                key={program.id}
                className={`prog-tier prog-tier--${program.theme}${
                  program.featured ? ' prog-tier--featured' : ''
                }`}
              >
                <div className="prog-tier-top">
                  <div className="prog-emblem">
                    <AppIcon name={program.icon} size={24} />
                  </div>
                  <span className="prog-badge">{program.badge}</span>
                </div>
                <span className="prog-tier-sub">{program.subtitle}</span>
                <h3>{program.name}</h3>
                <div className="prog-audience">{program.audience}</div>
                <p className="prog-tier-desc">{program.description}</p>
                <div className="prog-price-block">
                  <div className="prog-price-main">
                    <strong>{program.price}</strong>
                    <span>{program.cadence}</span>
                  </div>
                  <div className="prog-price-note">
                    <span>{program.priceNote}</span>
                  </div>
                </div>
                <ul className="prog-features" style={{ marginBlockEnd: 0 }}>
                  {program.features.map((feat) => (
                    <li key={feat}>
                      <span className="prog-check-dot">
                        <Check size={13} strokeWidth={2.75} aria-hidden="true" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', marginBlockStart: '1.75rem' }}>
            <button
              type="button"
              className="btn studio-btn-gold"
              onClick={() => navigateTo('/programs')}
            >
              <span>Compare Programs</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-ghost-dark"
              onClick={() => navigateTo('/lms')}
            >
              Try Free LMS
            </button>
          </div>
        </div>
      </section>

      {/* Upgraded LMS Preview */}
      <section className="section surface-tint">
        <div className="container lms-grid">
          <div>
            <div className="eyebrow">DigitalEarn LMS</div>
            <h2 className="section-title">
              Let people experience the value before they subscribe.
            </h2>
            <p className="section-desc" style={{ marginBlockStart: '0.65rem' }}>
              Visitors can start with selected free self-paced courses. Enrolled learners unlock a
              richer learning dashboard with progress, assignments, projects, certificates and
              program content.
            </p>

            <div className="grid-2" style={{ marginBlockStart: '1.5rem' }}>
              <article className="card card--interactive">
                <div className="icon-box">
                  <AppIcon name="graduation" />
                </div>
                <h3>Free Self-Paced Courses</h3>
                <p>Intro-level learning in Cyber Security, Python, Cloud, Data and AI.</p>
                <a className="card-link" href={routeHref('/lms')}>
                  Explore Free Courses <ArrowRight size={15} aria-hidden="true" />
                </a>
              </article>

              <article className="card card--interactive">
                <div className="icon-box icon-box--mint">
                  <AppIcon name="trending" />
                </div>
                <h3>Student Dashboard</h3>
                <p>
                  Track learning progress, tasks, projects, certificates and subscription content.
                </p>
                <a className="card-link" href={routeHref('/lms')}>
                  Preview LMS <ArrowRight size={15} aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>

          <div className="lms-studio-panel">
            <div className="lms-studio-head">
              <div>
                <span className="lms-studio-head-kicker">
                  <Sparkles size={12} aria-hidden="true" />
                  Student View
                </span>
                <h2>My Learning</h2>
                <p>Track modules, labs, and milestones in one place.</p>
              </div>
              <div className="lms-ring" style={{ ['--ring-pct' as string]: '72%' }}>
                <div className="lms-ring-inner">72%</div>
              </div>
            </div>

            <div className="lms-studio-body">
              <div className="lms-stats" style={{ marginBlockEnd: '1rem' }}>
                <div className="lms-stat">
                  <strong>06</strong>
                  <span>Courses</span>
                </div>
                <div className="lms-stat">
                  <strong>72%</strong>
                  <span>Progress</span>
                </div>
                <div className="lms-stat">
                  <strong>03</strong>
                  <span>Certificates</span>
                </div>
              </div>
              {[
                { title: 'Cyber Security Fundamentals', pct: 82 },
                { title: 'Python for Data Analysis', pct: 61 },
                { title: 'AWS Cloud Foundations', pct: 44 },
              ].map((row) => (
                <div key={row.title} className="course-progress-item">
                  <div className="course-progress-head">
                    <span>{row.title}</span>
                    <span>{row.pct}%</span>
                  </div>
                  <div className="progress-bar">
                    <i style={{ inlineSize: `${row.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Student Success */}
      <section className="section surface-soft">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Student Success</div>
              <h2 className="section-title">Show the journey, not just the certificate.</h2>
            </div>
            <p className="section-desc">
              Verified student testimonials, projects and internship outcomes become the trust
              layer of the website.
            </p>
          </div>

          <div className="stories-grid">
            <div className="home-quote-card">
              <div>
                <div className="home-quote-mark" aria-hidden="true">
                  <Quote size={18} />
                </div>
                <blockquote className="quote-text">{currentStory.quote}</blockquote>
                <div className="quote-highlight">
                  <Check size={15} aria-hidden="true" />
                  <span>{currentStory.highlight}</span>
                </div>
              </div>
              <div className="quote-footer">
                <div className="person">
                  <div className="avatar" aria-hidden="true">
                    {currentStory.initials}
                  </div>
                  <div>
                    <strong>{currentStory.name}</strong>
                    <span>{currentStory.role}</span>
                  </div>
                </div>
                <div className="story-dots" role="group" aria-label="Choose student story">
                  {TESTIMONIALS.map((story, idx) => (
                    <button
                      key={story.id}
                      type="button"
                      className="story-dot"
                      aria-label={`Read story from ${story.name}`}
                      aria-pressed={idx === activeStoryIndex}
                      onClick={() => setActiveStoryIndex(idx)}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="list-card">
              <strong style={{ fontSize: '0.98rem', color: 'var(--de-navy-900)' }}>
                Recent project stories
              </strong>
              <div className="project-list">
                {PROJECT_STORIES.map((project) => (
                  <div key={project.title} className="project-item">
                    <div className="project-item-main">
                      <span
                        className="icon-box"
                        style={{ inlineSize: '36px', blockSize: '36px', borderRadius: '10px' }}
                      >
                        <AppIcon name={project.icon} size={17} />
                      </span>
                      <div>
                        <strong>{project.title}</strong>
                        <small>{project.summary}</small>
                      </div>
                    </div>
                    <span className="project-domain">{project.domain}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Band */}
      <section className="section surface-impact">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow eyebrow--light">Our Impact</div>
              <h2 className="section-title section-title--light">
                People growing through opportunity.
              </h2>
            </div>
            <p className="section-desc section-desc--light">
              Sample impact figures from the current brochure direction &mdash; verify before
              production launch.
            </p>
          </div>
          <div className="impact-grid">
            {IMPACT_STATS.map((stat, index) => {
              const Icon = IMPACT_ICONS[index % IMPACT_ICONS.length];
              return (
                <div key={stat.label} className="home-impact-card">
                  <div className="home-impact-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                  <small>{stat.detail}</small>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="section surface-white">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Resources</div>
              <h2 className="section-title">Learn something useful. Then use it.</h2>
            </div>
            <p className="section-desc">
              Career and technology articles create organic discovery, demonstrate expertise and
              keep the ecosystem active.
            </p>
          </div>
          <div className="blog-grid">
            {BLOGS.slice(0, 3).map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          <div style={{ marginBlockStart: '1.5rem' }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigateTo('/blog')}
            >
              <span>View All Blog Articles</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Corporate Training */}
      <section className="section surface-soft">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Corporate Training</div>
              <h2 className="section-title">
                Turn technology learning into business capability.
              </h2>
            </div>
            <p className="section-desc">
              Custom skill-development programs for teams, aligned to practical business goals.
            </p>
          </div>

          <div className="grid-2">
            <div className="business-card">
              <h3>Practical team upskilling</h3>
              <p>
                Structured corporate learning across cybersecurity, cloud, data, AI/ML and
                software/technology with guided practice and assignments.
              </p>
              <div className="chips">
                {['Cyber Security', 'Cloud', 'Data', 'AI / ML', 'Software'].map((chip) => (
                  <span key={chip} className="chip">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <div className="business-card business-card--dark">
              <div className="eyebrow eyebrow--light">Partner With DigitalEarn</div>
              <h3>Build a stronger technology team.</h3>
              <p>
                Start a conversation about workshops, structured corporate training or long-term
                skill development.
              </p>
              <button
                type="button"
                className="btn studio-btn-gold"
                style={{ marginBlockStart: '1.25rem' }}
                onClick={() => navigateTo('/contact')}
              >
                <span>Talk to Us</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Human Feature Strip */}
      <section className="section surface-white">
        <div className="container human-strip">
          <figure className="human-card">
            <img
              src="/images/tile-internship.jpg"
              alt="A senior technology mentor guiding interns over analytics and architecture"
              loading="lazy"
              style={{ objectPosition: 'center 25%' }}
            />
            <div className="hero-visual-scrim" aria-hidden="true" />
            <figcaption>Build skills with guidance, not in isolation.</figcaption>
          </figure>
          <figure className="human-card">
            <img
              src="/images/tile-future.jpg"
              alt="Diverse group of smiling tech learners collaborating on cloud and data projects"
              loading="lazy"
              style={{ objectPosition: 'center 30%' }}
            />
            <div className="hero-visual-scrim" aria-hidden="true" />
            <figcaption>Real learners. Real opportunities.</figcaption>
          </figure>
        </div>
      </section>

      {/* Closing Studio CTA Banner */}
      <section className="section-tight surface-white">
        <div className="container">
          <div className="studio-banner">
            <div>
              <div className="eyebrow eyebrow--light">Start Your Journey</div>
              <h2>Learn with purpose. Practice with confidence. Grow with direction.</h2>
              <p>
                Explore training, start a free course, choose a subscription program or talk to us
                about corporate learning.
              </p>
            </div>
            <div className="studio-banner-actions">
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => navigateTo('/contact')}
              >
                Talk to Us
              </button>
              <button
                type="button"
                className="btn studio-btn-gold"
                onClick={() => navigateTo('/courses')}
              >
                <span>Explore Learning</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
