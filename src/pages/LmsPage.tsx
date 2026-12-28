import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { AppIcon } from '../components/Icon';
import { FREE_COURSES, INITIAL_LMS_PROGRESS } from '../data/siteData';
import type { FreeCourse, LmsCourseProgress } from '../types';
import { navigateTo } from '../utils/router';

interface LmsPageProps {
  onOpenEnroll: (subject: string) => void;
  onStartFreeCourse: (course: FreeCourse) => void;
}

const FREE_THEMES = ['cobalt', 'mint', 'amber'] as const;

function cloneInitialCourses(): LmsCourseProgress[] {
  return INITIAL_LMS_PROGRESS.map((c) => ({
    ...c,
    lessons: c.lessons.map((l) => ({ ...l })),
  }));
}

export function LmsPage({ onOpenEnroll, onStartFreeCourse }: LmsPageProps) {
  const [courses, setCourses] = useState<LmsCourseProgress[]>(cloneInitialCourses);
  const [expandedId, setExpandedId] = useState<string>('lms-1');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(courses.map((c) => c.category)))],
    [courses]
  );

  const visibleCourses = useMemo(
    () =>
      categoryFilter === 'All'
        ? courses
        : courses.filter((c) => c.category === categoryFilter),
    [categoryFilter, courses]
  );

  const avgProgress = useMemo(() => {
    const total = courses.reduce((sum, item) => sum + item.progress, 0);
    return Math.round(total / Math.max(courses.length, 1));
  }, [courses]);

  const completedLessons = useMemo(
    () =>
      courses.reduce(
        (sum, course) => sum + course.lessons.filter((lesson) => lesson.completed).length,
        0
      ),
    [courses]
  );

  const totalLessons = useMemo(
    () => courses.reduce((sum, course) => sum + course.lessons.length, 0),
    [courses]
  );

  const completedCerts = useMemo(
    () => courses.filter((c) => c.progress >= 80).length + 2,
    [courses]
  );

  function toggleLesson(courseId: string, lessonId: string) {
    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course;
        const lessons = course.lessons.map((l) =>
          l.id === lessonId ? { ...l, completed: !l.completed } : l
        );
        const doneCount = lessons.filter((l) => l.completed).length;
        const nextProgress = Math.round((doneCount / lessons.length) * 100);
        return { ...course, lessons, progress: nextProgress };
      })
    );
  }

  function resetDemo() {
    setCourses(cloneInitialCourses());
    setExpandedId('lms-1');
    setCategoryFilter('All');
  }

  return (
    <>
      {/* Studio Aurora Hero */}
      <section className="studio-hero">
        <div className="container studio-hero-inner studio-hero-center">
          <div className="studio-pill">
            <Sparkles size={13} aria-hidden="true" />
            DigitalEarn LMS
          </div>

          <h1>
            Free learning + <span className="studio-hero-accent">member workspace</span>
          </h1>

          <p className="studio-hero-lead">
            Explore self-paced starter courses right away, then track modules, labs, and
            completion progress inside one clean learning space.
          </p>

          <div className="studio-hero-proof">
            <span className="studio-hero-proof-item">
              <Check size={15} aria-hidden="true" />
              Start free with no setup
            </span>
            <span className="studio-hero-proof-item">
              <Check size={15} aria-hidden="true" />
              Interactive module tracking
            </span>
            <span className="studio-hero-proof-item">
              <Check size={15} aria-hidden="true" />
              Seamless path to certifications
            </span>
          </div>

          <div className="studio-hero-actions">
            <button
              type="button"
              className="btn studio-btn-gold"
              onClick={() => onOpenEnroll('DigitalEarn LMS Account')}
            >
              <span>Create Demo Account</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-ghost-dark"
              onClick={() => {
                document.getElementById('lms-workspace')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Interactive Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* Overlapping Live Metrics Ribbon */}
      <section className="studio-overlap" aria-label="LMS Snapshot">
        <div className="container">
          <div className="studio-stat-strip">
            <div className="studio-stat-card">
              <div className="studio-stat-icon studio-stat-icon--mint">
                <BookOpen size={22} aria-hidden="true" />
              </div>
              <div>
                <strong>0{FREE_COURSES.length}</strong>
                <span>Free Starter Tracks</span>
                <small>Self-paced &amp; open</small>
              </div>
            </div>

            <div className="studio-stat-card">
              <div className="studio-stat-icon studio-stat-icon--cobalt">
                <Layers size={22} aria-hidden="true" />
              </div>
              <div>
                <strong>06</strong>
                <span>Member Courses</span>
                <small>Across core tech tracks</small>
              </div>
            </div>

            <div className="studio-stat-card">
              <div className="studio-stat-icon studio-stat-icon--violet">
                <TrendingUp size={22} aria-hidden="true" />
              </div>
              <div>
                <strong>{avgProgress}%</strong>
                <span>Average Progress</span>
                <small>
                  {completedLessons} of {totalLessons} labs checked
                </small>
              </div>
            </div>

            <div className="studio-stat-card">
              <div className="studio-stat-icon studio-stat-icon--gold">
                <Award size={22} aria-hidden="true" />
              </div>
              <div>
                <strong>0{completedCerts}</strong>
                <span>Certificates Ready</span>
                <small>Unlocks at 80%+ progress</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Learning Workspace */}
      <section id="lms-workspace" className="section">
        <div className="container lms-workspace">
          {/* Free Starter Library */}
          <div>
            <div className="eyebrow">Free Courses</div>
            <h2 className="section-title">Start learning before you commit.</h2>
            <p className="section-desc" style={{ marginBlockStart: '0.55rem' }}>
              Selected free self-paced courses help learners experience DigitalEarn&rsquo;s
              structure and build early momentum toward memberships and internships.
            </p>

            <div className="lms-free-list">
              {FREE_COURSES.map((fc, index) => {
                const theme = FREE_THEMES[index % FREE_THEMES.length];
                return (
                  <article key={fc.id} className={`lms-free-card lms-free-card--${theme}`}>
                    <div className="lms-free-layout">
                      <div className="lms-free-icon">
                        <AppIcon name={fc.icon} size={24} />
                      </div>

                      <div className="lms-free-body">
                        <div className="lms-free-badge-row">
                          <span className="lms-free-pill">Free Access</span>
                        </div>
                        <h3>{fc.title}</h3>
                        <p>{fc.description}</p>
                        <div className="lms-free-meta">
                          <span>
                            <Clock size={13} aria-hidden="true" />
                            {fc.duration}
                          </span>
                          <span>
                            <BookOpen size={13} aria-hidden="true" />
                            {fc.lessonsCount} modules
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="btn btn-soft"
                        onClick={() => onStartFreeCourse(fc)}
                      >
                        <Play size={14} aria-hidden="true" />
                        <span>Start Free</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="lms-perks-card">
              <h3>What unlocks with a DigitalEarn membership</h3>
              <ul className="lms-perks-list">
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Full self-paced course library</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Hands-on labs &amp; assignments</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Selected live mentor sessions</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Completion records &amp; certificates</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Interactive Student Dashboard */}
          <div className="lms-studio-panel">
            <div className="lms-studio-head">
              <div>
                <span className="lms-studio-head-kicker">
                  <Sparkles size={12} aria-hidden="true" />
                  Interactive Preview
                </span>
                <h2>Student Dashboard</h2>
                <p>Check off lessons below to watch progress update live.</p>
              </div>

              <div className="lms-ring-wrap">
                <div
                  className="lms-ring"
                  style={{ ['--ring-pct' as string]: `${avgProgress}%` }}
                  aria-label={`Overall average progress ${avgProgress} percent`}
                >
                  <div className="lms-ring-inner">{avgProgress}%</div>
                </div>
              </div>
            </div>

            <div className="lms-studio-body">
              <div className="lms-filter-row">
                <div
                  className="lms-filter-chips"
                  role="group"
                  aria-label="Filter dashboard tracks by category"
                >
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className="lms-chip-btn"
                      aria-pressed={categoryFilter === cat}
                      onClick={() => setCategoryFilter(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <button type="button" className="lms-reset-btn" onClick={resetDemo}>
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              <div>
                {visibleCourses.map((course) => {
                  const isOpen = expandedId === course.id;
                  const isComplete = course.progress === 100;
                  return (
                    <div
                      key={course.id}
                      className={[
                        'lms-track-card',
                        isOpen ? 'is-open' : '',
                        isComplete ? 'is-complete' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      <button
                        type="button"
                        className="lms-track-trigger"
                        aria-expanded={isOpen}
                        aria-controls={`${course.id}-lessons`}
                        onClick={() => setExpandedId(isOpen ? '' : course.id)}
                      >
                        <div className="lms-track-head">
                          <div>
                            <div className="lms-track-meta">
                              <span>{course.category}</span>
                              {isComplete && (
                                <span className="lms-complete-pill">
                                  <Check size={11} strokeWidth={3} aria-hidden="true" />
                                  Done
                                </span>
                              )}
                            </div>
                            <span className="lms-track-title">{course.title}</span>
                          </div>

                          <span className="lms-track-pct">
                            <span>{course.progress}%</span>
                            {isOpen ? (
                              <ChevronUp size={16} aria-hidden="true" />
                            ) : (
                              <ChevronDown size={16} aria-hidden="true" />
                            )}
                          </span>
                        </div>

                        <div className="lms-track-bar">
                          <i style={{ inlineSize: `${course.progress}%` }} />
                        </div>
                      </button>

                      {isOpen && (
                        <div id={`${course.id}-lessons`} className="lms-track-lessons">
                          {course.lessons.map((lesson) => (
                            <label
                              key={lesson.id}
                              className={`lms-lesson-row${lesson.completed ? ' is-done' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={lesson.completed}
                                onChange={() => toggleLesson(course.id, lesson.id)}
                              />
                              <span>{lesson.title}</span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="lms-member-note" style={{ marginBlockStart: '1.15rem' }}>
                <strong>Member access:</strong> Subscribed learners unlock full program modules,
                guided assignments, mentor Q&amp;A, and internship materials.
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
              <div className="eyebrow eyebrow--light">Take The Next Step</div>
              <h2>Ready to unlock the full learning library?</h2>
              <p>
                Upgrade from starter courses to structured roadmaps, practical projects, and
                mentored internship preparation.
              </p>
            </div>
            <div className="studio-banner-actions">
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => navigateTo('/courses')}
              >
                Browse Courses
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
