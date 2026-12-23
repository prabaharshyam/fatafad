"use client";
import { useState } from "react";
import { ClipView } from "@/components/clip";
import { CLIP_KINDS, TEMPLATES, type ClipKind } from "@/lib/templates";

export function Gallery() {
  const [kind, setKind] = useState<ClipKind | "all">("all");
  const list = TEMPLATES.filter((t) => kind === "all" || t.kind === kind);
  return <>
    <div className="filters"><div role="group" aria-label="Kind of clip"><button aria-pressed={kind === "all"} onClick={() => setKind("all")}>All</button>{(Object.keys(CLIP_KINDS) as ClipKind[]).map((k) => <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)}>{CLIP_KINDS[k].name}</button>)}</div></div>
    {kind !== "all" && <p className="lead">{CLIP_KINDS[kind].idea}</p>}
    <ul className="tgrid">{list.map((t, i) => <li key={t.id}><div className="phone"><ClipView d={t} small offset={i * 0.6} label={`Example clip: ${t.lines.join(" ")}`} /></div><h2>{t.name}</h2><p>{t.why}</p><small>{CLIP_KINDS[t.kind].name}</small></li>)}</ul>
  </>;
}
