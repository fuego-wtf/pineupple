import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { Container } from "@/components/container";

export default function SystemPage() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 32 }}>
        <Container>
          <div className="kicker">
            <span className="kicker-dot" />
            <span className="label">Sec design system</span>
          </div>
          <h1 className="display" style={{ fontSize: "clamp(40px, 5vw, 64px)", maxWidth: "20ch" }}>
            Tokens, components, and the rules we keep to.
          </h1>
        </Container>
      </section>

      <section className="band-sm">
        <Container>
          <div className="meta-head">
            <div className="label">Sec logo</div>
            <div className="mono">wordmark + mark - italic upple</div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div
              className="ds-card"
              style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 220, background: "var(--surface-1)" }}
            >
              <BrandLogo className="scale-[1.5]" />
            </div>
            <div
              className="ds-card"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 220,
                background: "var(--dark-0)",
                color: "var(--on-dark)",
                borderColor: "var(--dark-0)",
              }}
            >
              <BrandLogo inverted className="scale-[1.5]" />
            </div>
          </div>
        </Container>
      </section>

      <section className="band-sm">
        <Container>
          <div className="meta-head">
            <div className="label">Sec type</div>
            <div className="mono">Newsreader display - Inter body - JetBrains Mono metadata</div>
          </div>

          <div className="ds-type">
            <span className="tag">display</span>
            <div>
              <h2 className="display" style={{ fontSize: 64, lineHeight: 1.02 }}>
                The conversation you <em>cannot have</em>.
              </h2>
              <div className="spec" style={{ marginTop: 12 }}>
                <span>Newsreader</span>
                <span>400</span>
                <span>-0.02em</span>
              </div>
            </div>
          </div>

          <div className="ds-type">
            <span className="tag">body</span>
            <div>
              <p className="lede" style={{ fontSize: 17, maxWidth: "60ch" }}>
                Pineupple is designed for the space before language arrives. A thought,
                half-formed. A resentment you have not named.
              </p>
              <div className="spec" style={{ marginTop: 12 }}>
                <span>Inter</span>
                <span>300 / 400</span>
                <span>-0.01em</span>
              </div>
            </div>
          </div>

          <div className="ds-type">
            <span className="tag">label</span>
            <div>
              <div className="label">Sec 01 a moment, transcribed</div>
              <div className="spec" style={{ marginTop: 12 }}>
                <span>Inter</span>
                <span>500</span>
                <span>+0.14em</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="band-sm">
        <Container>
          <div className="meta-head">
            <div className="label">Sec color</div>
            <div className="mono">accent under ten percent of visual surface</div>
          </div>

          <div className="ds-grid">
            {[
              ["surface-0", "#f4f1ea"],
              ["surface-1", "#eee9de"],
              ["dark-0", "#0e0f0d"],
              ["accent", "#e8462c"],
              ["ink", "#14151a"],
              ["ink-2", "#3a3a36"],
              ["ink-3", "#6b6a63"],
              ["border", "#dad3c2"],
            ].map(([label, color]) => (
              <div key={label} className="ds-card">
                <div
                  style={{
                    height: 84,
                    borderRadius: "var(--radius)",
                    marginBottom: 14,
                    border: "1px solid var(--border)",
                    background: color,
                  }}
                />
                <div className="mono">{label}</div>
                <div className="small">{color}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <Link href="/" className="btn btn-outline pine-focus-visible">
              Back home
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
