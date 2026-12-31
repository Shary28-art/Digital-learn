import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { COUNTRY_CODES } from '../data/countryCodes';
import { COURSES } from '../data/siteData';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000';

interface EnrollDialogProps {
  open: boolean;
  subject: string;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export function EnrollDialog({ open, subject, onClose, onSuccess }: EnrollDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('India');
  const [phone, setPhone] = useState('');
  const [interestedProgram, setInterestedProgram] = useState('');
  const [goal, setGoal] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const isKidsTraining = subject === 'Kids Training';
  const showPhoneField = isKidsTraining || subject === 'Annual Pack';
  const showTrainingField = showPhoneField;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setSubmitted(false);
      setErrors({});
      setApiError('');
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const nextErrors: { name?: string; email?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);

      if (nextErrors.name) nameRef.current?.focus();
      else emailRef.current?.focus();

      return;
    }

    setErrors({});
    setApiError('');
    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/enroll`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          subject,
          name: name.trim(),
          email: email.trim(),
          country: selectedCountry,
          phone: showPhoneField ? phone.trim() : '',
          interestedProgram: showTrainingField ? interestedProgram : '',
          goal: goal.trim(),
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.message || 'Form save nahi hua, dobara try karein.');
      }

      setSubmitted(true);
      onSuccess(`Enrollment request received for ${subject}.`);

      setName('');
      setEmail('');
      setSelectedCountry('India');
      setPhone('');
      setInterestedProgram('');
      setGoal('');
    } catch (error) {
      console.error('Enrollment API error:', error);
      setApiError(
        error instanceof Error ? error.message : 'Form save nahi hua, dobara try karein.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="dialog"
      aria-labelledby="enroll-dialog-title"
      onClose={onClose}
    >
      <div className="dialog-head">
        <div>
          <div className="eyebrow">DigitalEarn Enrollment</div>
          <h2 id="enroll-dialog-title">{subject}</h2>
        </div>
        <button
          type="button"
          className="dialog-close"
          aria-label="Close enrollment dialog"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="dialog-body">
        {submitted ? (
          <div style={{ textAlign: 'center', paddingBlock: '1rem' }}>
            <CheckCircle2
              size={44}
              style={{ color: 'var(--de-mint-600)', marginInline: 'auto' }}
              aria-hidden="true"
            />
            <h3 style={{ marginBlockStart: '0.85rem', color: 'var(--de-navy-900)' }}>
              You&rsquo;re on the list!
            </h3>
            <p
              style={{
                marginBlockStart: '0.45rem',
                fontSize: '0.9rem',
                color: 'var(--de-ink-muted)',
              }}
            >
              Our team will reach out with schedule and onboarding details for{' '}
              <strong>{subject}</strong>.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              style={{ marginBlockStart: '1.35rem' }}
              onClick={onClose}
            >
              Done
            </button>
          </div>
        ) : (
          <form
            className="form-stack"
            style={{ marginBlockStart: 0 }}
            onSubmit={handleSubmit}
            noValidate
          >
            <p style={{ fontSize: '0.88rem', color: 'var(--de-ink-muted)' }}>
              Share your details to reserve an enrollment seat for <strong>{subject}</strong>.
            </p>

            {apiError && (
              <div className="field-error" role="alert">
                {apiError}
              </div>
            )}

            <div className="field">
              <label htmlFor="enroll-name">
                Full name <span aria-hidden="true">*</span>
              </label>
              <input
                ref={nameRef}
                id="enroll-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={100}
                required
                value={name}
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? 'enroll-name-err' : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
              />
              {errors.name && (
                <span id="enroll-name-err" className="field-error" role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="field">
              <label htmlFor="enroll-email">
                Email address <span aria-hidden="true">*</span>
              </label>
              <input
                ref={emailRef}
                id="enroll-email"
                name="email"
                type="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={150}
                required
                value={email}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'enroll-email-err' : undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
              />
              {errors.email && (
                <span id="enroll-email-err" className="field-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            {showPhoneField && (
              <div className="field">
                <label htmlFor="enroll-phone">Contact number</label>
                <div className="phone-input">
                  <select
                    id="enroll-country-code"
                    name="country"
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
                    id="enroll-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel-national"
                    inputMode="tel"
                    maxLength={20}
                    placeholder="Your mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
            )}

            {showTrainingField && (
              <div className="field">
                <label htmlFor="enroll-program">
                  {isKidsTraining ? 'Interested program' : 'Interested domain'}
                </label>
                <select
                  id="enroll-program"
                  name="interestedProgram"
                  value={interestedProgram}
                  onChange={(e) => setInterestedProgram(e.target.value)}
                >
                  <option value="">
                    {isKidsTraining ? 'Select a program' : 'Select a domain'}
                  </option>
                  {COURSES.map((course) => (
                    <option key={course.id} value={course.title}>
                      {course.title}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>
            )}

            <div className="field">
              <label htmlFor="enroll-goal">Learning goal (optional)</label>
              <textarea
                id="enroll-goal"
                name="goal"
                maxLength={1000}
                placeholder="Tell us what you want to build or achieve"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Submitting...' : <>Confirm Interest &rarr;</>}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}