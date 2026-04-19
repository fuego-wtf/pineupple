import Link from "next/link";

import { Container } from "@/components/container";

export default function OtherPage() {
  return (
    <main>
      <section className="band">
        <Container>
          <div className="kicker">
            <span className="kicker-dot" />
            <span className="label">Sec notes</span>
          </div>
          <h1 className="h1" style={{ maxWidth: "16ch" }}>
            Methodology, legal, and implementation notes.
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            This area collects reference material linked from Pineupple pages. It is intentionally
            low-noise and text-first.
          </p>

          <div style={{ marginTop: 40, display: "grid", gap: 14 }}>
            <Link href="/hr-platform" className="btn btn-outline pine-focus-visible" style={{ width: "fit-content" }}>
              Back to teams page
            </Link>
            <Link href="/plans" className="btn btn-ghost pine-focus-visible" style={{ width: "fit-content" }}>
              See plans
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
