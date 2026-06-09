import type { Metadata } from "next";

import { LegalPageShell } from "@/components/LegalPageShell";
import { BRAND_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${BRAND_NAME} handles information when you use this website and our scheduling and contact tools.`,
};

export default function PrivacyPage() {
  return (
    <LegalPageShell
      title="Privacy Policy"
      subtitle={`How we handle information when you use the ${BRAND_NAME} website.`}
      lastUpdatedLabel="Last updated: June 2, 2026"
      relatedLink={{ href: "/terms", label: "Terms of Use" }}
    >
      <p>
        {BRAND_NAME} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) operates this website to
        share information about our accounting services and to let visitors schedule consultations
        and contact us. This Privacy Policy explains how information is handled when you use the
        site. If you do not agree with this policy, please do not use the site.
      </p>

      <p>
        We may update this Privacy Policy from time to time. We will post the updated policy on this
        page and change the &ldquo;Last updated&rdquo; date above.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Browsing data.</strong> Our hosting provider may process standard server log data
          such as IP address, browser type, and pages viewed to operate and secure the site.
        </li>
        <li>
          <strong>Contact form.</strong> If you submit our contact form, we collect the information
          you provide (such as name, email, phone, and message) so we can respond. The form is
          processed by a third-party form provider (Formspree) on our behalf.
        </li>
        <li>
          <strong>Scheduling.</strong> When you book a consultation, scheduling is handled by
          Calendly. The information you enter to book a meeting is collected and processed by
          Calendly under its own privacy policy.
        </li>
      </ul>

      <h2>How we use information</h2>
      <ul>
        <li>Respond to your inquiries and schedule consultations;</li>
        <li>Provide, maintain, and improve the website;</li>
        <li>Monitor reliability, security, and abuse; and</li>
        <li>Comply with applicable law.</li>
      </ul>

      <h2>Third-party services</h2>
      <p>
        We rely on third-party providers to operate parts of this site, including Calendly for
        scheduling and Formspree for contact form delivery. These providers process information
        according to their own privacy policies. We do not sell your personal information.
      </p>

      <h2>Security</h2>
      <p>
        We use reasonable measures to protect information. No method of transmission over the
        Internet or electronic storage is completely secure, and we cannot guarantee absolute
        security.
      </p>

      <h2>Contact us</h2>
      <p>
        Questions about this Privacy Policy:{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>
    </LegalPageShell>
  );
}
