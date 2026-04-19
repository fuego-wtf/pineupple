import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function getHealthPayload() {
  const now = new Date();

  return {
    status: "ok",
    service: "pineupple-web",
    timestamp: now.toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    env: process.env.NEXT_PUBLIC_APP_ENV ?? process.env.NODE_ENV ?? "unknown",
    release: process.env.RELEASE_SHA ?? "unknown",
    region: process.env.DEPLOY_REGION ?? "unknown",
    checks: {
      contactWebhookConfigured: Boolean(process.env.CONTACT_WEBHOOK_URL),
    },
  };
}

export async function GET() {
  return NextResponse.json(getHealthPayload(), {
    status: 200,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}

export async function HEAD() {
  return new Response(null, {
    status: 200,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}
