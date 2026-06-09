import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Tax preparation and planning, bookkeeping, payroll, and business advisory services for individuals and small businesses.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-full bg-background">
      <SiteHeader />

      <main>
        <section className="border-b-4 border-brand-500 bg-brand-100 py-16 text-brand-900 sm:py-20">
          <div className="mx-auto w-full max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Our services
            </h1>
            <p className="mt-5 text-lg text-brand-700">
              Comprehensive accounting support, tailored to your needs and delivered with a
              personal touch.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20" aria-label="Service offerings">
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
            <ul className="grid gap-8 md:grid-cols-2" role="list">
              {SERVICES.map((service) => (
                <li
                  key={service.slug}
                  className="rounded-lg border-2 border-surface-muted bg-surface p-8 shadow-sm"
                >
                  <h2 className="text-2xl font-bold text-brand-900">{service.name}</h2>
                  <p className="mt-3 text-base leading-relaxed text-brand-700">{service.summary}</p>
                  <ul className="mt-5 space-y-2.5" role="list">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3 text-sm text-brand-700">
                        <svg
                          className="mt-0.5 h-5 w-5 shrink-0 text-brand-800"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 011.42-1.42l2.79 2.79 6.79-6.79a1 1 0 011.42 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-surface-muted bg-surface-cream py-16">
          <div className="mx-auto w-full max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">
              Not sure which service you need?
            </h2>
            <p className="mt-4 text-lg text-brand-700">
              Book a consultation and we&apos;ll help you find the right fit.
            </p>
            <div className="mt-8">
              <Link
                href="/schedule"
                className="btn-primary px-6 py-3.5 text-base"
              >
                Book a consultation
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
