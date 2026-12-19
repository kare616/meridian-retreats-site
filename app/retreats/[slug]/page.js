import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Ph from "@/components/Ph";
import { retreats, getRetreat } from "@/lib/data";

export const generateStaticParams = () => retreats.map((r) => ({ slug: r.slug }));

export async function generateMetadata({ params }) {
  const r = getRetreat((await params).slug);
  return r ? { title: r.name, description: r.tagline + " " + r.summary } : {};
}

export default async function Retreat({ params }) {
  const r = getRetreat((await params).slug);
  if (!r) notFound();
  const others = retreats.filter((o) => o.slug !== r.slug);
  const [g0, g1, g2, g3] = r.gallery;

  return (
    <>
      <PageHero title={r.name} lead={r.tagline} src={r.hero} alt={`${r.name}, ${r.place}`} />

      <div className="rnav">
        <div className="wrap">
          <ul>
            <li><a href="#stay">Stay</a></li>
            <li><a href="#experiences">Experiences</a></li>
            <li><a href="#dining">Dining</a></li>
            <li><a href="#wellness">Wellness</a></li>
            <li><a href="#offer">Offer</a></li>
            <li><Link href={`/contact?retreat=${r.slug}`}>Enquire</Link></li>
          </ul>
        </div>
      </div>

      <section className="section">
        <div className="wrap intro">
          <div>
            <p className="where serif italic muted" style={{ fontSize: "1.3rem" }}>{r.collection} · {r.place}</p>
            <h2 className="h2" style={{ marginTop: "1rem" }}>{r.tagline}</h2>
          </div>
          <p className="prose lead" style={{ fontSize: "1.3rem", lineHeight: 1.55 }}>{r.intro}</p>
        </div>
      </section>

      <section id="stay" className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: "2rem" }}>Stay</h2>
          {r.stays.map((s) => (
            <article className="stay" key={s.name}>
              <Ph src={s.img} alt={s.name} ratio="r-169" />
              <div className="txt">
                <p className="tier">{s.tier}</p>
                <h3 className="h3">{s.name}</h3>
                <p className="muted">{s.text}</p>
                <p className="det">{s.details.join("  ·  ")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section bg-olive">
        <div className="wrap split">
          <div className="stack" style={{ gridColumn: "1 / span 5" }}>
            <h2 className="h2">Facilities and amenities</h2>
          </div>
          <ul className="ticks cols-2" style={{ gridColumn: "7 / span 6" }}>
            {r.facilities.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
      </section>

      <section id="experiences" className="section">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: "3rem" }}>Experiences at {r.name}</h2>
          <div className="xcards">
            {r.experiences.map((x) => (
              <article key={x.name}>
                <Ph src={x.img} alt={x.name} ratio="r-45" sizes="(max-width: 700px) 100vw, 25vw" />
                <h3>{x.name}</h3>
                <p className="muted">{x.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="dining" className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split flip">
          <Ph src={r.dining.img} alt={r.dining.name} ratio="r-169" />
          <div className="txt stack">
            <h2 className="h2">{r.dining.name}</h2>
            <p className="prose muted">{r.dining.text}</p>
            <p><Link href="/dining" className="link">The art of dining</Link></p>
          </div>
        </div>
      </section>

      <section id="wellness" className={`section tone-${r.tone === "sand" ? "olive" : "olive"}`}>
        <div className="wrap split">
          <div className="stack" style={{ gridColumn: "1 / span 5" }}>
            <h2 className="h2">Signature wellness</h2>
            <p className="lead">{r.wellnessLine}</p>
            <p><Link href="/wellness" className="link">Meridian Wellness Collection</Link></p>
          </div>
          <ul className="ticks" style={{ gridColumn: "7 / span 6" }}>
            {r.wellness.map((w) => <li key={w}>{w}</li>)}
          </ul>
        </div>
      </section>

      <section id="offer" className={`section tone-${r.tone}`}>
        <div className="wrap pkg">
          <Ph src={r.gallery[1]} alt={r.pkg.name} ratio="r-45" sizes="(max-width: 900px) 100vw, 50vw" />
          <div className="txt stack">
            <p className="small">Special package</p>
            <h2 className="h2">{r.pkg.name}</h2>
            <p className="lead">{r.pkg.line}</p>
            <ul className="ticks">{r.pkg.items.map((i) => <li key={i}>{i}</li>)}</ul>
            <p style={{ marginTop: "2rem" }}><Link href={`/contact?retreat=${r.slug}`} className="btn">{r.pkg.cta}</Link></p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="gallery">
            <Ph src={g0} alt="" ratio="r-169" sizes="(max-width: 700px) 100vw, 66vw" />
            <Ph src={g2} alt="" ratio="r-43" sizes="(max-width: 700px) 100vw, 33vw" />
            <Ph src={g3} alt="" ratio="r-43" sizes="(max-width: 700px) 100vw, 33vw" />
          </div>
        </div>
      </section>

      <section className="section bg-char">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: "3rem" }}>Continue the journey</h2>
          <div className="others">
            {others.map((o) => (
              <Link key={o.slug} href={`/retreats/${o.slug}`}>
                <Ph src={o.card} alt={o.name} ratio="r-169" />
                <h3 className="h3">{o.name}</h3>
                <p className="muted" style={{ color: "color-mix(in srgb, var(--ivory) 70%, transparent)" }}>{o.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
