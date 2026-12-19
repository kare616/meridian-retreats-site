import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="section bg-olive" style={{ minHeight: "80svh", display: "grid", alignItems: "center" }}>
      <div className="wrap stack">
        <h1 className="display">This path leads nowhere.</h1>
        <p className="lead">The page you wanted does not exist or has moved. Start again from the collection.</p>
        <p><Link href="/collection" className="btn">View the collection</Link></p>
      </div>
    </section>
  );
}
