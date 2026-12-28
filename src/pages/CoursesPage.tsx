import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  GraduationCap,
  Search,
} from 'lucide-react';
import { CourseCard } from '../components/CourseCard';
import { COURSES } from '../data/siteData';
import type { CourseLevel } from '../types';
import { navigateTo } from '../utils/router';

interface CoursesPageProps {
  initialQuery: string;
  onClearInitialQuery: () => void;
}

const LEVELS: readonly ('All' | CourseLevel)[] = [
  'All',
  'Beginner → Advanced',
  'Beginner → Intermediate',
  'Intermediate',
];

export function CoursesPage({ initialQuery, onClearInitialQuery }: CoursesPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedLevel, setSelectedLevel] = useState<'All' | CourseLevel>('All');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
      const matchesQuery =
        normalized.length === 0 ||
        course.title.toLowerCase().includes(normalized) ||
        course.summary.toLowerCase().includes(normalized) ||
        course.tags.some((t) => t.toLowerCase().includes(normalized));
      return matchesLevel && matchesQuery;
    });
  }, [query, selectedLevel]);

  const hasActiveFilter = query.trim().length > 0 || selectedLevel !== 'All';

  function resetFilters() {
    setQuery('');
    setSelectedLevel('All');
    onClearInitialQuery();
  }

  return (
    <>
      {/* Dark Aurora Training Hero */}
      <section className="studio-hero">
        <div className="container studio-hero-inner studio-hero-center">
          <div className="studio-pill">
            <GraduationCap size={13} aria-hidden="true" />
            Technology Training
          </div>

          <h1>
            Build practical <span className="studio-hero-accent">technology skills</span>
          </h1>

          <p className="studio-hero-lead">
            Choose a technology track and explore structured learning across cybersecurity, cloud,
            data science, AI/ML, software engineering, and DevOps.
          </p>

          <div className="studio-hero-proof">
            <span className="studio-hero-proof-item">
              <Check size={15} aria-hidden="true" />
              {COURSES.length} structured tracks
            </span>
            <span className="studio-hero-proof-item">
              <Check size={15} aria-hidden="true" />
              Hands-on labs &amp; projects
            </span>
            <span className="studio-hero-proof-item">
              <Check size={15} aria-hidden="true" />
              Mentor feedback &amp; guidance
            </span>
          </div>

          <div className="studio-hero-actions">
            <button
              type="button"
              className="btn studio-btn-gold"
              onClick={() => navigateTo('/lms')}
            >
              <span>Explore Free LMS</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-ghost-dark"
              onClick={() => navigateTo('/programs')}
            >
              Compare Programs
            </button>
          </div>
        </div>
      </section>

      {/* Overlapping Search & Level Filter Toolbar */}
      <section className="studio-overlap" aria-label="Search and filter courses">
        <div className="container">
          <search>
            <form
              className="courses-toolbar"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Filter training courses"
            >
              <div className="search-box">
                <Search size={18} aria-hidden="true" />
                <label htmlFor="course-search" className="visually-hidden">
                  Search courses
                </label>
                <input
                  id="course-search"
                  type="search"
                  placeholder="Search Cyber Security, Cloud, Python..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (initialQuery) onClearInitialQuery();
                  }}
                />
              </div>

              <div className="filter-pills" role="group" aria-label="Filter by skill level">
                {LEVELS.map((level) => (
                  <button
                    key={level}
                    type="button"
                    className="filter-pill"
                    aria-pressed={selectedLevel === level}
                    onClick={() => setSelectedLevel(level)}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </form>
          </search>
        </div>
      </section>

      {/* Course Catalog */}
      <section className="section">
        <div className="container">
          <div className="courses-results-bar">
            <span>
              Showing <strong>{filtered.length}</strong> of <strong>{COURSES.length}</strong>{' '}
              training tracks
              {selectedLevel !== 'All' ? ` • ${selectedLevel}` : ''}
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                className="btn btn-outline"
                style={{ minBlockSize: '36px', padding: '0.35rem 0.85rem', fontSize: '0.78rem' }}
                onClick={resetFilters}
              >
                Clear filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="blog-empty">
              <h3>No matching courses found</h3>
              <p>Try clearing your search term or switching the level filter.</p>
              <button type="button" className="btn btn-soft" onClick={resetFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="course-grid">
              {filtered.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Learning Philosophy Band */}
      <section className="section-tight">
        <div className="container">
          <div className="philosophy-strip">
            <div>
              <div className="eyebrow">Learning Philosophy</div>
              <h2>Practical learning. Expert guidance. Career momentum.</h2>
              <p>
                DigitalEarn positions learning around practical tasks, projects, labs,
                internships and professional development rather than theory alone.
              </p>
            </div>
            <div className="philosophy-pillars">
              <div className="philosophy-pill">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Guided Practical Labs</span>
              </div>
              <div className="philosophy-pill">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Portfolio-Ready Projects</span>
              </div>
              <div className="philosophy-pill">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Internship Pathways</span>
              </div>
              <div className="philosophy-pill">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Career Positioning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="section-tight">
        <div className="container">
          <div className="studio-banner">
            <div>
              <div className="eyebrow eyebrow--light">Need Direction?</div>
              <h2>Not sure which technology track matches your goals?</h2>
              <p>
                Compare our membership options or speak with DigitalEarn to map a practical
                learning roadmap.
              </p>
            </div>
            <div className="studio-banner-actions">
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => navigateTo('/contact')}
              >
                Ask an Advisor
              </button>
              <button
                type="button"
                className="btn studio-btn-gold"
                onClick={() => navigateTo('/programs')}
              >
                <span>View Programs</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
