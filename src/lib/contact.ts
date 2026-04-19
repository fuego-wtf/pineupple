export const CONTACT_TOPICS = ["The app", "HR platform", "Partnership", "Other"] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export type ContactField = "name" | "email" | "company" | "topic" | "message";

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export interface ContactSubmission {
  name: string;
  email: string;
  company?: string;
  topic: ContactTopic;
  message: string;
}

type ContactValidationSuccess = {
  ok: true;
  data: ContactSubmission;
};

type ContactValidationFailure = {
  ok: false;
  message: string;
  fieldErrors: ContactFieldErrors;
};

export type ContactValidationResult = ContactValidationSuccess | ContactValidationFailure;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

function toText(value: unknown) {
  return typeof value === "string" ? value : "";
}

function normalize(value: string, maxLength: number) {
  return value.replace(/\r\n/g, "\n").replace(/\u0000/g, "").trim().slice(0, maxLength);
}

export function isValidEmail(email: string) {
  return EMAIL_PATTERN.test(email.trim());
}

function isKnownTopic(topic: string): topic is ContactTopic {
  return (CONTACT_TOPICS as readonly string[]).includes(topic);
}

export function validateContactSubmission(input: unknown): ContactValidationResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {
      ok: false,
      message: "Invalid request payload.",
      fieldErrors: {},
    };
  }

  const body = input as Record<string, unknown>;
  const fieldErrors: ContactFieldErrors = {};

  const name = normalize(toText(body.name), 120);
  const email = normalize(toText(body.email), 320);
  const companyRaw = normalize(toText(body.company), 120);
  const topicRaw = normalize(toText(body.topic), 64);
  const message = normalize(toText(body.message), 4000);

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name.";
  }

  if (!email) {
    fieldErrors.email = "Please enter your email.";
  } else if (!isValidEmail(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (companyRaw.length > 120) {
    fieldErrors.company = "Company name must be 120 characters or less.";
  }

  if (!topicRaw) {
    fieldErrors.topic = "Please choose a topic.";
  } else if (!isKnownTopic(topicRaw)) {
    fieldErrors.topic = "Please choose one of the listed topics.";
  }

  if (message.length < 8) {
    fieldErrors.message = "Please share a bit more detail.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please fix the highlighted fields and try again.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      company: companyRaw || undefined,
      topic: topicRaw as ContactTopic,
      message,
    },
  };
}
