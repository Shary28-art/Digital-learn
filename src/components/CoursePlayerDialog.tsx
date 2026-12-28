import { useEffect, useRef, useState } from 'react';
import { Clock, PlayCircle, X } from 'lucide-react';
import type { FreeCourse } from '../types';

interface CoursePlayerDialogProps {
  course: FreeCourse | null;
  onClose: () => void;
}

export function CoursePlayerDialog({ course, onClose }: CoursePlayerDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (course && !dialog.open) {
      setCompletedIds(course.modules[0] ? [course.modules[0].id] : []);
      dialog.showModal();
    } else if (!course && dialog.open) {
      dialog.close();
    }
  }, [course]);

  const progress =
    course && course.modules.length > 0
      ? Math.round((completedIds.length / course.modules.length) * 100)
      : 0;

  function toggleModule(id: string) {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <dialog
      ref={dialogRef}
      className="de-dialog"
      aria-labelledby="player-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {course && (
        <>
          <div className="dialog-head">
            <div>
              <div className="eyebrow">Free Self-Paced Preview</div>
              <h2 id="player-dialog-title">{course.title}</h2>
            </div>
            <button
              type="button"
              className="dialog-close"
              aria-label="Close course player"
              onClick={onClose}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="dialog-body">
            <div
              style={{
                borderRadius: '14px',
                padding: '1.75rem 1.25rem',
                background: 'linear-gradient(135deg, var(--de-navy-900), var(--de-cobalt-600))',
                color: '#fff',
                textAlign: 'center',
              }}
            >
              <PlayCircle size={40} style={{ marginInline: 'auto' }} aria-hidden="true" />
              <div style={{ fontWeight: 700, marginBlockStart: '0.6rem' }}>
                Interactive Lesson Preview
              </div>
              <div style={{ fontSize: '0.8rem', opacity: 0.85, marginBlockStart: '0.2rem' }}>
                {course.lessonsCount} modules &bull; {course.duration} total
              </div>
            </div>

            <div style={{ marginBlockStart: '1.25rem' }}>
              <div className="course-progress-head">
                <span>Your Preview Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="progress-bar">
                <i style={{ inlineSize: `${progress}%` }} />
              </div>
            </div>

            <div className="lesson-checklist" style={{ marginBlockStart: '1rem', borderBlockStart: 0 }}>
              {course.modules.map((mod) => {
                const done = completedIds.includes(mod.id);
                return (
                  <label
                    key={mod.id}
                    className={`lesson-check${done ? ' is-done' : ''}`}
                    style={{
                      justifyContent: 'space-between',
                      padding: '0.65rem 0.8rem',
                      border: '1px solid var(--de-border)',
                      borderRadius: '10px',
                      background: done ? 'var(--de-mint-100)' : 'var(--de-surface-soft)',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => toggleModule(mod.id)}
                      />
                      <span>{mod.title}</span>
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontSize: '0.72rem',
                        color: 'var(--de-ink-muted)',
                        textDecoration: 'none',
                      }}
                    >
                      <Clock size={12} aria-hidden="true" />
                      {mod.duration}
                    </span>
                  </label>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBlockStart: '1.25rem' }}>
              <button type="button" className="btn btn-primary" onClick={onClose}>
                Close Preview
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
