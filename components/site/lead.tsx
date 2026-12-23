"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { message, post } from "@/components/util";

export function LeadForm() {
  const [state, setState] = useState<"" | "busy" | "done">(""), [error, setError] = useState(""), brand = useRef<HTMLInputElement>(null);
  useEffect(() => { const b = new URLSearchParams(location.search).get("brand"); if (b && brand.current && !brand.current.value) brand.current.value = b.slice(0, 200); }, []);
  if (state === "done") return <div className="lead done" role="status"><h2>Got it.</h2><p>We’ll look at your rivals and get back to you using the contact you gave.</p></div>;
  return (
    <form className="lead" onSubmit={async (e) => {
      e.preventDefault(); setState("busy"); setError("");
      const plan = new URLSearchParams(location.search).get("plan")?.slice(0, 40) ?? "";
      try { await post("/api/lead", { ...Object.fromEntries(new FormData(e.currentTarget)), plan }); setState("done"); } catch (x) { setError(message(x)); setState(""); }
    }}>
      <label>Your name<input name="name" required maxLength={80} autoComplete="name" /></label>
      <label>Brand or website<input ref={brand} name="brand" required maxLength={200} /></label>
      <label>Phone, WhatsApp or email<input name="contact" required minLength={5} maxLength={120} /></label>
      <div className="two">
        <label>You are<select name="kind"><option>A brand</option><option>An agency</option><option>A freelancer</option><option>Something else</option></select></label>
        <label>Monthly ad spend<select name="spend" defaultValue="Not sure"><option>Not sure</option><option>Under ₹2 lakh</option><option>₹2 to 20 lakh</option><option>Over ₹20 lakh</option></select></label>
      </div>
      <label>Rivals you watch <small>Optional</small><input name="rivals" maxLength={400} placeholder="Two or three names" /></label>
      <label>Anything else <small>Optional</small><textarea name="note" rows={3} maxLength={1000} /></label>
      <label className="hp" aria-hidden>Leave empty<input name="site" tabIndex={-1} autoComplete="off" /></label>
      <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Send"}</button>
      {error && <p className="error" role="alert">{error}</p>}
      <small>We use this only to reply to you. See our <Link href="/privacy">privacy note</Link>.</small>
    </form>
  );
}
