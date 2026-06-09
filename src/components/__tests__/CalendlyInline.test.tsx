import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CalendlyInline } from "@/components/CalendlyInline";

const CALENDLY_URL = "https://calendly.com/test-firm/consultation";
const WIDGET_SCRIPT = "https://assets.calendly.com/assets/external/widget.js";

afterEach(() => {
  cleanup();
  document.querySelectorAll(`script[src="${WIDGET_SCRIPT}"]`).forEach((node) => node.remove());
});

describe("CalendlyInline", () => {
  it("renders the inline widget container pointing at the configured URL", () => {
    render(<CalendlyInline url={CALENDLY_URL} />);

    const widget = document.querySelector(".calendly-inline-widget");
    expect(widget).not.toBeNull();
    expect(widget).toHaveAttribute("data-url", CALENDLY_URL);
  });

  it("provides an accessible fallback link to open the scheduler directly", () => {
    render(<CalendlyInline url={CALENDLY_URL} />);

    const fallback = screen.getByRole("link", { name: /open the scheduler/i });
    expect(fallback).toHaveAttribute("href", CALENDLY_URL);
  });

  it("injects the Calendly widget script exactly once", () => {
    render(<CalendlyInline url={CALENDLY_URL} />);
    render(<CalendlyInline url={CALENDLY_URL} />);

    const scripts = document.querySelectorAll(`script[src="${WIDGET_SCRIPT}"]`);
    expect(scripts).toHaveLength(1);
  });
});
