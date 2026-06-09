"use client";

import { useId, useRef, useState } from "react";

type Props = {
  /** Formspree (or compatible) endpoint the form posts JSON to. */
  endpoint: string;
};

type Status = "idle" | "submitting" | "success" | "error";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: { name: string; email: string; message: string }): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.message.trim()) errors.message = "Please enter a message.";
  return errors;
}

export function ContactForm({ endpoint }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement | null>(null);

  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const messageId = useId();
  const nameErrorId = `${nameId}-error`;
  const emailErrorId = `${emailId}-error`;
  const messageErrorId = `${messageId}-error`;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: real users never fill this hidden field. If populated, treat as
    // a bot and pretend success without contacting the endpoint.
    if ((data.get("_gotcha") as string)?.trim()) {
      setStatus("success");
      return;
    }

    const values = {
      name: (data.get("name") as string) ?? "",
      email: (data.get("email") as string) ?? "",
      message: (data.get("message") as string) ?? "",
    };

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900"
      >
        <h2 className="text-lg font-bold">Thanks for reaching out!</h2>
        <p className="mt-2 text-sm leading-relaxed">
          We received your message and will get back to you shortly.
        </p>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === "error" ? (
        <p
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          Something went wrong sending your message. Please try again or email us directly.
        </p>
      ) : null}

      {/* Honeypot field: hidden from users, visible to bots. */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <label htmlFor={`${nameId}-gotcha`}>Leave this field empty</label>
        <input id={`${nameId}-gotcha`} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor={nameId} className="block text-sm font-semibold text-brand-900">
          Full name <span className="text-rose-600">*</span>
        </label>
        <input
          id={nameId}
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? nameErrorId : undefined}
          className="mt-1.5 block w-full rounded-md border-2 border-surface-muted px-3.5 py-2.5 text-brand-900 shadow-sm focus:border-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-900"
        />
        {errors.name ? (
          <p id={nameErrorId} className="mt-1.5 text-sm text-rose-700">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={emailId} className="block text-sm font-semibold text-brand-900">
          Email <span className="text-rose-600">*</span>
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? emailErrorId : undefined}
          className="mt-1.5 block w-full rounded-md border-2 border-surface-muted px-3.5 py-2.5 text-brand-900 shadow-sm focus:border-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-900"
        />
        {errors.email ? (
          <p id={emailErrorId} className="mt-1.5 text-sm text-rose-700">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={phoneId} className="block text-sm font-semibold text-brand-900">
          Phone <span className="font-normal text-brand-700">(optional)</span>
        </label>
        <input
          id={phoneId}
          name="phone"
          type="tel"
          autoComplete="tel"
          className="mt-1.5 block w-full rounded-md border-2 border-surface-muted px-3.5 py-2.5 text-brand-900 shadow-sm focus:border-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-900"
        />
      </div>

      <div>
        <label htmlFor={messageId} className="block text-sm font-semibold text-brand-900">
          Message <span className="text-rose-600">*</span>
        </label>
        <textarea
          id={messageId}
          name="message"
          rows={5}
          required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? messageErrorId : undefined}
          className="mt-1.5 block w-full rounded-md border-2 border-surface-muted px-3.5 py-2.5 text-brand-900 shadow-sm focus:border-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-900"
        />
        {errors.message ? (
          <p id={messageErrorId} className="mt-1.5 text-sm text-rose-700">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary px-6 py-3 text-base disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
