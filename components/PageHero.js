import Image from "next/image";

export default function PageHero({ title, lead, src, alt = "", pos }) {
  return (
    <section className="phero">
      <Image src={src} alt={alt} fill priority sizes="100vw" style={pos ? { objectPosition: pos } : undefined} />
      <div className="wrap phero__body">
        <h1 className="display">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
