import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { Container } from "@/components/container";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="pine-focus-visible inline-flex rounded-[2px]">
              <BrandLogo />
            </Link>
            <p>A reflection partner. Not an app, not a chatbot. Built in Istanbul and Amsterdam.</p>
          </div>

          <div>
            <h4>Product</h4>
            <ul>
              <li>
                <Link href="/mobile-app" className="pine-focus-visible">
                  The app
                </Link>
              </li>
              <li>
                <Link href="/plans" className="pine-focus-visible">
                  Plans
                </Link>
              </li>
              <li>
                <Link href="/hr-platform" className="pine-focus-visible">
                  For teams
                </Link>
              </li>
              <li>
                <Link href="/system" className="pine-focus-visible">
                  Design system
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <Link href="/contact" className="pine-focus-visible">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/methodology" className="pine-focus-visible">
                  Methodology
                </Link>
              </li>
              <li>
                <Link href="/careers" className="pine-focus-visible">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/press" className="pine-focus-visible">
                  Press
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Legal</h4>
            <ul>
              <li>
                <Link href="/privacy" className="pine-focus-visible">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="pine-focus-visible">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/security" className="pine-focus-visible">
                  Security
                </Link>
              </li>
              <li>
                <Link href="/data" className="pine-focus-visible">
                  Data (GDPR / KVKK)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-legal">
          <span>Copyright 2026 Pineupple - Fuego Labs</span>
          <span>Made slow, on purpose.</span>
        </div>
      </Container>
    </footer>
  );
}
