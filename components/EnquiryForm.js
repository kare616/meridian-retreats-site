"use client";
import { useEffect, useState } from "react";
import { retreats } from "@/lib/data";

const interests = ["Wellness", "Dining", "Wildlife", "Celebration", "Family", "Privacy"];

export default function EnquiryForm() {
  const [retreat, setRetreat] = useState("");
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("retreat");
    if (q && retreats.some((r) => r.slug === q)) setRetreat(q);
  }, []);

  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = (f.get("name") || "").toString().trim();
    const email = (f.get("email") || "").toString().trim();
    const err = {};
    if (!name) err.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) err.email = "Enter an email address, for example name@example.com.";
    const a = f.get("arrive"), d = f.get("depart");
    if (a && d && d < a) err.depart = "Choose a departure date after your arrival.";
    setErrors(err);
    // ponytail: front-end only. Nothing is sent. Wire to an API route or email service to go live.
    if (!Object.keys(err).length) setSent(name.split(" ")[0]);
  }

  if (sent)
    return (
      <div className="thanks stack" role="status">
        <h2 className="h2">Thank you, {sent}.</h2>
        <p className="lead">Your enquiry is ready for our reservations team.</p>
        <p className="note">This is a sample website, so nothing has actually been sent.</p>
        <button className="btn btn--solid" onClick={() => setSent(null)}>Start another enquiry</button>
      </div>
    );

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="two">
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
          {errors.name && <p className="err" id="e-name">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
          {errors.email && <p className="err" id="e-email">{errors.email}</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="retreat">Retreat</label>
        <select id="retreat" name="retreat" value={retreat} onChange={(e) => setRetreat(e.target.value)}>
          <option value="">Help me choose</option>
          {retreats.map((r) => <option key={r.slug} value={r.slug}>{r.name}, {r.place}</option>)}
          <option value="journey">A journey across more than one retreat</option>
        </select>
      </div>
      <div className="two">
        <div className="field"><label htmlFor="arrive">Arrival</label><input id="arrive" name="arrive" type="date" /></div>
        <div className="field">
          <label htmlFor="depart">Departure</label>
          <input id="depart" name="depart" type="date" aria-invalid={!!errors.depart} aria-describedby={errors.depart ? "e-dep" : undefined} />
          {errors.depart && <p className="err" id="e-dep">{errors.depart}</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="guests">Guests</label>
        <select id="guests" name="guests" defaultValue="2">
          {["1", "2", "3", "4", "5", "6 or more"].map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>
      <fieldset className="field">
        <legend>What matters most</legend>
        <div className="pick">
          {interests.map((i) => (
            <label key={i}><input type="checkbox" name="interests" value={i} /><span>{i}</span></label>
          ))}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="notes">Anything we should know</label>
        <textarea id="notes" name="notes" placeholder="Occasions, dietary needs, favourite rituals" />
      </div>
      <div><button className="btn btn--solid" type="submit">Send enquiry</button></div>
    </form>
  );
}
