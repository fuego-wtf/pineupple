import Link from "next/link";

import { Container } from "@/components/container";

function StoreButtons() {
  return (
    <div className="dark-ctas">
      <Link href="/mobile-app" className="btn-store pine-focus-visible">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M17.05 12.54c-.02-2.5 2.04-3.7 2.13-3.76-1.16-1.7-2.97-1.93-3.61-1.96-1.54-.16-3 .9-3.78.9-.78 0-1.97-.88-3.24-.86-1.67.02-3.21.97-4.07 2.46-1.74 3.01-.45 7.47 1.25 9.92.83 1.2 1.81 2.54 3.1 2.49 1.25-.05 1.72-.8 3.23-.8 1.5 0 1.93.8 3.25.78 1.34-.02 2.19-1.21 3.01-2.42.95-1.39 1.34-2.74 1.36-2.81-.03-.01-2.61-1-2.63-3.94zM14.6 5.16c.69-.83 1.15-1.99 1.02-3.14-.99.04-2.18.66-2.89 1.49-.64.74-1.2 1.92-1.05 3.05 1.1.09 2.23-.56 2.92-1.4z" />
        </svg>
        <span>
          <small>Download on the</small>
          <strong>App Store</strong>
        </span>
      </Link>
      <Link href="/mobile-app" className="btn-store pine-focus-visible">
        <svg width="20" height="22" viewBox="0 0 24 26" fill="none" aria-hidden>
          <path d="M3 1.5v23l13-11.5L3 1.5z" fill="currentColor" />
        </svg>
        <span>
          <small>Get it on</small>
          <strong>Google Play</strong>
        </span>
      </Link>
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <Container>
          <div className="hero-shell">
            <div className="hero-copy">
              <div className="kicker">
                <span className="kicker-dot" />
                <span className="label">A reflection partner - not an app, not a chatbot</span>
              </div>
              <h1 className="display" style={{ maxWidth: "13ch" }}>
                What if you could talk to the <em>person you&apos;re becoming?</em>
              </h1>
              <p className="lede hero-qualifier">
                Pineupple is a quiet place to say the thing you haven&apos;t said yet. Private by design,
                human in tone, built by people who have been there.
              </p>
              <div className="trust-row" aria-label="Trust highlights">
                <span>Invitation-based</span>
                <span className="dot" />
                <span>No ads. Ever.</span>
                <span className="dot" />
                <span>End-to-end encrypted</span>
                <span className="dot" />
                <span>Delete everything, anytime</span>
              </div>
            </div>

            <aside className="hero-edge" aria-label="Hero right panel">
              <div className="atelier-scene">
                <article className="atelier-card">
                  <div className="atelier-head">
                    <span>Session 0412</span>
                    <span>Private</span>
                  </div>

                  <h3>A quiet thread.</h3>
                  <p>Not journaling. A reflection partner that asks one honest question at a time.</p>

                  <div className="atelier-lines" aria-label="Sample interaction">
                    <p>
                      <span>You</span>I kept saying I&apos;m fine.
                    </p>
                    <p>
                      <span>Pineupple</span>What did that sentence protect?
                    </p>
                  </div>

                  <div className="atelier-foot">
                    <span>Late November · encrypted sample</span>
                    <button type="button">Read sample</button>
                  </div>
                </article>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <Container>
        <div className="section-rule" />
      </Container>

      <section className="proof">
        <Container>
          <div className="proof-grid">
            <aside className="proof-note">
              <div className="label">
                <span className="num">Sec 01</span>
                A moment, transcribed
              </div>
              <h2 className="h2" style={{ marginTop: 24 }}>
                Not a feature tour. <em>Evidence.</em>
              </h2>
              <p className="lede" style={{ marginTop: 22 }}>
                A fragment from a real reflection session, rendered here with the same typographic
                care we give it on device. Nothing about this is decorative.
              </p>
              <p
                className="mono"
                style={{ marginTop: 32, paddingTop: 18, borderTop: "1px solid var(--border)", color: "var(--ink-4)" }}
              >
                shared with permission &middot; name redacted
              </p>
            </aside>

            <article className="session">
              <span className="button-dot" aria-hidden />
              <div className="session-head">
                <span className="led-num">SESSION.0412 &middot; 00:23</span>
                <span className="dotrow" aria-hidden>
                  <span />
                  <span />
                  <span className="live" />
                </span>
              </div>
              <div className="line">
                <span className="who">You</span>I keep telling people I&apos;m fine, and then I go home
                and I&apos;m not.
              </div>
              <div className="line reply">
                <span className="who">Pineupple</span>What would it cost you to tell <em>one</em> of
                them the truth?
              </div>
              <div className="line">
                <span className="who">You</span>I don&apos;t know. It feels like it would change the
                shape of the room.
              </div>
              <div className="line reply">
                <span className="who">Pineupple</span>So you&apos;re not protecting them. You&apos;re
                protecting the shape.
              </div>
            </article>
          </div>
        </Container>
      </section>

      <section className="dark">
        <Container>
          <div className="label on-dark">
            <span className="num" style={{ color: "var(--on-dark)" }}>
              Sec 02
            </span>
            Growth happens in the dark
          </div>
          <h2 className="dark-stmt">
            The things that change you are not said <em>out loud.</em>{" "}
            <span className="muted">Pineupple is the room where they can be.</span>
          </h2>

          <div className="dark-body">
            <div className="dark-text">
              <p>
                Most of what matters happens before language arrives. A thought, half-formed. A
                resentment you haven&apos;t named. A promise you keep almost making to yourself.
              </p>
              <p>
                Pineupple is designed for that space - the place before journaling, before therapy,
                before you&apos;re ready to be seen.
              </p>
              <StoreButtons />
              <p className="mono" style={{ marginTop: 22, color: "var(--on-dark-3)" }}>
                free &middot; no card required &middot; ios 16+ / android 12+
              </p>
            </div>

            <div className="fragment-card">
              <div className="meta">
                <span>thread &middot; late november</span>
                <span>encrypted</span>
              </div>
              <div className="q">what do I keep not saying?</div>
              <div className="a">
                that I&apos;m tired of <em>being the one who understands</em>.
              </div>
              <div className="a">
                that I want someone to ask me the question for once
                <span className="pulse" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="band">
        <Container>
          <div className="meta-head">
            <div className="label">
              <span className="num">Sec 03</span>
              In their own words
            </div>
            <div className="mono">n=412 - invited members - anonymized</div>
          </div>

          <div className="three-col">
            <blockquote className="qt">
              <span className="qmark">&ldquo;</span>
              <p>I do not talk to it every day. I talk to it on the days I cannot talk to anyone else.</p>
              <div className="attrib">M., 34 - London</div>
            </blockquote>

            <blockquote className="qt">
              <span className="qmark">&ldquo;</span>
              <p>
                The first app I have kept past a week. It does not <em>want</em> anything from me.
              </p>
              <div className="attrib">D., 29 - Berlin</div>
            </blockquote>

            <blockquote className="qt">
              <span className="qmark">&ldquo;</span>
              <p>Useful in a way I did not expect. Less advice. More mirror.</p>
              <div className="attrib">S., 41 - Istanbul</div>
            </blockquote>
          </div>
        </Container>
      </section>

      <Container>
        <div className="section-rule" />
      </Container>

      <section className="band-sm">
        <Container>
          <div className="two-col" style={{ alignItems: "center" }}>
            <div>
              <div className="label">
                <span className="num">Sec 04</span>
                For organizations
              </div>
              <h2 className="h1" style={{ marginTop: 20, maxWidth: "16ch" }}>
                A quieter way to support the people doing the work.
              </h2>
            </div>

            <div>
              <p className="lede">
                Pineupple for teams gives your people a private reflection practice - without the
                performance of a wellness program. Measured at the cohort level. Never at the
                individual.
              </p>
              <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}>
                <Link href="/hr-platform" className="btn btn-primary pine-focus-visible">
                  Talk to us
                </Link>
                <Link href="/hr-platform" className="btn btn-ghost pine-focus-visible">
                  Read the outcomes report -&gt;
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
