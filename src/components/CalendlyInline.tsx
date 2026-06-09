"use client";

import { useEffect } from "react";

const WIDGET_SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

type Props = {
  /** Calendly event URL, e.g. https://calendly.com/your-firm/consultation */
  url: string;
  /** Embed height in pixels. Calendly recommends ~700px for full event types. */
  height?: number;
};

/**
 * Inline Calendly embed. Loads Calendly's widget script once and renders the
 * container element Calendly hydrates into. A plain link is always rendered as
 * an accessible fallback for users without JavaScript or when the widget fails.
 */
export function CalendlyInline({ url, height = 700 }: Props) {
  useEffect(() => {
    if (document.querySelector(`script[src="${WIDGET_SCRIPT_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = WIDGET_SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div>
      <div
        className="calendly-inline-widget rounded-lg border-2 border-surface-muted bg-surface shadow-sm"
        data-url={url}
        style={{ minWidth: "320px", height: `${height}px` }}
      />
      <p className="mt-4 text-center text-sm text-brand-700">
        Having trouble?{" "}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-brand-800 underline underline-offset-2 transition hover:text-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-900 focus-visible:ring-offset-2 rounded-sm"
        >
          Open the scheduler in a new tab
        </a>
        .
      </p>
    </div>
  );
}
