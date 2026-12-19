import Link from "next/link";
import PageHero from "@/components/PageHero";
import { retreats, wellnessProducts, wellnessPackages } from "@/lib/data";

export const metadata = { title: "Wellness" };

export default function Wellness() {
  return (
    <>
      <PageHero title="The art of returning to yourself." src="/img/ridge-pool.jpg" pos="50% 70%" />
      <section className="section">
        <div className="wrap intro">
          <h2 className="h2">Find your natural rhythm.</h2>
          <p className="prose lead" style={{ fontSize: "1.3rem", lineHeight: 1.55 }}>Wellness is not a single experience. It is a journey towards feeling more balanced, more present, and more connected. Across our retreats, we bring together traditional healing practices, mindful movement, restorative therapies, and personalised wellbeing experiences. Every programme begins with understanding what you need, allowing us to create a wellness journey that feels entirely your own.</p>
        </div>
      </section>
      <section className="section bg-olive">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: "3rem" }}>Treatments and rituals</h2>
          <div className="rows cols3">
            {wellnessProducts.map(([n, d, t, w]) => (
              <div key={n}><h3>{n}</h3><p>{t}<br /><span className="muted">{w}</span></p><p className="muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: "3rem" }}>Multi-day programmes</h2>
          <div className="rows cols3">
            {wellnessPackages.map(([n, d, f]) => (
              <div key={n}><h3>{n}</h3><p>{d}</p><p className="muted">{f}</p></div>
            ))}
          </div>
          <p className="note" style={{ marginTop: "1.5rem" }}>Illustrative programmes, not medically prescribed treatments.</p>
        </div>
      </section>
      <section className="section bg-sand">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: "3rem" }}>Wellness at each retreat</h2>
          <div className="xcards" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            {retreats.map((r) => (
              <article key={r.slug} style={{ borderTop: "1px solid var(--char)", paddingTop: "1.75rem" }}>
                <h3 style={{ marginTop: 0, fontSize: "2.1rem" }}>{r.name}</h3>
                <p className="serif italic" style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>{r.wellnessLine}</p>
                <ul className="ticks" style={{ fontSize: "0.9375rem" }}>
                  {r.wellness.slice(0, 4).map((w) => <li key={w}>{w}</li>)}
                </ul>
                <p style={{ marginTop: "1.25rem" }}><Link href={`/retreats/${r.slug}#wellness`} className="link">See all</Link></p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
