import Link from "next/link";
import PageHero from "@/components/PageHero";
import Ph from "@/components/Ph";
import { retreats } from "@/lib/data";

export const metadata = { title: "Experiences" };

export default function Experiences() {
  return (
    <>
      <PageHero title="Experiences" lead="The most memorable journeys are never defined by an itinerary. They are shaped by the things that matter to you." src="/img/vespera-bush-dinner.jpg" />
      {retreats.map((r, i) => (
        <section key={r.slug} className={`section ${i === 1 ? "bg-olive" : ""}`}>
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "2rem", flexWrap: "wrap", marginBottom: "3rem" }}>
              <h2 className="h2">At {r.name}</h2>
              <Link href={`/retreats/${r.slug}`} className="link">{r.place}</Link>
            </div>
            <div className="xcards">
              {r.experiences.map((x) => (
                <article key={x.name}>
                  <Ph src={x.img} alt={x.name} ratio="r-45" sizes="(max-width: 700px) 100vw, 25vw" />
                  <h3>{x.name}</h3>
                  <p className={i === 1 ? "" : "muted"} style={i === 1 ? { opacity: 0.8 } : undefined}>{x.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
