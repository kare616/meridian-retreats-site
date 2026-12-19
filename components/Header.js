"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const left = [["/collection", "Collection"], ["/philosophy", "Philosophy"], ["/experiences", "Experiences"], ["/wellness", "Wellness"]];
const right = [["/dining", "Dining"], ["/meridian-touch", "The Meridian Touch"], ["/journal", "Journal"]];
const retreats = [["/retreats/vespera-reserve", "Vespera Reserve"], ["/retreats/the-ridge", "The Ridge"], ["/retreats/the-dune", "The Dune"]];

export default function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const key = (e) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab") return;
      // Keep Tab inside the open menu: the Close button plus the drawer's links.
      const items = [document.querySelector(".menu-btn"), ...document.querySelectorAll("#drawer a")];
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", key);
    // Drawer is still visibility:hidden on the first frame, so wait a beat before focusing.
    const t = setTimeout(() => document.querySelector("#drawer a")?.focus(), 60);
    return () => { clearTimeout(t); window.removeEventListener("keydown", key); };
  }, [open]);

  const cur = (h) => (path === h ? "page" : undefined);
  const list = (items) => (
    <ul>{items.map(([h, t]) => <li key={h}><Link href={h} aria-current={cur(h)}>{t}</Link></li>)}</ul>
  );

  return (
    <>
      <header className={`hdr ${solid || open ? "solid" : ""}`} style={open ? { background: "transparent", color: "var(--ivory)", boxShadow: "none" } : undefined}>
        <div className="wrap hdr__in">
          <nav className="left" aria-label="Primary">{list(left)}</nav>
          <button className="menu-btn" aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
          <Link href="/" className="logo" aria-label="Meridian Retreats, home"><b>MERIDIAN</b><span>Retreats</span></Link>
          <nav className="right" aria-label="Secondary">
            <ul>
              {right.map(([h, t]) => <li key={h}><Link href={h} aria-current={cur(h)}>{t}</Link></li>)}
              <li><Link href="/contact" className="enq">Enquire</Link></li>
            </ul>
          </nav>
        </div>
      </header>
      <div id="drawer" className={`drawer ${open ? "open" : ""}`} aria-hidden={!open}>
        {[...left, ...right].map(([h, t]) => <Link key={h} href={h} aria-current={cur(h)} tabIndex={open ? 0 : -1}>{t}</Link>)}
        <p className="small" style={{ color: "var(--champ)", marginTop: "1.5rem" }}>The retreats</p>
        {retreats.map(([h, t]) => <Link key={h} href={h} aria-current={cur(h)} tabIndex={open ? 0 : -1}>{t}</Link>)}
        <Link href="/contact" className="btn" tabIndex={open ? 0 : -1}>Enquire</Link>
      </div>
    </>
  );
}
