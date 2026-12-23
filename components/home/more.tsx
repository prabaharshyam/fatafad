"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PLANS } from "@/lib/site";
import { Lean } from "./ui";

const TONGUES = ["English", "हिन्दी", "தமிழ்", "తెలుగు", "বাংলা", "मराठी", "ಕನ್ನಡ", "മലയാളം", "ગુજરાતી", "Hinglish"];
export function Tongues() {
  const [i, setI] = useState(0);
  useEffect(() => { if (!document.documentElement.classList.contains("motion")) return; const t = setInterval(() => setI((x) => (x + 1) % TONGUES.length), 1500); return () => clearInterval(t); }, []);
  return <section className="tongues"><h2>One idea, now in <span aria-hidden key={i}>{TONGUES[i]}</span><span className="sr">ten languages</span></h2><p>Each ad is written fresh in the language, not translated word for word. Ten languages today: <span>{TONGUES.join(", ")}.</span></p></section>;
}

const STOPS = [{ name: "First three", who: "See what we’d make before you pay for anything.", cta: "Get 3 free ads", list: ["3 finished ads for your brand", "Your rivals’ longest-running ads", "All four sizes, with captions", "No card needed"] }, ...PLANS];
const NET = [0, 4999, 12499, 39999], NEED = ["3 ads, once", "60 ads a month", "300 ads a month", "20 ads, made for you"];
export function Price() {
  const [i, setI] = useState(1), [gst, setGst] = useState(false), p = STOPS[i];
  return (
    <section className="pricing" id="pricing"><h2>How many ads do you need?</h2>
      <div className="dial"><input type="range" min={0} max={3} value={i} onChange={(e) => setI(+e.target.value)} aria-label="Ads you need" aria-valuetext={`${NEED[i]}: ${p.name}`} style={{ "--v": i / 3 } as React.CSSProperties} />
        <div>{NEED.map((n, k) => <button key={n} aria-pressed={k === i} onClick={() => setI(k)}>{n}</button>)}</div></div>
      <div className="plan" aria-live="polite"><div key={i}><h3>{p.name}</h3><strong>₹{Math.round(NET[i] * (gst ? 1.18 : 1)).toLocaleString("en-IN")}</strong><p>{i ? `a month, ${gst ? "GST included" : "before GST"}` : "free, once"}</p></div>
        <div><p className="who">{p.who}</p><ul>{p.list.map((l) => <li key={l}>{l}</li>)}</ul></div>
        <div className="plan-end"><Link className="go" href={`/contact?plan=${encodeURIComponent(p.name)}`}>{p.cta}</Link><label><input type="checkbox" checked={gst} onChange={(e) => setGst(e.target.checked)} />Show with GST</label><small>Month to month. You pay Meta and Google directly.</small></div></div></section>);
}

const GROUND = ["#1746e0", "#f2b705", "#0b6b4f", "#e2432a", "#7a4be0", "#f49ac1"], INK = ["#fff", "#1a1300", "#fff", "#fff", "#fff", "#3c0420"];
/** The last scene: a blank ad and a box, printed with whatever name is typed. */
export function Yours() {
  const [name, setName] = useState(""), k = [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % GROUND.length, on = name.trim().length > 0, shown = name.trim() || "Your brand";
  return (
    <section className="yours"><div className="yours-copy"><h2>This one’s blank. It’s yours.</h2><p>Type your brand name and see it sit in the ad. We’ll do the harder part, and the first three are free.</p>
      <form action="/contact"><label className="sr" htmlFor="yb">Your brand</label><input id="yb" name="brand" maxLength={24} placeholder="Your brand" autoComplete="organization" value={name} onChange={(e) => setName(e.target.value)} /><button className="go">Get 3 free ads</button></form></div>
      <Lean className="object"><div className={on ? "blank on" : "blank"} style={{ "--bg": GROUND[k], "--fg": INK[k], "--len": Math.max(7, ...shown.split(" ").map((w) => w.length)) } as React.CSSProperties} role="img" aria-label={`Ad preview for ${shown}`}>
        <p>{on ? shown : <>Your<br />first line</>}</p><div className="pack">{["front", "right", "back", "left", "lid"].map((s) => <i key={s} className={s}>{(s === "front" || s === "back") && <span>{on ? shown : ""}</span>}</i>)}</div><b>Your offer</b></div><i className="floor" /></Lean></section>);
}
