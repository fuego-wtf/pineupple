import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6 fill-current">
      <path d="M16.27 12.85c.02 2.5 2.2 3.33 2.22 3.34-.02.06-.35 1.2-1.14 2.38-.68 1.01-1.39 2.02-2.5 2.04-1.1.02-1.45-.65-2.7-.65-1.26 0-1.65.63-2.68.67-1.06.04-1.87-1.07-2.55-2.08-1.4-2.03-2.47-5.73-1.03-8.23.72-1.25 2.01-2.04 3.4-2.06 1.05-.02 2.05.71 2.7.71.66 0 1.88-.88 3.16-.75.54.02 2.06.22 3.03 1.63-.08.05-1.81 1.05-1.79 3Zm-2.15-5.24c.57-.7.95-1.67.85-2.64-.82.03-1.8.55-2.39 1.24-.52.6-.98 1.58-.85 2.52.91.07 1.83-.46 2.39-1.12Z" />
    </svg>
  );
}

function GooglePlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6">
      <path d="M4.2 3.2 13.8 12 4.2 20.8a1.8 1.8 0 0 1-.2-.8V4a1.8 1.8 0 0 1 .2-.8Z" fill="#00D2FF" />
      <path d="m14.9 13 2.6 2.4L7.9 21l7-8Z" fill="#00A651" />
      <path d="m14.9 11 2.6-2.4L7.9 3l7 8Z" fill="#FFB900" />
      <path d="M17.5 8.6c1.6 1.4 2.5 2.1 2.5 2.1.7.6.7 1.6 0 2.2 0 0-.9.7-2.5 2.1L14.9 13c.5-.5.5-1.5 0-2l2.6-2.4Z" fill="#FF3D57" />
    </svg>
  );
}

function StoreButton({
  href,
  kicker,
  title,
  icon,
  size,
  fullWidthOnMobile,
  className,
  variant,
}: {
  href: string;
  kicker: string;
  title: string;
  icon: ReactNode;
  size: "default" | "compact";
  fullWidthOnMobile?: boolean;
  className?: string;
  variant: "dark" | "light";
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${kicker} ${title}`}
      className={cn(
        "group relative inline-flex items-center gap-3 rounded-[18px] border px-4 text-left transition-[background-color,border-color,box-shadow,opacity] duration-200 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pine-leaf)] focus-visible:ring-offset-2",
        size === "compact" ? "min-h-[62px] py-2.5" : "min-h-[70px] py-3 sm:min-h-[72px]",
        fullWidthOnMobile ? "w-full sm:w-auto sm:min-w-[206px]" : "min-w-[198px]",
        variant === "dark"
          ? "border-[#0b0d13] bg-[linear-gradient(180deg,#252b36_0%,#0f1118_100%)] text-white shadow-[0_12px_26px_rgba(10,12,18,0.32)] hover:shadow-[0_18px_34px_rgba(10,12,18,0.38)]"
          : "border-[var(--pine-border)] bg-[linear-gradient(180deg,#ffffff_0%,#f8f8f8_100%)] text-[var(--pine-ink)] shadow-[0_10px_24px_rgba(20,21,26,0.08)] hover:shadow-[0_16px_30px_rgba(20,21,26,0.12)]",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[18px] opacity-0 transition-opacity duration-200 group-hover:opacity-100",
          variant === "dark"
            ? "bg-[linear-gradient(140deg,rgba(255,255,255,0.11),transparent_40%)]"
            : "bg-[linear-gradient(140deg,rgba(255,255,255,0.9),transparent_46%)]",
        )}
      />
      <span
        className={cn(
          "relative z-10 inline-flex shrink-0 items-center justify-center rounded-xl border transition-colors",
          size === "compact" ? "h-10 w-10" : "h-10 w-10 sm:h-11 sm:w-11",
          variant === "dark"
            ? "border-white/20 bg-white/10 text-white"
            : "border-black/10 bg-white text-[var(--pine-deep)]",
        )}
      >
        {icon}
      </span>
      <span className="relative z-10 flex min-w-0 flex-col">
        <span
          className={cn(
            "block whitespace-nowrap font-semibold uppercase leading-none tracking-[0.15em]",
            size === "compact" ? "text-[9px]" : "text-[9px] sm:text-[10px]",
            variant === "dark" ? "text-white/70" : "text-[var(--pine-muted-dark)]",
          )}
        >
          {kicker}
        </span>
        <span
          className={cn(
            "mt-1 block whitespace-nowrap font-semibold leading-none tracking-[-0.02em]",
            size === "compact" ? "text-[17px]" : "text-[18px] sm:text-[19px]",
          )}
        >
          {title}
        </span>
      </span>
    </Link>
  );
}

type StoreButtonsProps = {
  className?: string;
  buttonClassName?: string;
  stackOnMobile?: boolean;
  fullWidthOnMobile?: boolean;
  size?: "default" | "compact";
};

export function StoreButtons({
  className,
  buttonClassName,
  stackOnMobile = false,
  fullWidthOnMobile,
  size = "default",
}: StoreButtonsProps = {}) {
  const shouldBeFullWidth = fullWidthOnMobile ?? stackOnMobile;

  return (
    <div
      className={cn(
        "flex gap-3 sm:gap-4",
        stackOnMobile ? "w-full flex-col sm:w-auto sm:flex-row sm:items-center" : "flex-wrap items-center",
        className,
      )}
    >
      <StoreButton
        href="https://apps.apple.com"
        kicker="Download on the"
        title="App Store"
        icon={<AppleIcon />}
        variant="dark"
        size={size}
        fullWidthOnMobile={shouldBeFullWidth}
        className={buttonClassName}
      />
      <StoreButton
        href="https://play.google.com"
        kicker="Get it on"
        title="Google Play"
        icon={<GooglePlayIcon />}
        variant="light"
        size={size}
        fullWidthOnMobile={shouldBeFullWidth}
        className={buttonClassName}
      />
    </div>
  );
}
