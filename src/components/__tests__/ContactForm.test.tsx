import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ContactForm } from "@/components/ContactForm";

const ENDPOINT = "https://formspree.io/f/test";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("ContactForm", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  it("shows validation errors and does not submit when required fields are empty", async () => {
    const user = userEvent.setup();
    render(<ContactForm endpoint={ENDPOINT} />);

    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter your email/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a message/i)).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("rejects an invalid email address", async () => {
    const user = userEvent.setup();
    render(<ContactForm endpoint={ENDPOINT} />);

    await user.type(screen.getByLabelText(/full name/i), "Jane Client");
    await user.type(screen.getByLabelText(/email/i), "not-an-email");
    await user.type(screen.getByLabelText(/message/i), "Hello there.");
    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/valid email/i)).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("posts to the endpoint and shows a success message on success", async () => {
    (fetch as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({ ok: true });
    const user = userEvent.setup();
    render(<ContactForm endpoint={ENDPOINT} />);

    await user.type(screen.getByLabelText(/full name/i), "Jane Client");
    await user.type(screen.getByLabelText(/email/i), "jane@example.com");
    await user.type(screen.getByLabelText(/message/i), "I need help with my taxes.");
    await user.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => expect(fetch).toHaveBeenCalledWith(ENDPOINT, expect.any(Object)));
    expect(await screen.findByText(/thanks for reaching out/i)).toBeInTheDocument();
  });

  it("shows an error message when the request fails", async () => {
    (fetch as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({ ok: false });
    const user = userEvent.setup();
    render(<ContactForm endpoint={ENDPOINT} />);

    await user.type(screen.getByLabelText(/full name/i), "Jane Client");
    await user.type(screen.getByLabelText(/email/i), "jane@example.com");
    await user.type(screen.getByLabelText(/message/i), "I need help with my taxes.");
    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/something went wrong/i);
  });

  it("silently skips submission when the honeypot field is filled (bot)", async () => {
    const user = userEvent.setup();
    const { container } = render(<ContactForm endpoint={ENDPOINT} />);

    const honeypot = container.querySelector<HTMLInputElement>('input[name="_gotcha"]');
    expect(honeypot).not.toBeNull();
    // Simulate a bot populating the hidden field.
    if (honeypot) honeypot.value = "spam";

    await user.type(screen.getByLabelText(/full name/i), "Jane Client");
    await user.type(screen.getByLabelText(/email/i), "jane@example.com");
    await user.type(screen.getByLabelText(/message/i), "I need help with my taxes.");
    await user.click(screen.getByRole("button", { name: /send message/i }));

    await screen.findByText(/thanks for reaching out/i);
    expect(fetch).not.toHaveBeenCalled();
  });
});
