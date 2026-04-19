import Link from "next/link";

import { Container } from "@/components/container";

export default function CareersPage() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 36 }}>
        <Container>
          <div className="kicker">
            <span className="kicker-dot" />
            <span className="label">Sec careers</span>
          </div>
          <h1 className="display" style={{ fontSize: "clamp(40px, 5vw, 64px)", maxWidth: "16ch" }}>
            Come build the quietest product in a loud category.
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            We are a small team across Istanbul and Amsterdam. We care about depth, craft, and
            emotional safety more than shipping theater.
          </p>
        </Container>
      </section>

      <section className="band-sm" style={{ paddingTop: 0 }}>
        <Container>
          <div className="meta-head">
            <div className="label">Sec open roles</div>
            <div className="mono">updated weekly</div>
          </div>
          <div className="steps">
            <article className="step">
              <div className="n">01</div>
              <h3>Senior product designer</h3>
              <p>Own end-to-end flows for reflection, trust, and long-term retention.</p>
            </article>
            <article className="step">
              <div className="n">02</div>
              <h3>Founding iOS engineer</h3>
              <p>Build native interaction quality that feels invisible and human.</p>
            </article>
            <article className="step">
              <div className="n">03</div>
              <h3>Research operations lead</h3>
              <p>Run participant studies and keep outcome reporting disciplined and ethical.</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="band-sm">
        <Container className="text-center">
          <h2 className="h1" style={{ maxWidth: "20ch", margin: "0 auto" }}>
            If this sounds like your kind of pace, write us.
          </h2>
          <p className="lede" style={{ marginTop: 16, marginInline: "auto", maxWidth: "42ch" }}>
            Send your LinkedIn, portfolio, or a short note about what you would fix first.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:careers@pineupple.com" className="btn btn-primary pine-focus-visible">
              careers@pineupple.com
            </a>
            <Link href="/contact" className="btn btn-outline pine-focus-visible">
              Contact form
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
