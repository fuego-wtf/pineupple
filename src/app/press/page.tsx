import Link from "next/link";

import { Container } from "@/components/container";

export default function PressPage() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 36 }}>
        <Container>
          <div className="kicker">
            <span className="kicker-dot" />
            <span className="label">Sec press</span>
          </div>
          <h1 className="display" style={{ fontSize: "clamp(40px, 5vw, 64px)", maxWidth: "16ch" }}>
            Press resources, without the spin.
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            Pineupple is a private reflection partner, not a social feed and not a chatbot. If
            you are reporting on mental fitness, product design, or privacy, we can help.
          </p>
        </Container>
      </section>

      <section className="band-sm" style={{ paddingTop: 0 }}>
        <Container>
          <div className="meta-head">
            <div className="label">Sec media kit</div>
            <div className="mono">facts, logos, founder bios, product visuals</div>
          </div>
          <div className="steps">
            <article className="step">
              <div className="n">i.</div>
              <h3>Company factsheet</h3>
              <p>Founding story, mission, and current availability across markets.</p>
            </article>
            <article className="step">
              <div className="n">ii.</div>
              <h3>Outcome highlights</h3>
              <p>Cohort-level data summaries and methodology notes for responsible coverage.</p>
            </article>
            <article className="step">
              <div className="n">iii.</div>
              <h3>Brand assets</h3>
              <p>Wordmark, icon, and approved product captures in dark and light contexts.</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="band-sm">
        <Container>
          <div className="two-col">
            <div>
              <h2 className="h1" style={{ maxWidth: "16ch" }}>
                Interview requests
              </h2>
            </div>
            <div>
              <p className="lede">
                For interviews, quotes, or podcast appearances, send deadline and angle in the
                first message. We reply quickly and keep it direct.
              </p>
              <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="mailto:press@pineupple.com" className="btn btn-primary pine-focus-visible">
                  press@pineupple.com
                </a>
                <Link href="/data" className="btn btn-outline pine-focus-visible">
                  Outcomes report notes
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
