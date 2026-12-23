"use client";
import { useState } from "react";
import { FORMATS, type Kind } from "@/lib/formats";
const KINDS: ("All" | Kind)[] = ["All", "Offer", "Product news", "Lifestyle", "Problem and solution", "Proof"];
// Take one of each kind in turn, so the full list shows its range.
const MIXED = FORMATS.map((f, i) => ({ f, turn: FORMATS.slice(0, i).filter((x) => x.kind === f.kind).length })).sort((a, b) => a.turn - b.turn).map((x) => x.f);
export function Library() {
  const [kind, setKind] = useState<(typeof KINDS)[number]>("All"), [q, setQ] = useState("");
  const list = MIXED.filter((f) => (kind === "All" || f.kind === kind) && `${f.name} ${f.idea} ${f.use}`.toLowerCase().includes(q.trim().toLowerCase()));
  return <>
    <div className="filters"><div role="group" aria-label="Type of ad">{KINDS.map((k) => <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>)}</div>
      <input id="format-search" type="search" aria-label="Search formats" placeholder="Search formats" value={q} onChange={(e) => setQ(e.target.value)} /></div>
    <ul className="library" aria-live="polite">{list.map((f) => <li key={f.name} data-kind={f.kind}><p>{f.line}</p><div><h2>{f.name}</h2><span>{f.idea}</span><small>Good for: {f.use}</small></div></li>)}</ul>
    {!list.length && <p>No format matches that. Try a shorter word.</p>}
  </>;
}
