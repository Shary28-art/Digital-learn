import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Clock,
  FolderKanban,
  Layers,
} from 'lucide-react';
import { CourseCard } from '../components/CourseCard';
import { AppIcon } from '../components/Icon';
import { COURSES } from '../data/siteData';
import { navigateTo } from '../utils/router';

interface CourseDetailPageProps {
  courseId?: string;
  onEnroll: (subject: string) => void;
}

export function CourseDetailPage({ courseId, onEnroll }: CourseDetailPageProps) {
  const course = COURSES.find((c) => c.id === courseId || c.slug === courseId) ?? COURSES[0];
  const relatedCourses = COURSES.filter((c) => c.id !== course.id).slice(0, 3);

  const heroTheme =
    course.theme === 'teal'
      ? 'studio-hero--mint'
      : course.theme === 'amber'
        ? 'studio-hero--amber'
        : course.theme === 'indigo'
          ? 'studio-hero--indigo'
          : '';

  return (
    <>
      {/* Theme-Matched Aurora Course Hero */}
      <section className={`studio-hero ${heroTheme}`}>
        <div className="container studio-hero-inner">
          <button
            type="button"
            className="btn btn-ghost-dark"
            style={{ marginBlockEnd: '1.35rem', minBlockSize: '38px', padding: '0.45rem 0.9rem' }}
            onClick={() => navigateTo('/courses')}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>All Courses</span>
          </button>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '1.5rem',
            }}
          >
            <div style={{ maxInlineSize: '740px' }}>
              <div className="studio-pill">
                <AppIcon name={course.icon} size={13} />
                Technology Training
              </div>
              <h1>{course.title}</h1>
              <p className="studio-hero-lead">{course.summary}</p>
              <div className="studio-hero-proof">
                <span className="studio-hero-proof-item">
                  <Layers size={15} aria-hidden="true" />
                  {course.level}
                </span>
                <span className="studio-hero-proof-item">
                  <Clock size={15} aria-hidden="true" />
                  {course.duration}
                </span>
                <span className="studio-hero-proof-item">
                  <FolderKanban size={15} aria-hidden="true" />
                  {course.projectsCount} projects
                </span>
              </div>
            </div>

            <button
              type="button"
              className="btn studio-btn-gold"
              onClick={() => onEnroll(course.title)}
            >
              <span>Enroll Now</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Overlapping Overview + Sticky Track Snapshot */}
      <section className="section" style={{ paddingBlockStart: 0 }}>
        <div className="container course-detail-grid">
          <div className="course-detail-card">
            <div className="eyebrow">Program Overview</div>
            <h2>{course.title}</h2>
            <p>{course.overview}</p>
            <p>
              This prototype course page is structured for a future full course catalog, with
              curriculum, mentor details, schedule, projects and enrollment connected to the
              backend.
            </p>

            <div className="course-gains-box">
              <h3>What you will gain</h3>
              <ul className="bullet-list" style={{ marginBlockStart: 0 }}>
                {course.outcomes.map((item) => (
                  <li key={item} className="bullet-item">
                    <span className="bullet-dot">
                      <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <h3>Sample Curriculum Roadmap</h3>
            <ul className="syllabus-roadmap">
              {course.syllabus.map((mod, idx) => (
                <li key={mod.id} className="syllabus-step">
                  <span className="syllabus-step-left">
                    <span className="syllabus-num">0{idx + 1}</span>
                    <span className="syllabus-step-title">{mod.title}</span>
                  </span>
                  <span className="syllabus-duration">{mod.duration}</span>
                </li>
              ))}
            </ul>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.65rem',
                marginBlockStart: '2rem',
                paddingBlockStart: '1.5rem',
                borderBlockStart: '1px solid var(--de-border)',
              }}
            >
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onEnroll(course.title)}
              >
                <span>Enroll Now</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigateTo('/contact')}
              >
                Ask a Question
              </button>
            </div>
          </div>

          <aside className="course-snapshot-card">
            <div className="course-snapshot-head">
              <div className="eyebrow eyebrow--light">Quick Summary</div>
              <h3>Track Snapshot</h3>
            </div>

            <div className="course-snapshot-body">
              <div className="snapshot-row">
                <span>
                  <Layers size={15} aria-hidden="true" />
                  Level
                </span>
                <strong>{course.level}</strong>
              </div>
              <div className="snapshot-row">
                <span>
                  <Clock size={15} aria-hidden="true" />
                  Duration
                </span>
                <strong>{course.duration}</strong>
              </div>
              <div className="snapshot-row">
                <span>
                  <FolderKanban size={15} aria-hidden="true" />
                  Deliverables
                </span>
                <strong>{course.projectsCount} projects</strong>
              </div>
              <div className="snapshot-row" style={{ borderBlockEnd: 0 }}>
                <span>
                  <Award size={15} aria-hidden="true" />
                  Outcome
                </span>
                <strong>Certificate</strong>
              </div>

              <div className="meta-row" style={{ marginBlockStart: '0.9rem' }}>
                {course.tags.map((tag) => (
                  <span key={tag} className="meta-chip">
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="btn studio-btn-gold btn-full"
                style={{ marginBlockStart: '1.25rem' }}
                onClick={() => onEnroll(course.title)}
              >
                <span>Reserve Demo Seat</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-outline btn-full"
                style={{ marginBlockStart: '0.6rem' }}
                onClick={() => navigateTo('/programs')}
              >
                Compare Programs
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Tracks */}
      <section className="section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Keep Exploring</div>
              <h2 className="section-title">Other technology tracks</h2>
            </div>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigateTo('/courses')}
            >
              <span>All Courses</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
          <div className="course-grid">
            {relatedCourses.map((rel) => (
              <CourseCard key={rel.id} course={rel} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
