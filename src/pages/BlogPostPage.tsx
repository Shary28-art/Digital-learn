import { ArrowLeft, ArrowRight, Calendar, Check, Clock } from 'lucide-react';
import { BlogCard } from '../components/BlogCard';
import { BLOGS } from '../data/siteData';
import { navigateTo } from '../utils/router';

interface BlogPostPageProps {
  title?: string;
}

export function BlogPostPage({ title }: BlogPostPageProps) {
  const post = BLOGS.find((b) => b.title === title || b.slug === title) ?? BLOGS[0];
  const relatedPosts = BLOGS.filter((b) => b.id !== post.id).slice(0, 2);

  const heroVariant =
    post.theme === 'teal'
      ? 'studio-hero--mint'
      : post.theme === 'amber'
        ? 'studio-hero--amber'
        : '';

  return (
    <>
      <section className={`studio-hero ${heroVariant}`}>
        <div className="container studio-hero-inner article-shell">
          <button
            type="button"
            className="btn btn-ghost-dark"
            style={{ marginBlockEnd: '1.35rem', minBlockSize: '38px', padding: '0.45rem 0.9rem' }}
            onClick={() => navigateTo('/blog')}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Blog</span>
          </button>

          <div>
            <div className="studio-pill">{post.category}</div>
            <h1>{post.title}</h1>
            <p className="studio-hero-lead">{post.excerpt}</p>
            <div className="studio-hero-proof">
              <span className="studio-hero-proof-item">
                <Calendar size={15} aria-hidden="true" />
                {post.date}
              </span>
              <span className="studio-hero-proof-item">
                <Clock size={15} aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBlockStart: 0 }}>
        <div className="container article-shell">
          <article className="article-card">
            <div className="article-prose">
              {post.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="article-callout">
              <div className="eyebrow">Key Takeaways</div>
              <h3>What to focus on</h3>
              <ul className="bullet-list">
                {post.focusPoints.map((pt) => (
                  <li key={pt} className="bullet-item">
                    <span className="bullet-dot">
                      <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.85rem',
                marginBlockStart: '2rem',
                paddingBlockStart: '1.5rem',
                borderBlockStart: '1px solid var(--de-border)',
              }}
            >
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigateTo('/blog')}
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>All Articles</span>
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigateTo('/courses')}
              >
                <span>Explore Training</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </article>

          <div className="article-related">
            <div className="eyebrow" style={{ marginBlockEnd: '0.85rem' }}>
              Continue Reading
            </div>
            <div className="blog-grid blog-grid--2">
              {relatedPosts.map((related) => (
                <BlogCard key={related.id} post={related} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
