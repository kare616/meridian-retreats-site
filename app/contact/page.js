import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import { CONTACT } from "@/lib/data";

// Variants like /contact?retreat=the-ridge are the same page: point them at one canonical URL.
export const metadata = { title: "Begin your journey", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <>
      <PageHero title="Begin your journey." lead="Tell us what matters to you. We will shape the rest." src="/img/dune-pavilion-dining.jpg" />
      <section className="section">
        <div className="wrap grid12">
          <div style={{ gridColumn: "1 / span 4" }} className="stack contact-side">
            <h2 className="h3">Reservations and enquiries</h2>
            <p className="muted">Our reservations team arranges every stay personally, across all three retreats or a journey that links them.</p>
            <p><a className="link" style={{ textTransform: "none", letterSpacing: "0.04em", fontSize: "0.9375rem", overflowWrap: "anywhere" }} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
            <p className="muted">{CONTACT.phone}</p>
          </div>
          <div style={{ gridColumn: "6 / span 7" }} className="contact-form"><EnquiryForm /></div>
        </div>
      </section>
      <style>{`@media (max-width: 900px){ .contact-side, .contact-form { grid-column: 1 / -1 !important; } .contact-form { margin-top: 3rem; } }`}</style>
    </>
  );
}
