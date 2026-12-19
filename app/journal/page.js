import PageHero from "@/components/PageHero";
import Ph from "@/components/Ph";
import { journal } from "@/lib/data";

export const metadata = { title: "Journal" };

export default function Journal() {
  return (
    <>
      <PageHero title="Journal" lead="Travel stories, destination guides, and wellness writing." src="/img/ridge-tea-room.jpg" pos="50% 45%" />
      <section className="section">
        <div className="wrap jgrid">
          {journal.map(([t, c, img], i) => (
            <article key={t}>
              <Ph src={img} alt="" ratio="r-43" sizes={i === 0 ? "(max-width: 900px) 100vw, 66vw" : "(max-width: 900px) 50vw, 33vw"} />
              <p className="cat">{c}</p>
              <h3>{t}</h3>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
