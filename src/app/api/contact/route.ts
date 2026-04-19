import { NextResponse } from "next/server";
import { validateContactSubmission, type ContactFieldErrors } from "@/lib/contact";

export const runtime = "nodejs";

type ContactResponse =
  | {
      ok: true;
      message: string;
    }
  | {
      ok: false;
      error:
        | "invalid_json"
        | "validation_error"
        | "delivery_unavailable"
        | "delivery_failed"
        | "method_not_allowed";
      message: string;
      fieldErrors?: ContactFieldErrors;
    };

function json(data: ContactResponse, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

function methodNotAllowed() {
  return NextResponse.json(
    {
      ok: false,
      error: "method_not_allowed",
      message: "Method not allowed.",
    } satisfies ContactResponse,
    {
      status: 405,
      headers: {
        Allow: "POST",
      },
    },
  );
}

export async function GET() {
  return methodNotAllowed();
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return json(
      {
        ok: false,
        error: "invalid_json",
        message: "Invalid request body.",
      },
      400,
    );
  }

  const validation = validateContactSubmission(payload);
  if (!validation.ok) {
    return json(
      {
        ok: false,
        error: "validation_error",
        message: validation.message,
        fieldErrors: validation.fieldErrors,
      },
      400,
    );
  }

  const submission = {
    ...validation.data,
    submittedAt: new Date().toISOString(),
    source: "pineupple-web",
  };

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] development fallback (no CONTACT_WEBHOOK_URL)", {
        ...submission,
        message: submission.message.slice(0, 180),
      });

      return json({
        ok: true,
        message: "Message captured in development mode.",
      });
    }

    return json(
      {
        ok: false,
        error: "delivery_unavailable",
        message: "Contact delivery is temporarily unavailable. Please email hello@pineupple.com.",
      },
      503,
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        type: "contact_submission",
        submission,
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("[contact] webhook delivery failed", {
        status: response.status,
        statusText: response.statusText,
      });

      return json(
        {
          ok: false,
          error: "delivery_failed",
          message: "We could not deliver your message right now. Please try again shortly.",
        },
        502,
      );
    }

    return json({
      ok: true,
      message: "Thanks - we will reply within one business day.",
    });
  } catch (error) {
    const reason = error instanceof Error ? error.name : "unknown";
    console.error("[contact] webhook request error", { reason });

    return json(
      {
        ok: false,
        error: "delivery_failed",
        message: "We could not deliver your message right now. Please try again shortly.",
      },
      502,
    );
  } finally {
    clearTimeout(timeout);
  }
}
