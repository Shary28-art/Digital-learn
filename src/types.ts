export type IconName =
  | 'shield'
  | 'cloud'
  | 'chart'
  | 'cpu'
  | 'code'
  | 'settings'
  | 'target'
  | 'rocket'
  | 'compass'
  | 'graduation'
  | 'trending'
  | 'megaphone'
  | 'lock'
  | 'terminal'
  | 'briefcase'
  | 'users'
  | 'award'
  | 'check'
  | 'file'
  | 'linkedin'
  | 'sparkles';

export type CourseTheme = 'cobalt' | 'teal' | 'amber' | 'indigo';

export type CourseLevel =
  | 'Beginner → Advanced'
  | 'Beginner → Intermediate'
  | 'Intermediate';

export interface CourseModule {
  id: string;
  title: string;
  duration: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  icon: IconName;
  theme: CourseTheme;
  level: CourseLevel;
  duration: string;
  projectsCount: number;
  summary: string;
  overview: string;
  tags: readonly string[];
  outcomes: readonly string[];
  syllabus: readonly CourseModule[];
}

export interface BlogPost {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  theme: 'cobalt' | 'teal' | 'amber';
  readTime: string;
  date: string;
  paragraphs: readonly string[];
  focusPoints: readonly string[];
}

export interface SubscriptionProgram {
  id: string;
  badge: string;
  name: string;
  subtitle: string;
  audience: string;
  description: string;
  price: string;
  cadence: string;
  priceNote: string;
  icon: IconName;
  theme: 'cobalt' | 'teal' | 'violet';
  featured?: boolean;
  ctaLabel: string;
  ctaRoute?: string;
  features: readonly string[];
}

export interface ProgramFaq {
  id: string;
  question: string;
  answer: string;
}

export interface ProgramStep {
  step: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface LmsCourseProgress {
  id: string;
  title: string;
  category: string;
  progress: number;
  lessons: readonly { id: string; title: string; completed: boolean }[];
}

export interface FreeCourse {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  duration: string;
  lessonsCount: number;
  softCard?: boolean;
  modules: readonly { id: string; title: string; duration: string }[];
}

export interface Testimonial {
  id: string;
  initials: string;
  name: string;
  role: string;
  quote: string;
  highlight: string;
}

export interface ProjectStory {
  title: string;
  domain: string;
  icon: IconName;
  summary: string;
}

export interface ImpactStat {
  value: string;
  label: string;
  detail: string;
}

export interface GalleryItem {
  image: string;
  label: string;
  alt: string;
}

export interface NavItem {
  label: string;
  path: string;
  routeKey: string;
}

export interface RouteMatch {
  page:
    | 'home'
    | 'courses'
    | 'course'
    | 'programs'
    | 'lms'
    | 'internships'
    | 'career'
    | 'blog'
    | 'blogpost'
    | 'about'
    | 'contact'
    | 'login'
    | 'admin'
    | 'superadmin'
    | 'notfound';
  param?: string;
}
