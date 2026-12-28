import { ArrowRight, Clock, FolderKanban } from 'lucide-react';
import type { Course } from '../types';
import { navigateTo } from '../utils/router';
import { AppIcon } from './Icon';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="course-card">
      <div className={`course-cover cover--${course.theme}`}>
        <div className="course-cover-icon">
          <AppIcon name={course.icon} size={24} />
        </div>
        <span className="course-level-badge">{course.level}</span>
      </div>
      <div className="course-body">
        <h3>{course.title}</h3>
        <p>{course.summary}</p>
        <div className="meta-row">
          {course.tags.map((tag) => (
            <span key={tag} className="meta-chip">
              {tag}
            </span>
          ))}
        </div>
        <div className="course-footer">
          <span className="course-footer-stats">
            <span className="course-footer-stat">
              <Clock size={14} aria-hidden="true" />
              {course.duration}
            </span>
            <span className="course-footer-stat">
              <FolderKanban size={14} aria-hidden="true" />
              {course.projectsCount} projects
            </span>
          </span>
        </div>
        <button
          type="button"
          className="btn btn-soft btn-full"
          style={{ marginBlockStart: '0.85rem' }}
          onClick={() => navigateTo(`/course/${course.id}`)}
        >
          <span>View Course</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
