import { ArrowLeft } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { navigateTo } from '../utils/router';

export function NotFoundPage() {
  return (
    <>
      <PageHero
        kicker="DigitalEarn"
        title="Page not found"
        description="Let’s get you back to the learning ecosystem."
      />
      <section className="section">
        <div className="container">
          <div className="detail-card" style={{ maxInlineSize: '560px' }}>
            <h2>This page is not in the prototype.</h2>
            <p>Use the navigation bar above or head back to the homepage.</p>
            <button
              type="button"
              className="btn btn-primary"
              style={{ marginBlockStart: '1.25rem' }}
              onClick={() => navigateTo('/home')}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back Home</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
