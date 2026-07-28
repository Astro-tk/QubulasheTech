"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2, AlertCircle, MessageCircle, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Formspree endpoint. Set NEXT_PUBLIC_FORMSPREE_ENDPOINT (see .env.example).
 * The form POSTs here directly from the browser, so no backend is needed.
 * If it is not configured, the form fails safe and points visitors to
 * WhatsApp / email instead.
 */
const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

function validate(values: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!values.message.trim()) errors.message = "Please tell us how we can help.";
  else if (values.message.trim().length < 10)
    errors.message = "Please add a bit more detail (at least 10 characters).";
  return errors;
}

const fieldBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-navy-900 placeholder:text-slate-soft/60 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/40";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [values, setValues] = useState<Record<Field, string>>({
    name: "",
    email: "",
    message: "",
  });
  // Honeypot: bots tend to fill every field; humans never see this one.
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const update = (field: Field) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    // Clear a field's error as soon as the user edits it.
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // If a bot filled the honeypot, pretend success without sending anything.
    if (honeypot) {
      setStatus("success");
      setValues({ name: "", email: "", message: "" });
      return;
    }

    // No endpoint configured — do not silently drop the message.
    if (!FORMSPREE_ENDPOINT) {
      console.error(
        "Contact form: NEXT_PUBLIC_FORMSPREE_ENDPOINT is not set, so the message cannot be sent."
      );
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          _subject: `New enquiry from ${site.name} website`,
        }),
      });

      if (res.ok) {
        setStatus("success");
        setValues({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-2xl border border-teal-500/30 bg-teal-500/5 p-10 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-teal-500" aria-hidden />
        <h3 className="mt-4 text-xl font-bold text-navy-900">Message sent</h3>
        <p className="mt-2 max-w-sm text-slate-soft">
          Thank you for reaching out. We will get back to you as soon as we can,
          usually within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-teal-600 hover:text-teal-700"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Error banner — shown if the send fails for any reason */}
      {status === "error" && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          <p className="flex items-start gap-2 font-medium">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            Sorry, your message could not be sent right now.
          </p>
          <p className="text-red-700">
            Please reach us directly and we will help you straight away:
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.whatsapp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-red-800 underline underline-offset-2 hover:text-red-900"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              WhatsApp {site.whatsapp.display}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-1.5 font-semibold text-red-800 underline underline-offset-2 hover:text-red-900"
            >
              <Mail className="h-4 w-4" aria-hidden />
              {site.email}
            </a>
          </div>
        </div>
      )}

      {/* Honeypot field — visually hidden and skipped by keyboard/AT users */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="company-website">Company website</label>
        <input
          id="company-website"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Name */}
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-navy-900">
          Full name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={update("name")}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={cn(
            fieldBase,
            errors.name ? "border-red-400 focus:ring-red-400/40" : "border-navy-900/15"
          )}
          placeholder="Your name"
        />
        {errors.name && (
          <p id="name-error" className="mt-1.5 text-sm text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-navy-900">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={update("email")}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={cn(
            fieldBase,
            errors.email ? "border-red-400 focus:ring-red-400/40" : "border-navy-900/15"
          )}
          placeholder="you@example.com"
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-sm text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-navy-900">
          How can we help?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={update("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(
            fieldBase,
            "resize-y",
            errors.message ? "border-red-400 focus:ring-red-400/40" : "border-navy-900/15"
          )}
          placeholder="Tell us what you need help with, for example a laptop repair, WiFi setup, or a training workshop."
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-sm text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-500 px-7 py-3.5 font-medium text-navy-950 shadow-lg shadow-teal-500/20 transition-all duration-200 hover:bg-teal-400 hover:shadow-teal-400/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send className="h-4 w-4" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}
