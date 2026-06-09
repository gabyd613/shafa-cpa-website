import Link from "next/link";

import { BrandMark } from "@/components/BrandMark";
import {
  BRAND_NAME,
  BRAND_DESCRIPTION,
  OFFICE_ADDRESS,
  SUPPORT_EMAIL,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_TEL,
} from "@/lib/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/schedule", label: "Book a consultation" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t-4 border-brand-500 bg-brand-100 pt-16 pb-8 text-brand-800">
      <div className="mx-auto w-full max-w-7xl px-5">
        <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="mb-6 inline-flex items-center gap-3">
              <BrandMark size={40} />
              <span className="text-lg font-bold text-brand-900">{BRAND_NAME}</span>
            </Link>
            <p className="max-w-md text-base leading-relaxed text-brand-700">{BRAND_DESCRIPTION}</p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-brand-800">Navigation</h2>
            <ul className="flex flex-col gap-3" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-700 transition-colors hover:text-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-100 rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-brand-800">Contact</h2>
            <address className="flex flex-col gap-3 not-italic text-brand-700">
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="transition-colors hover:text-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-100 rounded-sm"
              >
                {SUPPORT_EMAIL}
              </a>
              <a
                href={`tel:${SUPPORT_PHONE_TEL}`}
                className="transition-colors hover:text-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-100 rounded-sm"
              >
                {SUPPORT_PHONE_DISPLAY}
              </a>
              <span>{OFFICE_ADDRESS}</span>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-brand-500/50 pt-8 text-sm text-brand-700 md:flex-row">
          <div>
            &copy; {year} {BRAND_NAME}. All rights reserved.
          </div>
          <nav aria-label="Legal links" className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="text-brand-700 transition-colors hover:text-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-100 rounded-sm"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-brand-700 transition-colors hover:text-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-100 rounded-sm"
            >
              Terms
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
