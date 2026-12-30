import { useEffect, useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';
import type { RouteMatch } from '../types';
import { navigateTo, routeHref } from '../utils/router';

interface NavbarProps {
  currentPage: RouteMatch['page'];
}

function isRouteActive(currentPage: RouteMatch['page'], routeKey: string): boolean {
  if (routeKey === 'courses' && currentPage === 'course') return true;
  if (routeKey === 'blog' && currentPage === 'blogpost') return true;
  return currentPage === routeKey;
}

export function Navbar({ currentPage }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPage]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <div className="announce-bar">
        <div className="container announce-inner">
          <span className="announce-badge">
            <span className="pulse-dot" aria-hidden="true" />
            Career-focused learning ecosystem
          </span>
          <span>Students &bull; Professionals &bull; Businesses</span>
        </div>
      </div>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a className="brand" href={routeHref('/home')} aria-label="Digitalearn Home">
            <span className="brand-mark" aria-hidden="true">
              DE
            </span>
            <span className="brand-text">
              <strong>Digitalearn</strong>
              <small>Learn &bull; Practice &bull; Build &bull; Grow</small>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            <ul className="site-menu">
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(currentPage, item.routeKey);
                return (
                  <li key={item.path}>
                    <a
                      href={routeHref(item.path)}
                      aria-current={active ? 'page' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => navigateTo('/login')}
            >
              Login
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigateTo('/contact')}
            >
              Get Started
            </button>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            <span>Menu</span>
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-nav-drawer" className="mobile-drawer">
            <nav aria-label="Mobile navigation">
              <ul>
                {NAV_ITEMS.map((item) => {
                  const active = isRouteActive(currentPage, item.routeKey);
                  return (
                    <li key={item.path}>
                      <a
                        href={routeHref(item.path)}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span>{item.label}</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mobile-drawer-actions">
                <button
                  type="button"
                  className="btn btn-soft"
                  onClick={() => {
                    setMenuOpen(false);
                    navigateTo('/login');
                  }}
                >
                  Login
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setMenuOpen(false);
                    navigateTo('/contact');
                  }}
                >
                  Get Started
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
