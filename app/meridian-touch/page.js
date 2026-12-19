import Link from "next/link";
import PageHero from "@/components/PageHero";
import Ph from "@/components/Ph";
import { services, preferences, journey, celebrations } from "@/lib/data";

export const metadata = { title: "The Meridian Touch" };

export default function Touch() {
  return (
    <>
      <PageHero title="The Meridian Touch" lead="Anticipated, never imposed. Personal, never predictable." src="/img/dune-welcome.jpg" pos="50% 40%" />
      <section className="section">
        <div className="wrap split">
          <div className="txt stack" style={{ gridColumn: "1 / span 5" }}>
            <h2 className="h2">The luxury of having everything considered.</h2>
            <p className="prose muted">Exceptional hospitality is rarely about grand gestures alone. It is about understanding what makes each guest feel at home, and having the thoughtfulness to make it happen.</p>
            <p className="prose">Your dedicated butler is more than a point of contact. They are your personal connection to the destination, anticipating preferences, coordinating experiences, and ensuring that every aspect of your stay unfolds effortlessly. From arranging a favourite drink at sunset to organising a spontaneous private dinner, our butlers make the extraordinary feel natural.</p>
          </div>
          <Ph src="/img/vespera-butler.jpg" alt="A butler serving a guest on a private deck" ratio="r-169" />
        </div>
      </section>
      <section className="section bg-olive">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: "3rem" }}>Signature services</h2>
          <div className="rows">
            {services.map(([n, d]) => <div key={n}><h3>{n}</h3><p className="muted">{d}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: "1rem" }}>Your stay, your way.</h2>
          <p className="prose lead" style={{ marginBottom: "3rem" }}>Because the finest experiences are the ones that feel like yours. Before you arrive, we take the time to understand your preferences, interests, and expectations.</p>
          <div className="rows">
            {preferences.map(([n, d]) => <div key={n}><h3>{n}</h3><p className="muted">{d}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section bg-sand">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: "3rem" }}>A guest journey</h2>
          <div className="pillars">
            {journey.map(([t, d], i) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split flip">
          <Ph src="/img/ridge-terrace-dinner.jpg" alt="A couple dining on a highland terrace at dusk" ratio="r-169" />
          <div className="txt stack">
            <h2 className="h2">Some moments deserve a setting of their own.</h2>
            <p className="prose muted">Whether celebrating a milestone, planning an intimate proposal, or gathering loved ones for a special occasion, our team creates experiences that are personal, thoughtful, and unforgettable.</p>
            <ul className="ticks">{celebrations.map((c) => <li key={c}>{c}</li>)}</ul>
            <p style={{ marginTop: "1.5rem" }}><Link href="/contact" className="btn btn--solid">Plan a celebration</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
