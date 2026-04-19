import Link from "next/link";

import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <main>
      <section className="four">
        <Container>
          <div className="kicker">
            <span className="kicker-dot" />
            <span className="label">Sec 404</span>
          </div>
          <h1 className="display" style={{ marginTop: 22 }}>
            This page went <em>inward</em>, and did not come back.
          </h1>
          <p className="lede" style={{ marginTop: 22, maxWidth: "48ch" }}>
            It happens. Try one of these two doors.
          </p>
          <div className="mini">
            <Link href="/" className="pine-focus-visible">
              Return home
            </Link>
            <Link href="/plans" className="pine-focus-visible">
              See plans
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
