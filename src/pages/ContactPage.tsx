import { useRef, useState } from 'react';
import { ArrowRight, Globe, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { COUNTRY_CODES } from '../data/countryCodes';
import { INTERNSHIP_DOMAINS } from '../data/siteData';

interface ContactPageProps {
  onNotify: (message: string) => void;
}

const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000';
const PROGRAM_OPTIONS = [
  'Technology Training',
  'Kids Training',
  'Annual Pack',
  'Global Internship',
  'Career Development',
  'Corporate Training',
  'Free LMS Courses',
] as const;
const INTEREST_OPTIONS = [
  ...PROGRAM_OPTIONS,
  ...INTERNSHIP_DOMAINS.map((domain) => domain.title),
];

export function ContactPage({ onNotify }: ContactPageProps) {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('India');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<string>(() => {
    const requestedProgram = new URLSearchParams(window.location.search).get('program');

    return (
      INTEREST_OPTIONS.find((option) => option === requestedProgram) ??
      PROGRAM_OPTIONS[0]
    );
  });
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const nextErrors: { name?: string; email?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);

      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();

      return;
    }

    setErrors({});
    setApiError('');
    setSubmitted(false);
    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          country: selectedCountry,
          phone: phone.trim(),
          program: interest,
          message: message.trim(),
        }),
      });

      // Server JSON na bheje (jaise 500 HTML page) to bhi crash na ho
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.message || 'Unable to submit your inquiry.');
      }

      setSubmitted(true);
      onNotify('Your inquiry has been submitted successfully!');

      setName('');
      setEmail('');
      setSelectedCountry('India');
      setPhone('');
      setInterest(PROGRAM_OPTIONS[0]);
      setMessage('');
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHero
        kicker="Contact & Enrollment"
        title="Let’s start your next chapter"
        description="Tell us whether you are exploring training, a subscription, an internship, career support or corporate skill development."
      />

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div className="detail-card">
            <div className="eyebrow">Enrollment / Inquiry</div>
            <h2>What are you looking to achieve?</h2>

            {submitted && (
              <div className="form-status" role="status">
                <strong> Done! </strong>
                Thank you! Your inquiry has been submitted successfully.
                Our team will connect with you shortly.
              </div>
            )}

            {apiError && (
              <div className="field-error" role="alert">
                {apiError}
              </div>
            )}

            <form className="form-stack" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="contact-name">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  value={name}
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'contact-name-err' : undefined}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                />
                {errors.name && (
                  <span id="contact-name-err" className="field-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="contact-email">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="you@example.com"
                  required
                  value={email}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'contact-email-err' : undefined}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                />
                {errors.email && (
                  <span id="contact-email-err" className="field-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="contact-phone">Contact Number</label>
                <div className="phone-input">
                  <select
                    id="contact-country-code"
                    name="countryCode"
                    aria-label="Country calling code"
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                  >
                    {COUNTRY_CODES.map(({ country, code }) => (
                      <option key={`${country}-${code}`} value={country}>
                        {country} ({code})
                      </option>
                    ))}
                  </select>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel-national"
                    inputMode="tel"
                    placeholder="Your mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-interest">Interested Program/Domain</label>
                <select
                  id="contact-interest"
                  name="interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                >
                  {INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Tell us about your goal"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="detail-card">
            <div className="eyebrow">Connect With Us</div>
            <h2>Digitalearn Solution</h2>
            <p>
              For students &amp; professionals: explore practical technology learning, internships
              and career support.
            </p>
            <p>For businesses: partner with us for corporate training and skill development.</p>

            <ul className="bullet-list" style={{ marginBlockStart: '1.5rem' }}>
              <li className="bullet-item">
                <span className="bullet-dot">
                  <Mail size={14} aria-hidden="true" />
                </span>
                <a href="mailto:hr@digitalearn.info">hr@digitalearn.info</a>
              </li>
              <li className="bullet-item">
                <span className="bullet-dot">
                  <Globe size={14} aria-hidden="true" />
                </span>
                <a href="https://digitalearn.info" target="_blank" rel="noopener noreferrer">
                  digitalearn.info
                </a>
              </li>
              <li className="bullet-item">
                <span className="bullet-dot">
                  <a
                    href="https://wa.me/917678444327"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open WhatsApp chat"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                  </a>
                </span>
                <a href="tel:+917678444327">+91 76784 44327</a>
              </li>
              <li className="bullet-item">
                <span className="bullet-dot">
                  <Instagram size={14} aria-hidden="true" />
                </span>
                <a
                  href="https://www.instagram.com/digitalearn_official"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Digitalearn_official
                </a>
              </li>
              <li className="bullet-item">
                <span className="bullet-dot">
                  <Linkedin size={14} aria-hidden="true" />
                </span>
                <a
                  href="https://www.linkedin.com/company/digitalearn-soluion/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Digitalearn Solution
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}