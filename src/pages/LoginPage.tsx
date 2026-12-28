import { useRef, useState } from 'react';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { startDemoSession } from '../utils/demoAuth';
import { navigateTo } from '../utils/router';

type LoginRole = 'student' | 'admin' | 'super-admin';

const LOGIN_ROLES: readonly { value: LoginRole; label: string }[] = [
  { value: 'student', label: 'Student' },
  { value: 'admin', label: 'Admin' },
  { value: 'super-admin', label: 'Super Admin' },
];

interface LoginPageProps {
  onNotify: (message: string) => void;
}

export function LoginPage({ onNotify }: LoginPageProps) {
  const emailRef = useRef<HTMLInputElement>(null);
  const roleRef = useRef<HTMLSelectElement>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<LoginRole | ''>('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!role) {
      setError('Please select whether you are signing in as a student, admin or super admin.');
      roleRef.current?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      emailRef.current?.focus();
      return;
    }
    if (role === 'student' && password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (
      (role === 'admin' && password !== '456') ||
      (role === 'super-admin' && password !== '123')
    ) {
      setError('Admin sign-in failed. Check your credentials.');
      return;
    }
    setError(null);
    const roleLabel = LOGIN_ROLES.find((option) => option.value === role)?.label;
    if (role === 'admin' || role === 'super-admin') {
      startDemoSession(role);
      onNotify(`Demo sign-in successful as ${roleLabel}. Opening your dashboard.`);
      navigateTo(role === 'admin' ? '/admin' : '/super-admin');
      return;
    }
    onNotify(`Demo sign-in successful as ${roleLabel}. Opening your LMS dashboard.`);
    navigateTo('/lms');
  }

  return (
    <section className="section">
      <div className="container">
        <div
          className="detail-card"
          style={{ maxInlineSize: '460px', marginInline: 'auto', marginBlock: '1.25rem' }}
        >
          <div className="eyebrow">DigitalEarn LMS</div>
          <h2>Welcome back.</h2>
          <p>Sign in to access your courses, progress, certificates and subscribed programs.</p>

          <form className="form-stack" onSubmit={handleSubmit} noValidate>
            {error && (
              <div
                className="field-error"
                role="alert"
                style={{
                  background: 'var(--de-danger-bg)',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '10px',
                }}
              >
                {error}
              </div>
            )}

            <div className="field">
              <label htmlFor="login-role">Sign in as</label>
              <select
                ref={roleRef}
                id="login-role"
                name="role"
                required
                value={role}
                onChange={(e) => {
                  const selectedRole = LOGIN_ROLES.find(
                    (option) => option.value === e.target.value,
                  );
                  setRole(selectedRole?.value ?? '');
                  if (error) setError(null);
                }}
              >
                <option value="">Choose your account type</option>
                {LOGIN_ROLES.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <span className="field-hint">
                This demo does not provide secure account authentication.
              </span>
            </div>

            <div className="field">
              <label htmlFor="login-email">Email</label>
              <input
                ref={emailRef}
                id="login-email"
                name="email"
                type="email"
                autoComplete="username"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
              />
            </div>

            <div className="field">
              <label htmlFor="login-password">Password</label>
              <div className="password-wrap">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  minLength={role === 'student' ? 6 : undefined}
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                />
                <button
                  type="button"
                  className="password-toggle"
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
              <span className="field-hint">
                {role === 'student'
                  ? 'Student demo sign-in accepts any password with at least 6 characters.'
                  : role
                    ? 'Enter your admin credentials.'
                    : 'Choose an account type to see its demo password requirement.'}
              </span>
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              <span>Sign In</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>

          <button
            type="button"
            className="btn btn-outline btn-full"
            style={{ marginBlockStart: '0.7rem' }}
            onClick={() => navigateTo('/lms')}
          >
            Explore Free Learning
          </button>
        </div>
      </div>
    </section>
  );
}
