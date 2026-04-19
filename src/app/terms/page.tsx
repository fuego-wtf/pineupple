import Link from "next/link";

import { Container } from "@/components/container";

export default function TermsPage() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 30 }}>
        <Container>
          <div className="kicker">
            <span className="kicker-dot" />
            <span className="label">Sec terms</span>
          </div>
          <h1 className="display" style={{ fontSize: "clamp(40px, 5vw, 62px)", maxWidth: "14ch" }}>
            Terms of use, in plain language.
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            These terms govern access to Pineupple web and mobile services. By using the product,
            you agree to the conditions below.
          </p>
          <p className="small" style={{ marginTop: 16 }}>
            Last updated: April 18, 2026
          </p>
        </Container>
      </section>

      <section className="band-sm" style={{ paddingTop: 0 }}>
        <Container>
          <div className="steps">
            <article className="step">
              <div className="n">01</div>
              <h3>Eligibility and account security</h3>
              <p>You must provide accurate account information and keep credentials secure.</p>
            </article>
            <article className="step">
              <div className="n">02</div>
              <h3>Acceptable use</h3>
              <p>No unlawful content, abuse, scraping, reverse engineering, or service disruption.</p>
            </article>
            <article className="step">
              <div className="n">03</div>
              <h3>Billing and cancellations</h3>
              <p>Paid plans renew automatically until canceled. You can cancel at any time.</p>
            </article>
            <article className="step">
              <div className="n">04</div>
              <h3>Termination</h3>
              <p>We may suspend accounts for material violations or abuse of platform security.</p>
            </article>
            <article className="step">
              <div className="n">05</div>
              <h3>Liability limits</h3>
              <p>Service is provided as-is within applicable law and explicit contract commitments.</p>
            </article>
            <article className="step">
              <div className="n">06</div>
              <h3>Governing framework</h3>
              <p>Contract interpretation follows governing law set in your order form or MSA.</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="band-sm">
        <Container>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/privacy" className="btn btn-outline pine-focus-visible">
              Privacy
            </Link>
            <Link href="/security" className="btn btn-outline pine-focus-visible">
              Security
            </Link>
            <Link href="/contact" className="btn btn-primary pine-focus-visible">
              Contract questions
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
