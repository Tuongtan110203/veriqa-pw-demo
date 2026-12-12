const DAY_MS = 24 * 60 * 60 * 1000;

/** "Keep me signed in" keeps the session cookie for 30 days, otherwise 24 hours. */
export function sessionMaxAgeMs(keepSignedIn: boolean): number {
  return keepSignedIn ? 30 * DAY_MS : DAY_MS;
}
