import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

type Props = {
  title: string;
  subtitle?: string;
  lastUpdatedLabel: string;
  children: React.ReactNode;
  relatedLink?: { href: string; label: string };
};

export function LegalPageShell({ title, subtitle, lastUpdatedLabel, children, relatedLink }: Props) {
  return (
    <div className="min-h-full bg-background">
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <h1 className="text-4xl font-bold tracking-tight text-brand-900 sm:text-5xl">{title}</h1>
        {subtitle ? <p className="mt-4 text-lg text-brand-700">{subtitle}</p> : null}
        <p className="mt-2 text-sm font-medium text-brand-700">{lastUpdatedLabel}</p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-brand-700 [&_a]:font-semibold [&_a]:text-brand-800 [&_a]:underline [&_a]:underline-offset-2 [&_a]:hover:text-brand-900 [&_a]:focus-visible:outline-none [&_a]:focus-visible:ring-2 [&_a]:focus-visible:ring-brand-900 [&_a]:focus-visible:ring-offset-2 [&_strong]:font-semibold [&_strong]:text-brand-900 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-900 [&_h2]:pt-2">
          {children}
        </div>

        {relatedLink ? (
          <p className="mt-12 border-t-2 border-surface-muted pt-8 text-sm text-brand-700">
            <Link
              href={relatedLink.href}
              className="font-semibold text-brand-800 underline underline-offset-2 transition hover:text-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-900 focus-visible:ring-offset-2 rounded-sm"
            >
              {relatedLink.label}
            </Link>
          </p>
        ) : null}
      </main>

      <SiteFooter />
    </div>
  );
}
