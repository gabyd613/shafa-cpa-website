import type { Metadata } from "next";

import { LegalPageShell } from "@/components/LegalPageShell";
import { BRAND_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The terms that govern your use of the ${BRAND_NAME} website.`,
};

export default function TermsPage() {
  return (
    <LegalPageShell
      title="Terms of Use"
      subtitle={`The terms that govern your use of the ${BRAND_NAME} website.`}
      lastUpdatedLabel="Last updated: June 2, 2026"
      relatedLink={{ href: "/privacy", label: "Privacy Policy" }}
    >
      <p>
        These Terms of Use (&ldquo;Terms&rdquo;) govern your access to and use of the {BRAND_NAME}{" "}
        website. By using the site, you agree to these Terms. If you do not agree, please do not use
        the site.
      </p>

      <h2>Informational purpose</h2>
      <p>
        The content on this site is provided for general informational purposes only and does not
        constitute tax, accounting, legal, or financial advice. No client relationship is formed
        merely by visiting the site or submitting a contact or scheduling request. A professional
        relationship begins only after we have agreed to an engagement in writing.
      </p>

      <h2>Scheduling and contact tools</h2>
      <p>
        Consultation scheduling is provided through Calendly, and the contact form is delivered
        through Formspree. Your use of those tools is also subject to their respective terms and
        privacy policies.
      </p>

      <h2>Acceptable use</h2>
      <p>
        You agree not to misuse the site, including by attempting to disrupt it, gain unauthorized
        access, or submit unlawful or harmful content through our forms.
      </p>

      <h2>Disclaimer and limitation of liability</h2>
      <p>
        The site is provided &ldquo;as is&rdquo; without warranties of any kind. To the fullest
        extent permitted by law, {BRAND_NAME} is not liable for any damages arising from your use of,
        or inability to use, the site.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these Terms from time to time. Continued use of the site after changes are
        posted constitutes acceptance of the updated Terms.
      </p>

      <h2>Contact us</h2>
      <p>
        Questions about these Terms: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>
    </LegalPageShell>
  );
}
