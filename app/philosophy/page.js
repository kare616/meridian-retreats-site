import Link from "next/link";
import PageHero from "@/components/PageHero";
import Ph from "@/components/Ph";
import { pillars } from "@/lib/data";

export const metadata = { title: "Our Philosophy" };

export default function Philosophy() {
  return (
    <>
      <PageHero title="Hospitality, with a personal perspective." src="/img/ridge-afternoon-tea.jpg" pos="50% 40%" />
      <section className="section">
        <div className="wrap intro">
          <h2 className="h2">The art of being somewhere extraordinary.</h2>
          <div className="prose stack">
            <p className="lead">Meridian Retreats is a collection of intimate luxury escapes, created for those who seek more than a destination.</p>
            <p>Across extraordinary landscapes, we bring together thoughtful design, intuitive hospitality, and deeply personal experiences.</p>
            <p>From the untamed wilderness to the tranquillity of the highlands and the serenity of the coast, each retreat offers its own expression of luxury. No two journeys are alike. Every detail is considered, every experience thoughtfully arranged, and every guest welcomed as an individual.</p>
          </div>
        </div>
      </section>
      <section className="section bg-olive">
        <div className="wrap">
          <p className="lead" style={{ maxWidth: "38rem", marginBottom: "3.5rem" }}>At Meridian Retreats, we believe the finest hospitality begins with understanding. It is found in the details remembered, the moments anticipated, and the freedom to experience a destination entirely on your own terms.</p>
          <div className="pillars">
            {pillars.map(([t, d]) => <div key={t}><h3>{t}</h3><p className="muted">{d}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <Ph src="/img/vespera-aerial.jpg" alt="A tented camp beside a waterhole, seen from above" ratio="r-169" />
          <div className="txt stack">
            <h2 className="h2">Luxury with a lighter footprint.</h2>
            <p className="prose muted">We believe that extraordinary destinations deserve thoughtful stewardship. Our commitment to responsible hospitality begins with respecting the natural environments, local communities, and cultural heritage that make each destination special. Through considered resource management, responsible sourcing, community partnerships, and meaningful conservation initiatives, we strive to ensure that the beauty we share today remains for generations to come.</p>
          </div>
        </div>
      </section>
      <section className="section bg-char cta">
        <div className="wrap">
          <h2 className="h2">Hospitality begins with a conversation.</h2>
          <Link href="/contact" className="btn">Begin your journey</Link>
        </div>
      </section>
    </>
  );
}
