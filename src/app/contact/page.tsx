import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  BRAND_NAME,
  OFFICE_ADDRESS,
  SUPPORT_EMAIL,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_TEL,
  getFormspreeEndpoint,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${BRAND_NAME}. Send us a message or reach us by phone or email.`,
};

export default function ContactPage() {
  const endpoint = getFormspreeEndpoint();

  return (
    <div className="min-h-full bg-background">
      <SiteHeader />

      <main>
        <section className="border-b-4 border-brand-500 bg-brand-100 py-14 text-brand-900 sm:py-16">
          <div className="mx-auto w-full max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Contact us
            </h1>
            <p className="mt-5 text-lg text-brand-700">
              Have a question? Send us a message and we&apos;ll get back to you soon.
            </p>
          </div>
        </section>

        <section className="pb-20 sm:pb-28" aria-label="Contact details and form">
          <div className="mx-auto grid w-full max-w-5xl gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:gap-12 lg:px-8">
            <div className="lg:col-span-2">
              <h2 className="text-lg font-bold text-brand-900">Reach us directly</h2>
              <address className="mt-4 flex flex-col gap-4 not-italic text-brand-700">
                <span>
                  <span className="block text-sm font-semibold text-brand-700">Email</span>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="font-semibold text-brand-900 underline underline-offset-2 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-900 focus-visible:ring-offset-2 rounded-sm"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </span>
                <span>
                  <span className="block text-sm font-semibold text-brand-700">Phone</span>
                  <a
                    href={`tel:${SUPPORT_PHONE_TEL}`}
                    className="font-semibold text-brand-900 underline underline-offset-2 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-900 focus-visible:ring-offset-2 rounded-sm"
                  >
                    {SUPPORT_PHONE_DISPLAY}
                  </a>
                </span>
                <span>
                  <span className="block text-sm font-semibold text-brand-700">Office</span>
                  {OFFICE_ADDRESS}
                </span>
              </address>
            </div>

            <div className="rounded-lg border-2 border-surface-muted bg-surface p-6 shadow-sm sm:p-8 lg:col-span-3">
              {endpoint ? (
                <ContactForm endpoint={endpoint} />
              ) : (
                <p className="text-sm leading-relaxed text-brand-700">
                  The contact form is not configured yet. In the meantime, email us at{" "}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="font-semibold text-brand-900 underline underline-offset-2"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                  . (Set <code className="rounded bg-brand-100 px-1">NEXT_PUBLIC_FORMSPREE_ENDPOINT</code> to enable
                  the form.)
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
