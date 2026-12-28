import { useState } from 'react';
import { LogOut, Save, RotateCcw } from 'lucide-react';
import { SITE_CONTENT, SITE_CONTENT_DEFAULTS } from '../data/siteData';
import {
  resetStoredSiteContent,
  saveSiteContent,
} from '../utils/siteContentStorage';
import { endDemoSession } from '../utils/demoAuth';
import { navigateTo } from '../utils/router';

type ContentSection = keyof typeof SITE_CONTENT;

const CONTENT_SECTIONS: readonly { key: ContentSection; label: string }[] = [
  { key: 'COURSES', label: 'Courses' },
  { key: 'SUBSCRIPTION_PROGRAMS', label: 'Programs & prices' },
  { key: 'PROGRAM_FAQS', label: 'Program FAQs' },
  { key: 'COMPARISON_ROWS', label: 'Program comparison' },
  { key: 'PROGRAM_STEPS', label: 'Program steps' },
  { key: 'BLOGS', label: 'Blog posts' },
  { key: 'FREE_COURSES', label: 'Free LMS courses' },
  { key: 'INITIAL_LMS_PROGRESS', label: 'LMS demo progress' },
  { key: 'INTERNSHIP_DOMAINS', label: 'Internship domains' },
  { key: 'INTERNSHIP_STEPS', label: 'Internship roadmap' },
  { key: 'CAREER_SERVICES', label: 'Career services' },
  { key: 'ABOUT_PROCESS', label: 'About process' },
  { key: 'IMPACT_STATS', label: 'Impact statistics' },
  { key: 'TRUST_DOMAINS', label: 'Trust domains' },
  { key: 'NAV_ITEMS', label: 'Navigation links' },
  { key: 'TESTIMONIALS', label: 'Testimonials' },
  { key: 'PROJECT_STORIES', label: 'Project stories' },
  { key: 'GALLERY_ITEMS', label: 'Gallery items' },
];

export function SuperAdminPage() {
  const [section, setSection] = useState<ContentSection>('COURSES');
  const [draft, setDraft] = useState(() =>
    JSON.stringify(SITE_CONTENT.COURSES, null, 2),
  );
  const [error, setError] = useState<string | null>(null);

  function changeSection(value: string) {
    const nextSection = CONTENT_SECTIONS.find((item) => item.key === value)?.key;
    if (!nextSection) return;
    setSection(nextSection);
    setDraft(JSON.stringify(SITE_CONTENT[nextSection], null, 2));
    setError(null);
  }

  function saveChanges() {
    try {
      const editedValue: unknown = JSON.parse(draft);
      const updatedContent = { ...SITE_CONTENT, [section]: editedValue };
      saveSiteContent(updatedContent, SITE_CONTENT_DEFAULTS);
      window.location.reload();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Could not save the content. Check the JSON and try again.',
      );
    }
  }

  function resetContent() {
    if (!window.confirm('Reset all edited site content to the original defaults?')) return;
    resetStoredSiteContent();
    window.location.reload();
  }

  function logOut() {
    endDemoSession();
    navigateTo('/login');
  }

  return (
    <section className="section">
      <div className="container">
        <div className="detail-card" style={{ maxInlineSize: '960px', marginInline: 'auto' }}>
          <div className="section-head">
            <div>
              <div className="eyebrow">Demo content management</div>
              <h1 className="section-title">Super Admin Dashboard</h1>
            </div>
            <button type="button" className="btn btn-outline" onClick={logOut}>
              <LogOut size={16} aria-hidden="true" />
              Sign Out
            </button>
          </div>

          <p>
            Manage courses, program pricing, FAQs, blog content, and other structured site data.
            Changes are saved only in this browser.
          </p>
          <div
            className="field-hint"
            style={{
              marginBlock: '1rem',
              padding: '0.85rem 1rem',
              borderRadius: '12px',
              background: 'var(--de-danger-bg)',
            }}
          >
            Demo only: the role check and content are stored in your browser and are not secure or
            shared with other visitors. Page text embedded directly in layouts is not editable here.
          </div>

          <div className="form-stack">
            <div className="field">
              <label htmlFor="site-content-section">Content group</label>
              <select
                id="site-content-section"
                value={section}
                onChange={(event) => changeSection(event.target.value)}
              >
                {CONTENT_SECTIONS.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="site-content-json">Content JSON</label>
              <textarea
                id="site-content-json"
                value={draft}
                rows={26}
                spellCheck={false}
                autoCapitalize="off"
                style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}
                onChange={(event) => {
                  setDraft(event.target.value);
                  setError(null);
                }}
              />
              <span className="field-hint">
                Keep the JSON valid and preserve each record&rsquo;s field names and value types.
                Reloading applies saved edits to the public pages.
              </span>
            </div>

            {error && (
              <div className="field-error" role="alert">
                {error}
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button type="button" className="btn btn-primary" onClick={saveChanges}>
                <Save size={16} aria-hidden="true" />
                Save Changes
              </button>
              <button type="button" className="btn btn-outline" onClick={resetContent}>
                <RotateCcw size={16} aria-hidden="true" />
                Reset All Content
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigateTo('/home')}
              >
                View Website
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
