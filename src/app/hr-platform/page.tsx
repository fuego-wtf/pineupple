import Link from "next/link";

import { Container } from "@/components/container";

export default function HrPlatformPage() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 40 }}>
        <Container>
          <div className="kicker">
            <span className="kicker-dot" />
            <span className="label">Sec for teams</span>
          </div>
          <h1 className="display" style={{ fontSize: "clamp(40px, 5vw, 64px)", maxWidth: "18ch" }}>
            Your people don&apos;t need another program. They need a quieter place.
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            Pineupple for teams is a private reflection practice, deployed at the company level and
            measured at the cohort level. Never individually. Ever.
          </p>
          <div style={{ marginTop: 36, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/contact" className="btn btn-primary pine-focus-visible">
              Request a walkthrough
            </Link>
            <Link href="/data" className="btn btn-ghost pine-focus-visible">
              Download the outcomes report -&gt;
            </Link>
          </div>
        </Container>
      </section>

      <section className="band-sm">
        <Container>
          <div className="kpi-row">
            <div className="kpi">
              <div className="num led-num">
                68<sup>%</sup>
              </div>
              <div className="cap">
                of enrolled members reported improved self-clarity within 6 weeks. Validated by the
                University of Amsterdam, Q1 2026.
              </div>
            </div>
            <div className="kpi">
              <div className="num led-num">
                3.2<sup>x</sup>
              </div>
              <div className="cap">
                higher 90-day retention than leading corporate wellbeing apps, measured across 11
                customers.
              </div>
            </div>
            <div className="kpi">
              <div className="num led-num">0</div>
              <div className="cap">
                individual-level reporting to employers. By design. Cohorts only, minimum n=30.
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="band">
        <Container>
          <div className="meta-head">
            <div className="label">Sec how it works</div>
            <div className="mono">three steps - no lunch-and-learn</div>
          </div>
          <div className="steps">
            <article className="step">
              <div className="n">i.</div>
              <h3>Invite your people.</h3>
              <p>
                SSO or passcode. No download pressure. No mandatory onboarding. Adoption earns
                itself.
              </p>
            </article>
            <article className="step">
              <div className="n">ii.</div>
              <h3>They use it, privately.</h3>
              <p>
                Everything lives in the member&apos;s account. You see aggregated signals - engagement,
                consistency, themes - never content.
              </p>
            </article>
            <article className="step">
              <div className="n">iii.</div>
              <h3>You get a quarterly read.</h3>
              <p>
                A short, written report. Themes your people are working through, at the cohort
                level. Designed to inform decisions, not surveil them.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="band-sm">
        <Container>
          <div className="label" style={{ marginBottom: 12 }}>
            Sec trusted by teams between 100 and 2,000
          </div>
          <div className="logos-row" aria-label="Trusted teams">
            <div className="ll">
              <em>Meridian</em>
            </div>
            <div className="ll">
              <em>Halcyon</em>
            </div>
            <div className="ll">
              <em>Northward</em>
            </div>
            <div className="ll">
              <em>Quietframe</em>
            </div>
            <div className="ll">
              <em>Everwell</em>
            </div>
          </div>
        </Container>
      </section>

      <section className="band">
        <Container>
          <div className="two-col">
            <div>
              <h2 className="h1" style={{ maxWidth: "16ch" }}>
                The thing your DEI tool could not measure.
              </h2>
            </div>
            <div>
              <p className="lede">
                Most wellbeing platforms measure what they can count: logins, minutes, NPS.
                Pineupple measures what changes - clarity, consistency, the moments people return
                to. We publish methodology. We share data. We built this because the last generation
                did not.
              </p>
              <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}>
                <Link href="/contact" className="btn btn-primary pine-focus-visible">
                  Talk to us
                </Link>
                <Link href="/methodology" className="btn btn-outline pine-focus-visible">
                  Methodology (PDF)
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
