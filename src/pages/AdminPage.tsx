import { useState } from 'react';
import { LogOut, Save } from 'lucide-react';
import type { Course } from '../types';
import { SITE_CONTENT, SITE_CONTENT_DEFAULTS } from '../data/siteData';
import { endDemoSession } from '../utils/demoAuth';
import { saveSiteContent } from '../utils/siteContentStorage';
import { navigateTo } from '../utils/router';

type EditableCourse = Pick<Course, 'id' | 'title' | 'duration' | 'summary' | 'overview'>;

function getEditableCourses(): EditableCourse[] {
  return SITE_CONTENT.COURSES.map(({ id, title, duration, summary, overview }) => ({
    id,
    title,
    duration,
    summary,
    overview,
  }));
}

export function AdminPage() {
  const [courses, setCourses] = useState(getEditableCourses);
  const [selectedCourseId, setSelectedCourseId] = useState(
    () => SITE_CONTENT.COURSES[0]?.id ?? '',
  );
  const [error, setError] = useState<string | null>(null);
  const selectedCourse = courses.find((course) => course.id === selectedCourseId);

  function updateSelectedCourse(field: keyof EditableCourse, value: string) {
    setCourses((currentCourses) =>
      currentCourses.map((course) =>
        course.id === selectedCourseId ? { ...course, [field]: value } : course,
      ),
    );
    setError(null);
  }

  function saveChanges() {
    if (
      courses.some(
        (course) =>
          !course.title.trim() ||
          !course.duration.trim() ||
          !course.summary.trim() ||
          !course.overview.trim(),
      )
    ) {
      setError('Course title, duration, summary and overview cannot be empty.');
      return;
    }

    const editedCourses = SITE_CONTENT.COURSES.map((course) => {
      const editedCourse = courses.find((item) => item.id === course.id);
      return editedCourse
        ? {
            ...course,
            title: editedCourse.title.trim(),
            duration: editedCourse.duration.trim(),
            summary: editedCourse.summary.trim(),
            overview: editedCourse.overview.trim(),
          }
        : course;
    });

    try {
      saveSiteContent(
        { ...SITE_CONTENT, COURSES: editedCourses },
        SITE_CONTENT_DEFAULTS,
      );
      window.location.reload();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Could not save course changes. Please try again.',
      );
    }
  }

  function logOut() {
    endDemoSession();
    navigateTo('/login');
  }

  return (
    <section className="section">
      <div className="container">
        <div className="detail-card" style={{ maxInlineSize: '840px', marginInline: 'auto' }}>
          <div className="section-head">
            <div>
              <div className="eyebrow">Limited content management</div>
              <h1 className="section-title">Admin Dashboard</h1>
            </div>
            <button type="button" className="btn btn-outline" onClick={logOut}>
              <LogOut size={16} aria-hidden="true" />
              Sign Out
            </button>
          </div>

          <p>
            Edit course titles, duration, summaries and overviews. Program prices, course
            structure, blog content and other site settings are reserved for Super Admin.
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
            Demo only: role checks and saved edits are stored in this browser. This is not secure
            authentication and does not publish changes to other visitors.
          </div>

          {selectedCourse ? (
            <div className="form-stack">
              <div className="field">
                <label htmlFor="admin-course">Course</label>
                <select
                  id="admin-course"
                  value={selectedCourseId}
                  onChange={(event) => setSelectedCourseId(event.target.value)}
                >
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="admin-course-title">Course title</label>
                <input
                  id="admin-course-title"
                  value={selectedCourse.title}
                  onChange={(event) => updateSelectedCourse('title', event.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="admin-course-duration">Duration</label>
                <input
                  id="admin-course-duration"
                  value={selectedCourse.duration}
                  onChange={(event) => updateSelectedCourse('duration', event.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="admin-course-summary">Summary</label>
                <textarea
                  id="admin-course-summary"
                  rows={3}
                  value={selectedCourse.summary}
                  onChange={(event) => updateSelectedCourse('summary', event.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="admin-course-overview">Overview</label>
                <textarea
                  id="admin-course-overview"
                  rows={5}
                  value={selectedCourse.overview}
                  onChange={(event) => updateSelectedCourse('overview', event.target.value)}
                />
              </div>

              {error && (
                <div className="field-error" role="alert">
                  {error}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <button type="button" className="btn btn-primary" onClick={saveChanges}>
                  <Save size={16} aria-hidden="true" />
                  Save Course Changes
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => navigateTo('/courses')}
                >
                  View Courses
                </button>
              </div>
            </div>
          ) : (
            <div className="field-error" role="alert">
              No editable courses are available.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
