import { useRef, useState } from 'react';
import { ArrowRight, Globe, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { COUNTRY_CODES } from '../data/countryCodes';
import { INTERNSHIP_DOMAINS } from '../data/siteData';

interface ContactPageProps {
  onNotify: (message: string) => void;
}

const TRAINING_OPTIONS = [
  'Technology Training',
  'Kids Training',
  'Annual Pack',
  'Global Internship',
  'Career Development',
  'Corporate Training',
  'Free LMS Courses',
] as const;

export function ContactPage({ onNotify }: ContactPageProps) {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('India');
  const [phone, setPhone] = useState('');
  const [trainingInterest, setTrainingInterest] = useState<string>(TRAINING_OPTIONS[0]);
  const [domainInterest, setDomainInterest] = useState<string>(
    INTERNSHIP_DOMAINS[0]?.title ?? '',
  );
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
    setSubmitted(true);
    onNotify(
      `Demo inquiry submitted for ${trainingInterest} in ${domainInterest}.`,
    );
    setName('');
    setEmail('');
    setSelectedCountry('India');
    setPhone('');
    setMessage('');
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
              <div className="form-status" role="status" style={{ marginBlockStart: '0.85rem' }}>
                Thank you! Your demo inquiry has been recorded. Our team will connect shortly in
                the live version.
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
                <label htmlFor="contact-training">Interested Training</label>
                <select
                  id="contact-training"
                  name="training"
                  value={trainingInterest}
                  onChange={(e) => setTrainingInterest(e.target.value)}
                >
                  {TRAINING_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="contact-domain">Interested Domain</label>
                <select
                  id="contact-domain"
                  name="domain"
                  value={domainInterest}
                  onChange={(e) => setDomainInterest(e.target.value)}
                >
                  {INTERNSHIP_DOMAINS.map((domain) => (
                    <option key={domain.title} value={domain.title}>
                      {domain.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us about your goal"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary">
                <span>Send Inquiry</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="detail-card">
            <div className="eyebrow">Connect With Us</div>
            <h2>DigitalEarn Solution</h2>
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
                <span>digitalearn.info</span>
              </li>
              <li className="bullet-item">
                <span className="bullet-dot">
                  <MessageCircle size={14} aria-hidden="true" />
                </span>
                <span>WhatsApp / Phone &mdash; add final business number</span>
              </li>
              <li className="bullet-item">
                <span className="bullet-dot">
                  <Instagram size={14} aria-hidden="true" />
                </span>
                <span>Instagram: Digitalearn_official</span>
              </li>
              <li className="bullet-item">
                <span className="bullet-dot">
                  <Linkedin size={14} aria-hidden="true" />
                </span>
                <span>LinkedIn &mdash; add final profile URL</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
