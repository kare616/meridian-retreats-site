"use client";
import { useState } from "react";

// WCAG 2.2.2: auto-moving content needs a pause control.
export default function HeroPause() {
  const [paused, setPaused] = useState(false);
  function toggle() {
    const next = !paused;
    setPaused(next);
    document.querySelector(".hero")?.toggleAttribute("data-paused", next);
  }
  return (
    <button type="button" className="link hero__pause" onClick={toggle} aria-pressed={paused}>
      {paused ? "Play slideshow" : "Pause slideshow"}
    </button>
  );
}
