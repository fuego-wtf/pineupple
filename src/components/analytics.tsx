"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const ANALYTICS_ENABLED = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true";
const ANALYTICS_ENDPOINT = process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT;

function sendPageView(endpoint: string, payload: Record<string, string | null>) {
  const body = JSON.stringify(payload);

  if (navigator.sendBeacon) {
    const accepted = navigator.sendBeacon(
      endpoint,
      new Blob([body], { type: "application/json" }),
    );

    if (accepted) {
      return;
    }
  }

  void fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    keepalive: true,
    mode: "cors",
    credentials: "omit",
  }).catch(() => undefined);
}

export function Analytics() {
  const pathname = usePathname();
  const lastPathRef = useRef<string>("");

  useEffect(() => {
    if (!ANALYTICS_ENABLED || !ANALYTICS_ENDPOINT) {
      return;
    }

    const query = typeof window !== "undefined" ? window.location.search : "";
    const path = query ? `${pathname}${query}` : pathname;

    if (lastPathRef.current === path) {
      return;
    }

    lastPathRef.current = path;

    sendPageView(ANALYTICS_ENDPOINT, {
      path,
      title: document.title || null,
      referrer: document.referrer || null,
      ts: new Date().toISOString(),
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone || null,
      lang: navigator.language || null,
    });
  }, [pathname]);

  return null;
}
