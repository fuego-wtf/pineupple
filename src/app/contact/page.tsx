import { Container } from "@/components/container";
import { ContactForm } from "@/components/contact-form";

export default function ContactPage() {
  return (
    <main>
      <Container className="contact-wrap">
        <div className="kicker">
          <span className="kicker-dot" />
          <span className="label">Sec contact</span>
        </div>
        <h1 className="display" style={{ fontSize: "clamp(36px, 4.4vw, 56px)", marginTop: 22 }}>
          Write to us like a person.
        </h1>
        <p className="lede" style={{ marginTop: 18 }}>
          We read everything. We reply within one business day. No forms-routing, no ticketing
          cascade.
        </p>

        <ContactForm />
      </Container>
    </main>
  );
}
