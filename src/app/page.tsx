import Link from "next/link";

import { HomeHeroGraphic } from "@/components/home/HomeHeroGraphic";
import { ServiceIcon } from "@/components/home/ServiceIcon";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BRAND_NAME } from "@/lib/site";
import { SERVICES } from "@/lib/services";

const WHY_CHOOSE = [
  {
    title: "Personalized attention",
    body: "You work directly with an experienced accountant who understands your goals, not a rotating call center.",
  },
  {
    title: "Year-round guidance",
    body: "We are a partner all year, not just at tax time, so there are no surprises when deadlines arrive.",
  },
  {
    title: "Clear, upfront pricing",
    body: "Transparent engagements with no hidden fees, so you always know what to expect.",
  },
];

const TRUST_STATS = [
  { value: "Year-round", label: "Proactive support" },
  { value: "Individuals", label: "& small business" },
  { value: "Clear", label: "Upfront pricing" },
];

export default function HomePage() {
  return (
    <div className="min-h-full bg-background">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b-4 border-brand-500 bg-brand-100 bg-gradient-to-br from-brand-100 via-brand-200 to-brand-100">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, #8eb9e7 0%, transparent 42%), radial-gradient(circle at 85% 70%, #628bbf 0%, transparent 38%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(#0d2340 1px, transparent 1px), linear-gradient(90deg, #0d2340 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 pb-14 pt-10 text-center sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-20 lg:pt-14">
            <h1 className="w-full text-4xl leading-tight tracking-tight text-brand-900 sm:text-5xl lg:text-6xl xl:text-7xl">
              {BRAND_NAME}
            </h1>

            <div className="relative mt-6 w-full max-w-[200px] sm:max-w-[220px] md:max-w-[260px]">
              <div className="absolute -inset-3 rounded-3xl bg-brand-300/30 blur-2xl" aria-hidden="true" />
              <HomeHeroGraphic className="relative w-full drop-shadow-2xl" />
            </div>

            <h2 className="mt-8 w-full text-xl font-normal leading-snug text-brand-800 sm:text-2xl lg:text-3xl">
              Accounting you can trust, advice you can grow with
            </h2>
            <p className="mt-4 w-full max-w-3xl text-lg leading-relaxed text-brand-700 sm:text-xl">
              Tax, bookkeeping, payroll, and advisory services for individuals and small
              businesses. Spend less time on the numbers and more time on what matters.
            </p>
            <div className="mt-8 flex w-full max-w-xl flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/schedule" className="btn-primary flex-1 px-8 py-4 text-lg sm:flex-none">
                Book a consultation
              </Link>
              <Link href="/services" className="btn-secondary flex-1 px-8 py-4 text-lg sm:flex-none">
                Explore services
              </Link>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section
          className="relative z-10 -mt-6 mx-4 sm:mx-6 lg:mx-auto lg:max-w-6xl"
          aria-label="Firm highlights"
        >
          <ul className="grid gap-4 rounded-xl border-2 border-surface-muted bg-surface p-6 shadow-xl shadow-brand-500/15 sm:grid-cols-3 sm:gap-6 sm:p-8">
            {TRUST_STATS.map((stat) => (
              <li key={stat.label} className="text-center sm:border-r sm:border-surface-muted sm:last:border-r-0">
                <p className="text-2xl font-bold text-brand-900 sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-brand-700">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Services */}
        <section className="bg-background py-24 sm:py-32" aria-labelledby="services-heading">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <h2
                id="services-heading"
                className="text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl"
              >
                How we help
              </h2>
              <p className="mt-4 text-lg text-brand-700">
                A full range of accounting services tailored to where you are today.
              </p>
            </div>

            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" role="list">
              {SERVICES.map((service) => (
                <li
                  key={service.slug}
                  className="group rounded-xl border-2 border-surface-muted bg-surface p-6 shadow-lg shadow-brand-500/10 transition hover:-translate-y-1 hover:border-brand-500 hover:shadow-xl"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-brand-200 text-brand-800">
                    <ServiceIcon slug={service.slug} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-brand-900">{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-700">{service.summary}</p>
                </li>
              ))}
            </ul>

            <div className="mt-12 text-center">
              <Link href="/services" className="btn-secondary px-6 py-3 text-base">
                See all services
              </Link>
            </div>
          </div>
        </section>

        {/* Why choose us */}
        <section
          className="relative overflow-hidden bg-surface-cream py-24 sm:py-32"
          aria-labelledby="why-heading"
        >
          <div
            className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-brand-300/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <h2
                id="why-heading"
                className="text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl"
              >
                Why clients choose us
              </h2>
            </div>

            <ul className="grid gap-6 md:grid-cols-3" role="list">
              {WHY_CHOOSE.map((item) => (
                <li
                  key={item.title}
                  className="rounded-xl border-2 border-surface-muted bg-surface p-8 shadow-lg shadow-brand-500/10"
                >
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-300 text-lg font-bold text-brand-900"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-brand-900">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-700">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section
          className="relative overflow-hidden border-t border-surface-muted/80 bg-gradient-to-br from-brand-100 via-brand-200 to-brand-100 py-20 sm:py-24"
          aria-labelledby="cta-heading"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage: "radial-gradient(circle at 50% 0%, #8eb9e7 0%, transparent 55%)",
            }}
          />
          <div className="relative mx-auto w-full max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 id="cta-heading" className="text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
              Ready to get started?
            </h2>
            <p className="mt-4 text-lg text-brand-700">
              Book a free introductory consultation and let&apos;s talk about your goals.
            </p>
            <div className="mt-8">
              <Link href="/schedule" className="btn-primary px-8 py-4 text-lg">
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
