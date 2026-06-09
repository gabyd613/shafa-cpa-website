import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BRAND_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${BRAND_NAME}, our values, and our approach to accounting, tax, and advisory services.`,
};

const VALUES = [
  {
    title: "Integrity",
    body: "We give honest, straightforward advice and stand behind our work.",
  },
  {
    title: "Responsiveness",
    body: "Questions get answered promptly. You are never left guessing where things stand.",
  },
  {
    title: "Expertise",
    body: "We stay current on tax law and accounting standards so you do not have to.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-full bg-background">
      <SiteHeader />

      <main>
        <section className="border-b-4 border-brand-500 bg-brand-100 py-16 text-brand-900 sm:py-20">
          <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              About {BRAND_NAME}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-brand-700">
              We are a client-focused accounting practice helping individuals and small
              businesses make confident financial decisions. Our goal is simple: take the
              stress out of your finances so you can focus on what you do best.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20" aria-labelledby="story-heading">
          <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 id="story-heading" className="text-2xl font-bold text-brand-900 sm:text-3xl">
              Our approach
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-brand-700">
              <p>
                Every client relationship starts with understanding your situation and your
                goals. From there, we build a plan that fits, whether that means catching up on
                bookkeeping, optimizing your tax position, or planning for growth.
              </p>
              <p>
                We believe accounting should be proactive, not reactive. By staying engaged
                throughout the year, we help you avoid surprises and make the most of every
                opportunity.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-surface-muted bg-surface-cream py-16 sm:py-20" aria-labelledby="values-heading">
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2
              id="values-heading"
              className="text-center text-2xl font-bold text-brand-900 sm:text-3xl"
            >
              Our values
            </h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-3" role="list">
              {VALUES.map((value) => (
                <li
                  key={value.title}
                  className="rounded-lg border-2 border-surface-muted border-l-4 border-l-brand-800 bg-surface p-6 shadow-sm"
                >
                  <h3 className="text-lg font-bold text-brand-900">{value.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-700">{value.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto w-full max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">Let&apos;s work together</h2>
            <p className="mt-4 text-lg text-brand-700">
              Schedule a consultation or reach out with any questions.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/schedule"
                className="btn-primary px-6 py-3.5 text-base"
              >
                Book a consultation
              </Link>
              <Link href="/contact" className="btn-secondary px-6 py-3.5 text-base"
              >
                Contact us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
