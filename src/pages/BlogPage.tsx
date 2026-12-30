import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronRight,
  Cloud,
  Cpu,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { BlogCard } from '../components/BlogCard';
import { BLOGS } from '../data/siteData';
import { routeHref } from '../utils/router';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000';

interface BlogPageProps {
  onNotify: (message: string) => void;
}

const CATEGORIES = ['All', 'Cyber Security', 'Career Development', 'AI & Data', 'Cloud'] as const;

const SIDEBAR_TOPICS = [
  { label: 'Cyber Security', href: '/courses', icon: ShieldCheck },
  { label: 'Cloud Computing', href: '/courses', icon: Cloud },
  { label: 'Data Science', href: '/courses', icon: TrendingUp },
  { label: 'AI / ML', href: '/courses', icon: Cpu },
  { label: 'Internships', href: '/internships', icon: Rocket },
  { label: 'Career Development', href: '/career', icon: Briefcase },
] as const;

export function BlogPage({ onNotify }: BlogPageProps) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();

  const visiblePosts = useMemo(
    () =>
      BLOGS.filter((post) => {
        const matchesCat = category === 'All' || post.category === category;
        const matchesQuery =
          !normalizedQuery ||
          post.title.toLowerCase().includes(normalizedQuery) ||
          post.excerpt.toLowerCase().includes(normalizedQuery) ||
          post.category.toLowerCase().includes(normalizedQuery);
        return matchesCat && matchesQuery;
      }),
    [category, normalizedQuery]
  );

  const showFeatured = category === 'All' && !normalizedQuery && visiblePosts.length > 0;
  const featuredPost = showFeatured ? visiblePosts[0] : null;
  const gridPosts = showFeatured ? visiblePosts.slice(1) : visiblePosts;

  async function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setEmailError('Enter a valid email address to subscribe.');
      return;
    }

    setEmailError(null);
    setSubscribing(true);

    try {
      const response = await fetch(`${API_URL}/api/newsletter/subscribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: cleanEmail,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Subscription failed.');
      }

      setSubscribed(true);
      setEmail('');
      onNotify('Successfully subscribed to our newsletter!');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Something went wrong.';

      setEmailError(message);
    } finally {
      setSubscribing(false);
    }
  }

  function clearFilters() {
    setCategory('All');
    setQuery('');
  }

  return (
    <>
      {/* Editorial Aurora Hero */}
      <section className="studio-hero studio-hero--amber">
        <div className="container studio-hero-inner studio-hero-center">
          <div className="studio-pill">
            <BookOpen size={13} aria-hidden="true" />
            Insights &amp; Resources
          </div>

          <h1>
            The <span className="studio-hero-accent">DigitalEarn Blog</span>
          </h1>

          <p className="studio-hero-lead">
            Practical guides on technology learning, hands-on projects, internship readiness, and
            career strategy &mdash; written to be genuinely useful.
          </p>
        </div>
      </section>

      {/* Overlapping Search & Topic Toolbar */}
      <section className="studio-overlap" aria-label="Filter and search articles">
        <div className="container">
          <div className="blog-toolbar-card">
            <div className="search-box">
              <Search size={17} aria-hidden="true" />
              <label htmlFor="blog-search" className="visually-hidden">
                Search blog articles
              </label>
              <input
                id="blog-search"
                type="search"
                placeholder="Search articles, topics..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="filter-pills" role="group" aria-label="Filter articles by topic">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? BLOGS.length
                    : BLOGS.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    className="filter-pill"
                    aria-pressed={category === cat}
                    onClick={() => setCategory(cat)}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Grid + Sticky Sidebar */}
      <section className="section">
        <div className="container blog-page-grid">
          <div>
            {featuredPost && (
              <article className="blog-featured-card">
                <div className={`blog-featured-art blog-featured-art--${featuredPost.theme}`}>
                  <div className="blog-featured-top">
                    <span className="blog-featured-tag">
                      <Sparkles size={11} aria-hidden="true" />
                      Featured Guide
                    </span>
                    <span className="blog-featured-tag">{featuredPost.readTime}</span>
                  </div>
                  <span className="blog-featured-brand">DIGITALEARN JOURNAL</span>
                </div>

                <div className="blog-featured-body">
                  <div className="blog-featured-meta">
                    <span className="cat">{featuredPost.category}</span>
                    <span aria-hidden="true">&bull;</span>
                    <span>{featuredPost.date}</span>
                  </div>
                  <h2>{featuredPost.title}</h2>
                  <p>{featuredPost.excerpt}</p>
                  <div className="blog-featured-cta">
                    <a
                      className="btn btn-primary"
                      href={routeHref(`/blogpost/${encodeURIComponent(featuredPost.title)}`)}
                    >
                      <span>Read featured article</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            )}

            {visiblePosts.length === 0 ? (
              <div className="blog-empty">
                <h3>No matching articles found</h3>
                <p>Try a different keyword or switch back to all topics.</p>
                <button type="button" className="btn btn-outline" onClick={clearFilters}>
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="blog-grid blog-grid--2">
                {gridPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>

          <aside className="blog-sidebar-stack">
            <div className="blog-sidebar-card">
              <h3>Explore Learning Tracks</h3>
              <div style={{ display: 'grid', gap: '0.2rem' }}>
                {SIDEBAR_TOPICS.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a key={link.label} className="blog-topic-link" href={routeHref(link.href)}>
                      <span className="blog-topic-link-left">
                        <Icon size={16} aria-hidden="true" />
                        <span>{link.label}</span>
                      </span>
                      <ChevronRight size={15} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="blog-newsletter-card">
              <div className="eyebrow eyebrow--light">Newsletter</div>
              <h3>Get practical guides each week.</h3>
              <p>Fresh articles on labs, projects, and career positioning &mdash; zero noise.</p>

              {subscribed ? (
                <div className="form-status" role="status" style={{ marginBlockStart: '1rem' }}>
                  Thanks for subscribing!
                </div>
              ) : (
                <form
                  className="form-stack"
                  style={{ marginBlockStart: '1rem', gap: '0.75rem' }}
                  onSubmit={handleSubscribe}
                  noValidate
                >
                  <div className="field">
                    <label htmlFor="newsletter-email" className="visually-hidden">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      placeholder="you@example.com"
                      value={email}
                      aria-invalid={emailError ? 'true' : undefined}
                      aria-describedby={emailError ? 'newsletter-err' : undefined}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError(null);
                      }}
                    />
                    {emailError && (
                      <span
                        id="newsletter-err"
                        className="field-error"
                        style={{ color: '#fecaca' }}
                        role="alert"
                      >
                        {emailError}
                      </span>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="btn studio-btn-gold btn-full"
                    disabled={subscribing}
                  >
                    <span>{subscribing ? 'Subscribing...' : 'Join Newsletter'}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}