export type DemoRole = 'admin' | 'super-admin';

const DEMO_ROLE_SESSION_KEY = 'digitalearn-demo-role';

export function startDemoSession(role: DemoRole): void {
  window.sessionStorage.setItem(DEMO_ROLE_SESSION_KEY, role);
}

export function getDemoSessionRole(): DemoRole | null {
  const role = window.sessionStorage.getItem(DEMO_ROLE_SESSION_KEY);
  return role === 'admin' || role === 'super-admin' ? role : null;
}

export function endDemoSession(): void {
  window.sessionStorage.removeItem(DEMO_ROLE_SESSION_KEY);
}
