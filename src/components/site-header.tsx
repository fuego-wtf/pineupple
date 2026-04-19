"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandLogo } from "@/components/brand-logo";
import { Container } from "@/components/container";
import { cn } from "@/lib/cn";

const navLinks = [
  { href: "/mobile-app", label: "The app" },
  { href: "/plans", label: "Plans" },
  { href: "/hr-platform", label: "For teams" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <Container className="site-nav">
        <Link href="/" aria-label="Pineupple home" className="brand-link pine-focus-visible">
          <BrandLogo />
        </Link>

        <nav className="site-nav-links" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn("site-nav-link pine-focus-visible", isActive && "is-active")}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/mobile-app" className="site-nav-cta pine-focus-visible">
          Start your journey
        </Link>
      </Container>
    </header>
  );
}
