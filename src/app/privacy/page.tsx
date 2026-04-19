import Link from "next/link";

import { Container } from "@/components/container";

export default function PrivacyPage() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 30 }}>
        <Container>
          <div className="kicker">
            <span className="kicker-dot" />
            <span className="label">Sec privacy</span>
          </div>
          <h1 className="display" style={{ fontSize: "clamp(40px, 5vw, 62px)", maxWidth: "15ch" }}>
            Your reflections stay yours.
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            Pineupple is designed for private writing. We keep collection minimal, encryption
            strict, and sharing opt-in.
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
              <h3>What we collect</h3>
              <p>Account basics, security events, billing metadata, and app usage telemetry.</p>
            </article>
            <article className="step">
              <div className="n">02</div>
              <h3>What we do not sell</h3>
              <p>We do not sell personal data. We do not broker user profiles to advertisers.</p>
            </article>
            <article className="step">
              <div className="n">03</div>
              <h3>Who can access data</h3>
              <p>Only authorized staff with least-privilege controls and audited access logs.</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="band-sm">
        <Container>
          <div className="two-col">
            <div>
              <h2 className="h1" style={{ maxWidth: "14ch" }}>
                Your controls
              </h2>
            </div>
            <div>
              <p className="lede">
                You can request access, correction, export, or deletion. We process requests
                within legal windows under GDPR and KVKK.
              </p>
              <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/data" className="btn btn-outline pine-focus-visible">
                  Data rights
                </Link>
                <Link href="/terms" className="btn btn-ghost pine-focus-visible">
                  Terms
                </Link>
                <a href="mailto:privacy@pineupple.com" className="btn btn-primary pine-focus-visible">
                  privacy@pineupple.com
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
