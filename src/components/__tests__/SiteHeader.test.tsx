import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/services",
}));

import { SiteHeader } from "@/components/SiteHeader";

afterEach(cleanup);

describe("SiteHeader", () => {
  it("renders the primary navigation with all marketing links", () => {
    render(<SiteHeader />);

    const primaryNav = screen.getByRole("navigation", { name: /primary/i });
    for (const label of ["Home", "Services", "About", "Contact"]) {
      expect(within(primaryNav).getByRole("link", { name: label })).toBeInTheDocument();
    }
  });

  it("marks the active route with aria-current", () => {
    render(<SiteHeader />);

    const primaryNav = screen.getByRole("navigation", { name: /primary/i });
    expect(within(primaryNav).getByRole("link", { name: "Services" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("exposes a book-a-consultation call to action", () => {
    render(<SiteHeader />);

    const ctas = screen.getAllByRole("link", { name: /book a consultation/i });
    expect(ctas.length).toBeGreaterThan(0);
    expect(ctas[0]).toHaveAttribute("href", "/schedule");
  });

  it("toggles the mobile menu via an accessible button", async () => {
    const { default: userEvent } = await import("@testing-library/user-event");
    const user = userEvent.setup();
    render(<SiteHeader />);

    const toggle = screen.getByRole("button", { name: /open menu/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);
    expect(screen.getByRole("button", { name: /close menu/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });
});
