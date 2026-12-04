export const CONSENT_KEY = "sfl-consent";
export const CONSENT_EVENT = "sfl:consent-changed";
export const CONSENT_OPEN_EVENT = "sfl:cookie-settings";
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export type Consent = { v: 1; analytics: boolean; ts: number };

export function gpcOn(): boolean {
  return typeof navigator !== "undefined" && (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Consent;
    if (c.v !== 1 || typeof c.analytics !== "boolean" || Date.now() - c.ts > MAX_AGE_MS) return null;
    return c;
  } catch { return null; }
}

export function writeConsent(analytics: boolean) {
  const c: Consent = { v: 1, analytics: analytics && !gpcOn(), ts: Date.now() };
  try { window.localStorage.setItem(CONSENT_KEY, JSON.stringify(c)); } catch {}
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: c }));
}

export function analyticsAllowed(): boolean {
  if (gpcOn()) return false;
  return readConsent()?.analytics === true;
}
