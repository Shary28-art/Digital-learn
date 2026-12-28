import { useCallback, useEffect, useRef, useState } from 'react';
import { CoursePlayerDialog } from './components/CoursePlayerDialog';
import { EnrollDialog } from './components/EnrollDialog';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Toast } from './components/Toast';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { CareerPage } from './pages/CareerPage';
import { ContactPage } from './pages/ContactPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { CoursesPage } from './pages/CoursesPage';
import { HomePage } from './pages/HomePage';
import { InternshipsPage } from './pages/InternshipsPage';
import { LmsPage } from './pages/LmsPage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { AdminPage } from './pages/AdminPage';
import { SuperAdminPage } from './pages/SuperAdminPage';
import { getDemoSessionRole } from './utils/demoAuth';
import type { FreeCourse, RouteMatch } from './types';
import { navigateTo, parseHashRoute } from './utils/router';

export function App() {
  const [route, setRoute] = useState<RouteMatch>(() => parseHashRoute(window.location.hash));
  const [courseSearchSeed, setCourseSearchSeed] = useState('');
  const [enrollSubject, setEnrollSubject] = useState<string | null>(null);
  const [playerCourse, setPlayerCourse] = useState<FreeCourse | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3400);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const role = getDemoSessionRole();
    if (
      (route.page === 'admin' && role !== 'admin') ||
      (route.page === 'superadmin' && role !== 'super-admin')
    ) {
      navigateTo('/login');
    }
  }, [route.page]);

  function renderPage() {
    switch (route.page) {
      case 'home':
        return <HomePage onSelectDomain={(query) => setCourseSearchSeed(query)} />;
      case 'courses':
        return (
          <CoursesPage
            initialQuery={courseSearchSeed}
            onClearInitialQuery={() => setCourseSearchSeed('')}
          />
        );
      case 'course':
        return (
          <CourseDetailPage
            courseId={route.param}
            onEnroll={(subject) => setEnrollSubject(subject)}
          />
        );
      case 'programs':
        return <InternshipsPage onEnroll={(subject) => setEnrollSubject(subject)} />;
      case 'lms':
        return (
          <LmsPage
            onOpenEnroll={(subject) => setEnrollSubject(subject)}
            onStartFreeCourse={(course) => setPlayerCourse(course)}
          />
        );
      case 'internships':
        return <InternshipsPage />;
      case 'career':
        return <CareerPage />;
      case 'blog':
        return <BlogPage onNotify={showToast} />;
      case 'blogpost':
        return <BlogPostPage title={route.param} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage onNotify={showToast} />;
      case 'login':
        return <LoginPage onNotify={showToast} />;
      case 'admin':
        return getDemoSessionRole() === 'admin' ? (
          <AdminPage />
        ) : (
          <LoginPage onNotify={showToast} />
        );
      case 'superadmin':
        return getDemoSessionRole() === 'super-admin' ? (
          <SuperAdminPage />
        ) : (
          <LoginPage onNotify={showToast} />
        );
      default:
        return <NotFoundPage />;
    }
  }

  return (
    <>
      <a className="visually-hidden" href="#main-content">
        Skip to main content
      </a>
      {route.page !== 'superadmin' && route.page !== 'admin' && (
        <Navbar currentPage={route.page} />
      )}
      <main id="main-content">{renderPage()}</main>
      {route.page !== 'superadmin' && route.page !== 'admin' && <Footer />}

      <EnrollDialog
        open={enrollSubject !== null}
        subject={enrollSubject ?? ''}
        onClose={() => setEnrollSubject(null)}
        onSuccess={showToast}
      />
      <CoursePlayerDialog
        course={playerCourse}
        onClose={() => setPlayerCourse(null)}
      />
      <Toast message={toastMessage} />
    </>
  );
}
