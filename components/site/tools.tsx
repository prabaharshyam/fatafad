"use client";
import { useState } from "react";
import { checkCopy } from "@/lib/checks";
import { stayingPower, verdict } from "@/lib/score";
import type { Ad, Copy } from "@/lib/types";
import { deliveredRoas, fatigue, FESTIVALS, fitSpot, HOOK_FIELDS, HOOKS, SPOTS } from "@/lib/tools";

const inr = (n: number) => `${n < 0 ? "−" : ""}₹${Math.abs(Math.round(n)).toLocaleString("en-IN")}`;
function Num({ id, label, value, set, step = 1, max }: { id: string; label: string; value: number; set: (n: number) => void; step?: number; max?: number }) {
  return <label htmlFor={id}>{label}<input id={id} type="number" inputMode="decimal" min={0} max={max} step={step} value={Number.isNaN(value) ? "" : value} onChange={(e) => set(e.target.value === "" ? NaN : Math.max(0, Number(e.target.value)))} /></label>;
}
const ok = (o: object) => Object.values(o).every((v) => !Number.isNaN(v));
const Wait = () => <p>Fill in every box to see the result.</p>;

function Score() {
  const [v, setV] = useState({ days: 74, copies: 6 }), [live, setLive] = useState(true);
  const ad = { id: "", advertiser: "", platform: "meta", text: "", headline: "", format: "image", language: "", picked: true, daysShown: v.days, variants: Math.max(1, v.copies), active: live } satisfies Ad;
  const s = ok(v) ? stayingPower(ad, 0)! : 0;
  const words = { "Long-runner": "Someone keeps paying for this. Take it apart.", Holding: "Doing well so far. Check again in two weeks.", "Too new": "Too soon to learn from.", "Cut early": "They stopped it quickly. Learn what to avoid.", Ended: "It had a fair run and finished.", "No dates": "" }[verdict(ad, 0)];
  return <><div className="inputs"><Num id="days" label="Days it has run" value={v.days} set={(days) => setV({ ...v, days })} /><Num id="copies" label="Ads using this creative" value={v.copies} set={(copies) => setV({ ...v, copies })} />
    <label className="check"><input id="live" type="checkbox" checked={live} onChange={(e) => setLive(e.target.checked)} />Still running</label></div>
    <output>{ok(v) ? <><span>Staying power</span><strong>{s}</strong><i className="meter"><u style={{ width: `${s}%` }} /></i><p><b>{verdict(ad, 0)}.</b> {words}</p></> : <Wait />}</output></>;
}
function Roas() {
  const [v, setV] = useState({ spend: 50000, orders: 200, value: 799, rto: 28, margin: 55, returnCost: 150 });
  const n = (k: keyof typeof v, label: string, max?: number) => <Num id={k} label={label} value={v[k]} max={max} set={(x) => setV({ ...v, [k]: max ? Math.min(max, x) : x })} />;
  const r = deliveredRoas(v);
  return <><div className="inputs">{n("spend", "Ad spend, ₹")}{n("orders", "Orders placed")}{n("value", "Average order, ₹")}{n("rto", "Orders returned, %", 100)}{n("margin", "Margin before ads, %", 100)}{n("returnCost", "Cost of each return, ₹")}</div>
    <output>{ok(v) ? <><span>ROAS after returns</span><strong>{r.real.toFixed(2)}</strong><p>Ads Manager would show {r.shown.toFixed(2)}.</p><dl><div><dt>Orders that stayed sold</dt><dd>{Math.round(r.kept)}</dd></div><div><dt>Ad cost for each</dt><dd>{inr(r.costPerOrder)}</dd></div><div><dt>{r.profit < 0 ? "Loss" : "Profit"} after ads and returns</dt><dd>{inr(r.profit)}</dd></div></dl></> : <Wait />}</output></>;
}
function Safe() {
  const [pic, setPic] = useState<{ url: string; w: number; h: number; name: string } | null>(null), [error, setError] = useState("");
  const fit = pic && fitSpot(pic.w, pic.h), s = fit?.spot;
  const load = async (f?: File) => {
    if (!f) return; setError("");
    try { const b = await createImageBitmap(f); if (pic) URL.revokeObjectURL(pic.url); setPic({ url: URL.createObjectURL(f), w: b.width, h: b.height, name: f.name }); b.close(); }
    catch { setError("We couldn’t open that file. Use a PNG, JPG or WebP picture."); }
  };
  return <><div className="inputs"><label className="drop" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); load(e.dataTransfer.files[0]); }}>{pic ? "Choose another picture" : "Choose or drop a picture"}<input id="picture" type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => load(e.target.files?.[0])} /></label>{error && <p className="error" role="alert">{error}</p>}
    {fit && s && <ul className="results"><li className={fit.shape ? "good" : "bad"}>{fit.shape ? `Right shape for ${s.name}.` : `Closest to ${s.name}, but it will be cropped.`}</li><li className={fit.sharp ? "good" : "bad"}>{pic!.w} × {pic!.h} px. {fit.sharp ? "Sharp enough." : `Aim for ${s.w} × ${s.h}.`}</li><li>{s.top ? "Keep words and logos out of the shaded area." : "Nothing sits on top of this placement. Keep words off the very edge."}</li></ul>}</div>
    <output className="safe">{pic && s ? <div className="safe-pic" style={{ aspectRatio: `${pic.w}/${pic.h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={pic.url} alt={`Your picture, ${pic.name}`} />{s.top > 0 && <><i style={{ inset: "0 0 auto 0", height: `${s.top}%` }}>Name and logo</i><i style={{ inset: "auto 0 0 0", height: `${s.bottom}%` }}>Caption and buttons</i><i style={{ top: `${s.top}%`, bottom: `${s.bottom}%`, left: 0, width: `${s.side}%` }} /><i style={{ top: `${s.top}%`, bottom: `${s.bottom}%`, right: 0, width: `${s.side}%` }} /></>}</div>
      : <div className="safe-pic empty"><i style={{ inset: "0 0 auto 0", height: "14%" }}>Name and logo</i><p>Your words go here</p><i style={{ inset: "auto 0 0 0", height: "35%" }}>Caption and buttons</i></div>}</output></>;
}
function Claims() {
  const [t, setT] = useState("India’s best face serum. 100% guaranteed glow in 7 days, dermatologist recommended. Free mini with every order.");
  const copy: Copy = { headline: "", subline: "", cta: "", tag: "", primaryText: t, metaHeadline: "", metaDescription: "", googleHeadlines: [], googleDescriptions: [], english: "", claims: [] };
  const flags = checkCopy(copy, []);
  return <><div className="inputs"><label htmlFor="copy">Your ad copy<textarea id="copy" rows={7} maxLength={5000} value={t} onChange={(e) => setT(e.target.value)} /></label></div>
    <output><span>{!t.trim() ? "Nothing to check yet" : flags.length ? `${flags.length} to look at` : "Nothing flagged"}</span>{flags.length > 0 ? <ul className="results">{flags.map((f) => <li className="bad" key={f.text}>{f.text}</li>)}</ul> : <p>{t.trim() ? "No common risky phrases found. You still need proof for any fact in the ad." : "Paste an ad to begin."}</p>}</output></>;
}
function Tired() {
  const [v, setV] = useState({ ctrThen: 2.1, ctrNow: 1.5, cpaThen: 260, cpaNow: 340, freq: 2.8 });
  const n = (k: keyof typeof v, label: string, step: number) => <Num id={k} label={label} step={step} value={v[k]} set={(x) => setV({ ...v, [k]: x })} />;
  const r = fatigue(v), valid = ok(v) && v.ctrThen > 0 && v.cpaThen > 0;
  const change = (n: number, up: string, down: string) => (Math.abs(n) < 0.5 ? "No change" : `${n > 0 ? up : down} ${Math.abs(n).toFixed(0)}%`);
  return <><div className="inputs">{n("ctrThen", "Click rate, best week, %", 0.1)}{n("ctrNow", "Click rate, this week, %", 0.1)}{n("cpaThen", "Cost per order, best week, ₹", 1)}{n("cpaNow", "Cost per order, this week, ₹", 1)}{n("freq", "Frequency, last 7 days", 0.1)}</div>
    <output>{valid ? <><span>This ad is</span><strong className="word">{r.state.toLowerCase()}</strong><dl><div><dt>Click rate</dt><dd>{change(r.ctr, "Down", "Up")}</dd></div><div><dt>Cost per order</dt><dd>{change(r.cpa, "Up", "Down")}</dd></div></dl><p>{r.state === "Worn out" ? "Make two fresh openings now, and move budget to your next best ad." : r.state === "Getting tired" ? "Have a new opening ready this week. Keep the idea." : "Leave it alone and look again next week."}</p></> : <Wait />}</output></>;
}
function Hooks() {
  const [v, setV] = useState(HOOK_FIELDS), [copied, setCopied] = useState(-1);
  const t = (k: keyof typeof v, label: string) => <label htmlFor={k}>{label}<input id={k} maxLength={40} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} /></label>;
  const full = Object.values(v).every((x) => x.trim());
  return <><div className="inputs">{t("product", "What you sell")}{t("problem", "The problem")}{t("moment", "The moment")}{t("price", "Price")}</div>
    <output>{full ? <ul className="hooks">{HOOKS.map((h, i) => { const s = h.make(v); return <li key={i}><small>{h.kind}</small><p>{s}</p><button className="plain" aria-label={`Copy: ${s}`} onClick={() => navigator.clipboard.writeText(s).then(() => setCopied(i), () => setCopied(-1))}>{copied === i ? "Copied" : "Copy"}</button></li>; })}</ul> : <Wait />}</output></>;
}
const day = (iso: string, minus = 0) => new Date(Date.parse(iso) - minus * 864e5).toLocaleDateString("en-IN", { day: "numeric", month: "short", weekday: minus ? undefined : "short", timeZone: "UTC" });
const Festivals = () => <div className="tablewrap wide"><table className="cal"><thead><tr><th>Festival</th><th>Date</th><th>Start the brief</th><th>Launch ads</th><th>Think about</th></tr></thead><tbody>{FESTIVALS.map((f) => <tr key={f.name}><td><b>{f.name}</b><small>{f.where}</small></td><td>{day(f.date)}</td><td>{day(f.date, 42)}</td><td>{day(f.date, 21)}</td><td>{f.idea}</td></tr>)}</tbody></table></div>;
const Sizes = () => <div className="sizes wide">{SPOTS.map((s) => <div key={s.id}><i style={{ aspectRatio: `${s.w}/${s.h}` }}>{s.top > 0 && <><u style={{ top: 0, height: `${s.top}%` }} /><u style={{ bottom: 0, height: `${s.bottom}%` }} /></>}</i><b>{s.name}</b><span>{s.w} × {s.h} px</span></div>)}</div>;

const ALL: Record<string, () => React.ReactNode> = { "ad-score": Score, "delivered-roas": Roas, "safe-zone-checker": Safe, "claim-checker": Claims, "fatigue-checker": Tired, "hook-ideas": Hooks, "festival-calendar": Festivals, "ad-sizes": Sizes };
export function Tool({ slug }: { slug: string }) { const T = ALL[slug]; return <div className="tool"><T /></div>; }
