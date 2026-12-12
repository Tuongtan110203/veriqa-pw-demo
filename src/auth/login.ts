/** Rules of the login form, kept in one place so the app and its tests agree. */

export const MAX_FAILED_ATTEMPTS = 5; // the 5th consecutive failure locks the account
export const LOCKOUT_MINUTES = 15;

/** Emails are compared without case and without stray spaces. */
export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

/** Locked after MAX_FAILED_ATTEMPTS failures, until LOCKOUT_MINUTES have passed since the last one. */
export function isLockedOut(failures: number, lastFailureAt: Date, now: Date = new Date()): boolean {
  if (failures < MAX_FAILED_ATTEMPTS) return false;
  const elapsedMs = now.getTime() - lastFailureAt.getTime();
  return elapsedMs < LOCKOUT_MINUTES * 60_000;
}

/** Only same-site paths are followed after signing in; anything else goes to the dashboard. */
export function safeNextPath(next: string | null): string {
  if (!next || !next.startsWith('/') || next.startsWith('//')) return '/dashboard';
  return next;
}
