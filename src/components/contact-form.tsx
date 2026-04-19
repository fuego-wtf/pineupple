"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  CONTACT_TOPICS,
  isValidEmail,
  type ContactFieldErrors,
  type ContactTopic,
} from "@/lib/contact";

const EMPTY_ERRORS: ContactFieldErrors = {};

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [topic, setTopic] = useState<ContactTopic>(CONTACT_TOPICS[1]);
  const [submitted, setSubmitted] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>(EMPTY_ERRORS);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isReady = useMemo(
    () => name.trim().length > 0 && email.trim().length > 0 && message.trim().length > 0,
    [name, email, message],
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const nextErrors: ContactFieldErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!isValidEmail(email)) {
      nextErrors.email = "A real one, please.";
    }
    if (!message.trim()) {
      nextErrors.message = "Please add a message.";
    }

    setFieldErrors(nextErrors);
    setSubmitError(null);

    if (Object.keys(nextErrors).length > 0 || !isReady) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          company,
          message,
          topic,
        }),
      });

      const body = (await response.json().catch(() => null)) as
        | {
            message?: string;
            fieldErrors?: ContactFieldErrors;
          }
        | null;

      if (!response.ok) {
        setFieldErrors(body?.fieldErrors ?? EMPTY_ERRORS);
        setSubmitError(body?.message ?? "We could not send your message. Please try again.");
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError("Network issue while sending. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="success-note" role="status" aria-live="polite">
        <h3>We&apos;ve got it.</h3>
        <p>We will be in touch within one business day - from a real address, by a real person.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} style={{ marginTop: 64 }} noValidate aria-busy={isSubmitting}>
      <div className={`field${fieldErrors.name ? " is-error" : ""}`}>
        <label htmlFor="contact-name">Your name</label>
        <input
          id="contact-name"
          type="text"
          name="name"
          placeholder="Arif Yilmaz"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (fieldErrors.name) {
              setFieldErrors((current) => ({ ...current, name: undefined }));
            }
          }}
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
          required
          disabled={isSubmitting}
        />
        <span className="err" id="contact-name-error" role="alert">
          {fieldErrors.name}
        </span>
      </div>

      <div className={`field${fieldErrors.email ? " is-error" : ""}`}>
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          type="email"
          name="email"
          placeholder="you@domain.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (fieldErrors.email) {
              setFieldErrors((current) => ({ ...current, email: undefined }));
            }
          }}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
          required
          disabled={isSubmitting}
        />
        <span className="err" id="contact-email-error" role="alert">
          {fieldErrors.email}
        </span>
      </div>

      <div className="field">
        <label htmlFor="contact-company">
          Company{" "}
          <span className="small" style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
            - optional
          </span>
        </label>
        <input
          id="contact-company"
          type="text"
          name="company"
          value={company}
          onChange={(event) => {
            setCompany(event.target.value);
            if (fieldErrors.company) {
              setFieldErrors((current) => ({ ...current, company: undefined }));
            }
          }}
          aria-invalid={Boolean(fieldErrors.company)}
          aria-describedby={fieldErrors.company ? "contact-company-error" : undefined}
          disabled={isSubmitting}
        />
        <span className="err" id="contact-company-error" role="alert">
          {fieldErrors.company}
        </span>
      </div>

      <div className={`field${fieldErrors.topic ? " is-error" : ""}`}>
        <label>What is this about?</label>
        <div className="seg" role="tablist" style={{ marginTop: 10 }}>
          {CONTACT_TOPICS.map((item) => (
            <button
              key={item}
              type="button"
              className={topic === item ? "is-on" : undefined}
              onClick={() => {
                setTopic(item);
                if (fieldErrors.topic) {
                  setFieldErrors((current) => ({ ...current, topic: undefined }));
                }
              }}
              aria-pressed={topic === item}
              disabled={isSubmitting}
            >
              {item}
            </button>
          ))}
        </div>
        <span className="err" id="contact-topic-error" role="alert">
          {fieldErrors.topic}
        </span>
      </div>

      <div className={`field${fieldErrors.message ? " is-error" : ""}`}>
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          rows={4}
          name="message"
          placeholder="Tell us what you are thinking. Long is fine. Short is fine."
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            if (fieldErrors.message) {
              setFieldErrors((current) => ({ ...current, message: undefined }));
            }
          }}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
          required
          disabled={isSubmitting}
        />
        <span className="err" id="contact-message-error" role="alert">
          {fieldErrors.message}
        </span>
      </div>

      <div style={{ marginTop: 40, display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
        <button
          type="submit"
          className="btn btn-primary pine-focus-visible"
          disabled={!isReady || isSubmitting}
        >
          {isSubmitting ? "Sending..." : "Send"}
        </button>
        <span className="small">hello@pineupple.com - we reply within one business day</span>
        {submitError ? (
          <span id="contact-form-error" className="small" role="alert" style={{ color: "#9b3a3a" }}>
            {submitError}
          </span>
        ) : null}
      </div>
    </form>
  );
}
