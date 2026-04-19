import Link from "next/link";

import { Container } from "@/components/container";

export default function DataPage() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 30 }}>
        <Container>
          <div className="kicker">
            <span className="kicker-dot" />
            <span className="label">Sec data</span>
          </div>
          <h1 className="display" style={{ fontSize: "clamp(40px, 5vw, 62px)", maxWidth: "15ch" }}>
            Data rights under GDPR and KVKK.
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            This page outlines categories we process, legal basis, retention windows, and how to
            request access, export, correction, or deletion.
          </p>
        </Container>
      </section>

      <section className="band-sm" style={{ paddingTop: 0 }}>
        <Container>
          <div className="steps">
            <article className="step">
              <div className="n">01</div>
              <h3>Processed categories</h3>
              <p>Identity details, account metadata, billing events, and encrypted product data.</p>
            </article>
            <article className="step">
              <div className="n">02</div>
              <h3>Legal basis</h3>
              <p>Contract performance, legitimate interest, legal obligations, and explicit consent.</p>
            </article>
            <article className="step">
              <div className="n">03</div>
              <h3>Retention windows</h3>
              <p>Only as long as required for service delivery, legal compliance, and fraud control.</p>
            </article>
            <article className="step">
              <div className="n">04</div>
              <h3>Cross-border transfers</h3>
              <p>Controlled via contractual safeguards and processor agreements where required.</p>
            </article>
            <article className="step">
              <div className="n">05</div>
              <h3>Outcomes reporting</h3>
              <p>Team reports are aggregate-only, with minimum cohort thresholds and no individual readout.</p>
            </article>
            <article className="step">
              <div className="n">06</div>
              <h3>Request channel</h3>
              <p>Use the contact form or email our privacy team to submit a rights request.</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="band-sm">
        <Container>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="mailto:privacy@pineupple.com" className="btn btn-primary pine-focus-visible">
              Request data action
            </a>
            <Link href="/methodology" className="btn btn-outline pine-focus-visible">
              Methodology
            </Link>
            <Link href="/privacy" className="btn btn-outline pine-focus-visible">
              Privacy policy
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
