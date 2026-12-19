import Link from "next/link";
import PageHero from "@/components/PageHero";
import Ph from "@/components/Ph";
import { retreats, offers } from "@/lib/data";

export const metadata = { title: "Our Collection" };

export default function Collection() {
  return (
    <>
      <PageHero title="Our collection" lead="Three destinations. Three distinct worlds. One philosophy of exceptional hospitality." src="/img/ridge-aerial.jpg" pos="50% 60%" />
      <section className="section">
        <div className="wrap">
          {retreats.map((r, i) => (
            <div className={`spread ${i % 2 ? "flip" : ""}`} key={r.slug}>
              <Link href={`/retreats/${r.slug}`} style={{ display: "contents" }}>
                <Ph src={r.hero} alt={`${r.name}, ${r.place}`} ratio="r-169" sizes="(max-width: 900px) 100vw, 66vw" />
              </Link>
              <div className="txt stack">
                <p className="serif italic muted" style={{ fontSize: "1.2rem" }}>{r.collection} · {r.place}</p>
                <h2 className="h2">{r.name}</h2>
                <p className="lead">{r.tagline}</p>
                <p className="muted">{r.summary}</p>
                <p><Link href={`/retreats/${r.slug}`} className="link">Explore {r.name}</Link></p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section bg-olive">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: "3rem" }}>Offers and packages</h2>
          <div className="rows cols4">
            {offers.map(([n, f, d, s]) => (
              <div key={n}><h3>{n}</h3><p>{f}</p><p>{d}</p><p>{s}</p></div>
            ))}
          </div>
          <p style={{ marginTop: "3rem" }}><Link href="/contact" className="btn">Enquire about an offer</Link></p>
        </div>
      </section>
    </>
  );
}
