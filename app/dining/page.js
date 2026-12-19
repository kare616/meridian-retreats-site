import Link from "next/link";
import PageHero from "@/components/PageHero";
import Ph from "@/components/Ph";
import { retreats, culinary } from "@/lib/data";

export const metadata = { title: "Dining" };

export default function Dining() {
  return (
    <>
      <PageHero title="The art of dining." lead="Every destination has a flavour. Every occasion has a setting." src="/img/dune-beach-dinner.jpg" pos="50% 60%" />
      <section className="section">
        <div className="wrap intro">
          <h2 className="h2">Dining shaped by its surroundings.</h2>
          <p className="prose lead" style={{ fontSize: "1.3rem", lineHeight: 1.55 }}>At Meridian Retreats, dining is an experience shaped by its surroundings, inspired by local ingredients, and elevated by thoughtful culinary craftsmanship. From intimate private dining to leisurely culinary discoveries, every menu reflects a balance of creativity, authenticity, and exceptional attention to detail.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {retreats.map((r, i) => (
            <div className={`spread ${i % 2 ? "flip" : ""}`} key={r.slug}>
              <Ph src={r.dining.img} alt={r.dining.name} ratio="r-169" sizes="(max-width: 900px) 100vw, 66vw" />
              <div className="txt stack">
                <p className="serif italic muted" style={{ fontSize: "1.2rem" }}>{r.name}</p>
                <h2 className="h2">{r.dining.name}</h2>
                <p className="muted">{r.dining.text}</p>
                <p><Link href={`/retreats/${r.slug}#dining`} className="link">At {r.name}</Link></p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section bg-olive">
        <div className="wrap split">
          <h2 className="h2" style={{ gridColumn: "1 / span 5" }}>Signature culinary experiences</h2>
          <ul className="ticks cols-2" style={{ gridColumn: "7 / span 6" }}>
            {culinary.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
