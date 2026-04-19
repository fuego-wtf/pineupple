import Link from "next/link";

import { Container } from "@/components/container";

export default function PlansPage() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 40 }}>
        <Container>
          <div className="kicker">
            <span className="kicker-dot" />
            <span className="label">Sec plans</span>
          </div>
          <h1 className="display" style={{ fontSize: "clamp(40px, 5vw, 64px)", maxWidth: "18ch" }}>
            Pay what it&apos;s worth to be honest.
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            Three tiers. No feature walls around things that matter. If Professional feels right,
            it probably is.
          </p>
        </Container>
      </section>

      <section className="band-sm" style={{ paddingTop: 0 }}>
        <Container>
          <div className="plans-grid">
            <article className="plan">
              <div className="plan-head">
                <h3 className="name">Starter</h3>
                <p className="desc">For trying it honestly.</p>
              </div>
              <div className="price-block">
                <div className="price">Free</div>
                <div className="price-note">forever &middot; no card</div>
              </div>
              <ul>
                <li>Unlimited reflections</li>
                <li>3 exported letters / month</li>
                <li>End-to-end encrypted</li>
                <li>Delete everything, anytime</li>
              </ul>
              <Link href="/mobile-app" className="btn btn-outline pine-focus-visible">
                Start here
              </Link>
            </article>

            <article className="plan is-focus">
              <div className="plan-head">
                <h3 className="name">Professional</h3>
                <p className="desc">For when it&apos;s not a phase.</p>
              </div>
              <div className="price-block">
                <div className="price">
                  $9<span className="sub">/ month</span>
                </div>
                <div className="price-note">billed monthly &middot; cancel anytime</div>
              </div>
              <ul>
                <li>Everything in Starter</li>
                <li>Unlimited exported letters</li>
                <li>Monthly reflection summaries</li>
                <li>Therapist-readable exports</li>
                <li>Voice-to-thread</li>
                <li>Priority support, by a person</li>
              </ul>
              <Link href="/mobile-app" className="btn btn-dark pine-focus-visible">
                Choose Professional
              </Link>
            </article>

            <article className="plan">
              <div className="plan-head">
                <h3 className="name">Enterprise</h3>
                <p className="desc">For organizations deploying at scale.</p>
              </div>
              <div className="price-block">
                <div className="price">Let&apos;s talk</div>
                <div className="price-note">from $6 / seat / mo</div>
              </div>
              <ul>
                <li>SSO + SCIM</li>
                <li>Cohort-level outcomes only</li>
                <li>BAA + DPA on file</li>
                <li>SOC 2 Type II, HIPAA</li>
                <li>Dedicated success partner</li>
              </ul>
              <Link href="/hr-platform" className="btn btn-outline pine-focus-visible">
                Request a walkthrough
              </Link>
            </article>
          </div>

          <div className="compare">
            <div className="meta-head" style={{ margin: "48px 0 0" }}>
              <div className="label">Side by side</div>
              <div className="mono">compare &middot; outcomes, not specs</div>
            </div>
            <table aria-label="Pricing comparison">
              <thead>
                <tr>
                  <th>What you get</th>
                  <th>Starter</th>
                  <th className="focus-col">Professional</th>
                  <th>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Reflections</td>
                  <td>Unlimited</td>
                  <td className="focus-col">Unlimited</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td>Exported letters</td>
                  <td>3 / month</td>
                  <td className="focus-col">Unlimited</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td>Monthly reflection summary</td>
                  <td>-</td>
                  <td className="focus-col">
                    <span className="yes">included</span>
                  </td>
                  <td>
                    <span className="yes">included</span>
                  </td>
                </tr>
                <tr>
                  <td>Voice-to-thread</td>
                  <td>-</td>
                  <td className="focus-col">
                    <span className="yes">included</span>
                  </td>
                  <td>
                    <span className="yes">included</span>
                  </td>
                </tr>
                <tr>
                  <td>Therapist-readable exports</td>
                  <td>-</td>
                  <td className="focus-col">
                    <span className="yes">included</span>
                  </td>
                  <td>
                    <span className="yes">included</span>
                  </td>
                </tr>
                <tr>
                  <td>Cohort-level outcomes dashboard</td>
                  <td>-</td>
                  <td className="focus-col">-</td>
                  <td>
                    <span className="yes">included</span>
                  </td>
                </tr>
                <tr>
                  <td>SSO, SCIM, BAA, DPA</td>
                  <td>-</td>
                  <td className="focus-col">-</td>
                  <td>
                    <span className="yes">included</span>
                  </td>
                </tr>
                <tr>
                  <td>Human support</td>
                  <td>Community</td>
                  <td className="focus-col">Priority, by a person</td>
                  <td>Dedicated partner</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Container>
      </section>
    </main>
  );
}
