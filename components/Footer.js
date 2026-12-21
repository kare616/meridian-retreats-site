import Link from "next/link";
import { CONTACT } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr__top">
          <div>
            <p className="big">The art of being somewhere extraordinary.</p>
          </div>
          <div>
            <h2>The retreats</h2>
            <ul>
              <li><Link href="/retreats/vespera-reserve">Vespera Reserve</Link></li>
              <li><Link href="/retreats/the-ridge">The Ridge</Link></li>
              <li><Link href="/retreats/the-dune">The Dune</Link></li>
            </ul>
          </div>
          <div>
            <h2>Discover</h2>
            <ul>
              <li><Link href="/philosophy">Our Philosophy</Link></li>
              <li><Link href="/experiences">Experiences</Link></li>
              <li><Link href="/wellness">Wellness</Link></li>
              <li><Link href="/dining">Dining</Link></li>
              <li><Link href="/meridian-touch">The Meridian Touch</Link></li>
              <li><Link href="/journal">Journal</Link></li>
            </ul>
          </div>
          <div>
            <h2>Reservations</h2>
            <ul>
              <li><Link href="/contact">Begin your journey</Link></li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li>{CONTACT.phone}</li>
            </ul>
          </div>
        </div>
        <div className="ftr__bot">
          <span>Concept project: Meridian Retreats is fictional. Imagery is AI-generated and contact details are placeholders.</span>
          <span>Sri Lanka</span>
        </div>
      </div>
    </footer>
  );
}
