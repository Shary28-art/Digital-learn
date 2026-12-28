import { ArrowRight } from 'lucide-react';
import type { BlogPost } from '../types';
import { routeHref } from '../utils/router';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="blog-card">
      <div className={`blog-banner blog-banner--${post.theme}`}>
        <span className="blog-banner-meta">
          {post.date} &bull; {post.readTime}
        </span>
        <span className="blog-banner-brand">DIGITALEARN</span>
      </div>
      <div className="blog-body">
        <small>{post.category}</small>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <a
          className="card-link"
          href={routeHref(`/blogpost/${encodeURIComponent(post.title)}`)}
        >
          <span>
            Read article<span className="visually-hidden"> about {post.title}</span>
          </span>
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
