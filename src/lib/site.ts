/**
 * Central, firm-specific configuration. This is the one file to edit when
 * rebranding the site (name, tagline, contact details, scheduling, social).
 *
 * Values that change between environments (URLs, Calendly, Formspree) read from
 * env vars with safe placeholder fallbacks so the site still renders in dev.
 */

export const BRAND_NAME = "Shafa CPA, APC";
export const BRAND_TAGLINE = "Accounting, tax & advisory";
export const BRAND_DESCRIPTION =
  "Shafa CPA, APC provides personalized accounting, tax preparation, bookkeeping, payroll, and advisory services for individuals and small businesses.";

export const SUPPORT_EMAIL = "hello@shafa-cpa.com";
export const SUPPORT_PHONE_DISPLAY = "(555) 123-4567";
export const SUPPORT_PHONE_TEL = "+15551234567";
export const OFFICE_ADDRESS = "123 Main Street, Suite 200, Your City, ST 00000";

const DEFAULT_SITE_URL = "https://example-cpa.com";
const DEFAULT_CALENDLY_URL = "https://calendly.com/your-firm/consultation";

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!fromEnv) return DEFAULT_SITE_URL;
  if (fromEnv.startsWith("http://") || fromEnv.startsWith("https://")) return fromEnv;
  return `https://${fromEnv}`;
}

export function getCalendlyUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_CALENDLY_URL?.trim();
  return fromEnv && fromEnv.length > 0 ? fromEnv : DEFAULT_CALENDLY_URL;
}

export function getFormspreeEndpoint(): string {
  return process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() ?? "";
}
