import Link from "next/link";

import { Container } from "@/components/container";

export default function SecurityPage() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 30 }}>
        <Container>
          <div className="kicker">
            <span className="kicker-dot" />
            <span className="label">Sec security</span>
          </div>
          <h1 className="display" style={{ fontSize: "clamp(40px, 5vw, 62px)", maxWidth: "16ch" }}>
            Security posture and operating controls.
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            Privacy starts with architecture. Security keeps it real in production.
          </p>
        </Container>
      </section>

      <section className="band-sm" style={{ paddingTop: 0 }}>
        <Container>
          <div className="steps">
            <article className="step">
              <div className="n">i.</div>
              <h3>Encryption</h3>
              <p>Data is encrypted in transit with TLS and encrypted at rest using managed keys.</p>
            </article>
            <article className="step">
              <div className="n">ii.</div>
              <h3>Access controls</h3>
              <p>Role-based access, hardware-backed MFA, and least-privilege production access.</p>
            </article>
            <article className="step">
              <div className="n">iii.</div>
              <h3>Monitoring and response</h3>
              <p>Centralized logging, alerting, and incident runbooks with defined response windows.</p>
            </article>
            <article className="step">
              <div className="n">iv.</div>
              <h3>Testing and hardening</h3>
              <p>Continuous dependency scanning, patch SLAs, and recurring external testing.</p>
            </article>
            <article className="step">
              <div className="n">v.</div>
              <h3>Vendor review</h3>
              <p>Subprocessors are reviewed for security posture, contractual controls, and scope.</p>
            </article>
            <article className="step">
              <div className="n">vi.</div>
              <h3>Responsible disclosure</h3>
              <p>Report vulnerabilities privately and we will acknowledge, triage, and respond fast.</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="band-sm">
        <Container>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="mailto:security@pineupple.com" className="btn btn-primary pine-focus-visible">
              security@pineupple.com
            </a>
            <Link href="/privacy" className="btn btn-outline pine-focus-visible">
              Privacy
            </Link>
            <Link href="/data" className="btn btn-outline pine-focus-visible">
              Data handling
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
