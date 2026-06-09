import type { Metadata } from "next";

import { CalendlyInline } from "@/components/CalendlyInline";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BRAND_NAME, getCalendlyUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: `Schedule a consultation with ${BRAND_NAME}. Pick a time that works for you.`,
};

export default function SchedulePage() {
  const calendlyUrl = getCalendlyUrl();

  return (
    <div className="min-h-full bg-background">
      <SiteHeader />

      <main>
        <section className="border-b-4 border-brand-500 bg-brand-100 py-14 text-brand-900 sm:py-16">
          <div className="mx-auto w-full max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Book a consultation
            </h1>
            <p className="mt-5 text-lg text-brand-700">
              Choose a time below and we&apos;ll meet to talk through your goals. Booking takes
              less than a minute.
            </p>
          </div>
        </section>

        <section className="pb-20 sm:pb-28" aria-label="Scheduling calendar">
          <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
            <CalendlyInline url={calendlyUrl} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
