import Link from "next/link";

import { Container } from "@/components/container";

export default function MethodologyPage() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 36 }}>
        <Container>
          <div className="kicker">
            <span className="kicker-dot" />
            <span className="label">Sec methodology</span>
          </div>
          <h1 className="display" style={{ fontSize: "clamp(40px, 5vw, 64px)", maxWidth: "18ch" }}>
            We measure change without reading private words.
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            Pineupple is built to protect the conversation itself. Our methodology tracks practice,
            consistency, and self-reported shifts. It does not inspect personal reflections.
          </p>
        </Container>
      </section>

      <section className="band-sm" style={{ paddingTop: 0 }}>
        <Container>
          <div className="meta-head">
            <div className="label">Sec measurement model</div>
            <div className="mono">engagement + continuity + reflective depth</div>
          </div>
          <div className="steps">
            <article className="step">
              <div className="n">i.</div>
              <h3>Practice cadence</h3>
              <p>How often someone returns to write, over rolling 7, 30, and 90-day windows.</p>
            </article>
            <article className="step">
              <div className="n">ii.</div>
              <h3>Continuity signals</h3>
              <p>Whether people sustain reflection behavior, not just complete one intense week.</p>
            </article>
            <article className="step">
              <div className="n">iii.</div>
              <h3>Optional self-checks</h3>
              <p>
                Short prompts that members can answer privately to benchmark clarity and emotional
                steadiness over time.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="band-sm">
        <Container>
          <div className="two-col">
            <div>
              <h2 className="h1" style={{ maxWidth: "16ch" }}>
                What we never do.
              </h2>
            </div>
            <div>
              <p className="lede">
                We do not read thread content for scoring. We do not sell profile data. We do not
                create employer-facing individual dashboards. The line is clear, and we keep it.
              </p>
              <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/data" className="btn btn-outline pine-focus-visible">
                  Data policy
                </Link>
                <Link href="/contact" className="btn btn-primary pine-focus-visible">
                  Ask for the full brief
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
