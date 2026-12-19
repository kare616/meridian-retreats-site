import Image from "next/image";
import Link from "next/link";
import Ph from "@/components/Ph";
import { retreats } from "@/lib/data";
import HeroPause from "@/components/HeroPause";

export default function Home() {
  const heroes = [
    [retreats[0], "/img/vespera-tent-sunset.jpg"],
    [retreats[1], "/img/ridge-pool.jpg"],
    [retreats[2], "/img/dune-aerial.jpg"],
  ];
  return (
    <>
      <section className="hero">
        {heroes.map(([r, src], i) => (
          <div className="hero__layer" key={r.slug}>
            <Image src={src} alt={i === 0 ? `${r.name}, ${r.place}` : ""} fill priority={i === 0} sizes="100vw" />
          </div>
        ))}
        <div className="wrap hero__body">
          <div className="hero__grid">
            <div>
              <h1 className="display hero__title">The art of being somewhere extraordinary.</h1>
              <p className="hero__sub">Three extraordinary landscapes. Three distinct expressions of luxury. One philosophy of making every moment personal.</p>
              <div className="hero__actions">
                <Link href="/collection" className="btn">Discover our collection</Link>
                <HeroPause />
              </div>
            </div>
            <div className="hero__caps" aria-hidden="true">
              {retreats.map((r) => (
                <div className="hero__cap" key={r.slug}><b>{r.name}</b><span>{r.place}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap intro">
          <h2 className="h2">A collection beyond the ordinary.</h2>
          <div className="prose stack">
            <p className="lead">Not simply places to stay. Places to belong.</p>
            <p>Some places invite you to slow down. Others awaken your sense of adventure. And some remind you of the simple pleasure of doing absolutely nothing.</p>
            <p>At Meridian Retreats, our collection brings together three distinctive sanctuaries, each thoughtfully positioned within the natural beauty of Sri Lanka. Whether discovering the wilderness, breathing in the cool mountain air, or surrendering to the rhythm of the ocean, every journey begins with you.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap meridian">
          {retreats.map((r, i) => (
            <div className={`m-item ${i % 2 ? "flip" : ""}`} key={r.slug}>
              <span className="m-pin" aria-hidden="true" />
              <Link href={`/retreats/${r.slug}`} className="m-card">
                <Ph src={r.card} alt={`${r.name}, ${r.place}`} ratio="r-169" sizes="(max-width: 900px) 100vw, 66vw" />
                <div className="m-text">
                  <p className="where">{r.place}</p>
                  <h3 className="h2" style={{ fontSize: "clamp(2.2rem,3.6vw,3.4rem)" }}>{r.name}</h3>
                  <p className="tag">{r.tagline}</p>
                  <p className="sum">{r.summary}</p>
                  <span className="link">Explore {r.name}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="quote">
        <Image src="/img/ridge-aerial.jpg" alt="" fill sizes="100vw" />
        <blockquote>
          <p className="display" style={{ fontSize: "clamp(2.2rem,5vw,4.6rem)", lineHeight: 1.08 }}>True luxury is not defined by what surrounds you, but by how you feel when you are here.</p>
          <cite><Link href="/philosophy" className="link">Our philosophy</Link></cite>
        </blockquote>
      </section>

      <section className="section">
        <div className="wrap exp">
          <div className="exp__text stack">
            <h2 className="h2">The Meridian experience.</h2>
            <p className="lead">Luxury is personal. So is every experience.</p>
            <p className="prose">We believe that the most memorable journeys are never defined by an itinerary. They are shaped by the things that matter to you. A private dinner beneath the stars. A morning safari guided by someone who knows the wilderness intimately. A wellness ritual inspired by ancient traditions. Or simply a quiet afternoon with nowhere else to be. Our team takes pleasure in making these moments happen, often before you need to ask.</p>
            <p><Link href="/experiences" className="link">View experiences</Link></p>
          </div>
          <div className="exp__imgs">
            <Ph src="/img/vespera-bush-dinner.jpg" alt="A table laid for two among lanterns in the bush" ratio="r-45" sizes="30vw" />
            <Ph src="/img/ridge-breakfast.jpg" alt="Breakfast on a highland veranda" ratio="r-45" sizes="30vw" />
            <Ph src="/img/dune-beach-dinner.jpg" alt="A candlelit beach dinner under a canopy" ratio="r-45" sizes="30vw" />
            <Ph src="/img/ridge-afternoon-tea.jpg" alt="Afternoon tea served on a veranda" ratio="r-45" sizes="30vw" />
          </div>
        </div>
      </section>

      <section className="section bg-olive">
        <div className="wrap split">
          <Ph src="/img/dune-pool.jpg" alt="An infinity pool beside the ocean" ratio="r-169" />
          <div className="txt stack">
            <h2 className="h2">Find your natural rhythm.</h2>
            <p className="prose">Wellbeing at Meridian Retreats is an invitation to reconnect with yourself. Through thoughtful wellness experiences, restorative treatments, mindful movement, and nourishing cuisine, we create opportunities to rediscover balance. Whether your idea of renewal is an energising workout, a therapeutic massage, or an uninterrupted morning of meditation, we make space for what you need most.</p>
            <p><Link href="/wellness" className="link">Explore wellness</Link></p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split flip">
          <Ph src="/img/vespera-butler.jpg" alt="A butler serving a guest on a private deck" ratio="r-169" />
          <div className="txt stack">
            <h2 className="h2">Considered in every detail. Remembered in every moment.</h2>
            <p className="prose">From your first conversation with our reservations team to the moment of farewell, our people make the difference. Your preferences, favourite rituals, dietary requirements, and little details are thoughtfully considered. Our dedicated hosts and private butlers are here to make your stay effortless, discreet, and entirely your own.</p>
            <p><Link href="/meridian-touch" className="link">The Meridian Touch</Link></p>
          </div>
        </div>
      </section>

      <section className="section bg-char cta">
        <div className="wrap">
          <h2 className="h2">Three retreats. One extraordinary collection.</h2>
          <p className="lead muted" style={{ marginTop: "1.5rem", color: "color-mix(in srgb, var(--ivory) 75%, transparent)" }}>Discover a more personal expression of luxury with Meridian Retreats.</p>
          <Link href="/contact" className="btn">Begin your journey</Link>
        </div>
      </section>
    </>
  );
}
