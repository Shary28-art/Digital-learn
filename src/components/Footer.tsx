import { MessageCircle } from 'lucide-react';
import { routeHref } from '../utils/router';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a className="brand brand--dark" href={routeHref('/home')}>
              <span className="brand-mark" aria-hidden="true">
                DE
              </span>
              <span className="brand-text">
                <strong>Digitalearn</strong>
                <small>Learn &bull; Practice &bull; Build &bull; Grow</small>
              </span>
            </a>
            <p className="footer-note">
              Empowering individuals and businesses through technology, practical learning,
              career development and opportunities.
            </p>
          </div>

          <div>
            <h4>Training</h4>
            <div className="footer-links">
              <a href={routeHref('/course/0')}>Cyber Security</a>
              <a href={routeHref('/course/1')}>Cloud Computing</a>
              <a href={routeHref('/course/2')}>Data Science</a>
              <a href={routeHref('/course/3')}>AI / ML</a>
              <a href={routeHref('/course/4')}>Software / Tech</a>
            </div>
          </div>

          <div>
            <h4>Programs</h4>
            <div className="footer-links">
              <a href={routeHref('/programs')}>Kids Training</a>
              <a href={routeHref('/programs')}>Annual Pack</a>
              <a href={routeHref('/internships')}>Global Internship</a>
              <a href={routeHref('/lms')}>Free LMS Courses</a>
              <a href={routeHref('/career')}>Career Support</a>
            </div>
          </div>

          <div>
            <h4>Connect</h4>
            <div className="footer-links">
              <a href="https://digitalearn.info" target="_blank" rel="noopener noreferrer">
                digitalearn.info
              </a>
              <a href="mailto:hr@digitalearn.info">hr@digitalearn.info</a>
              <a href="tel:+917678444327">+91 76784 44327</a>
              <a
                href="https://wa.me/917678444327"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open WhatsApp chat"
                title="Open WhatsApp chat"
              >
                <MessageCircle size={16} aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/digitalearn_official"
                target="_blank"
                rel="noopener noreferrer"
              >
                Digitalearn_official
              </a>
              <a
                href="https://www.linkedin.com/company/digitalearn-soluion/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Digitalearn Solution
              </a>
              <a href={routeHref('/contact')}>Contact &amp; Enrollment</a>
            </div>
          </div>
        </div>

        <div className="footer-copy">
          &copy; 2026 DigitalEarn Solution &bull; Prototype for presentation &bull; Website
          development is intentionally excluded from DigitalEarn services and remains under
          LeadHut.
        </div>
      </div>
    </footer>
  );
}
