import type { RouteMatch } from '../types';

export function parseHashRoute(hash: string): RouteMatch {
  const raw = hash.replace(/^#/, '') || '/home';
  const parts = raw.split('/').filter(Boolean);
  const key = (parts[0] ?? 'home').toLowerCase();

  switch (key) {
    case 'home':
      return { page: 'home' };
    case 'courses':
      return { page: 'courses' };
    case 'course':
      return { page: 'course', param: parts[1] };
    case 'programs':
      return { page: 'programs' };
    case 'lms':
      return { page: 'lms' };
    case 'internships':
      return { page: 'internships' };
    case 'career':
      return { page: 'career' };
    case 'blog':
      return { page: 'blog' };
    case 'blogpost':
      return {
        page: 'blogpost',
        param: parts.length > 1 ? decodeURIComponent(parts.slice(1).join('/')) : undefined,
      };
    case 'about':
      return { page: 'about' };
    case 'contact':
      return { page: 'contact' };
    case 'login':
      return { page: 'login' };
    case 'admin':
      return { page: 'admin' };
    case 'super-admin':
      return { page: 'superadmin' };
    default:
      return { page: 'notfound' };
  }
}

export function navigateTo(path: string): void {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (window.location.hash === `#${normalized}`) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = `#${normalized}`;
}

export function routeHref(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `#${normalized}`;
}
