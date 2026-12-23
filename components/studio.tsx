"use client";
import { Empty } from "@/components/empty";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Step, Update } from "./workspace";
import { checkCopy, visibleLength } from "@/lib/checks";
import { draw, SIZES, type Size } from "@/lib/render";
import type { Brand, Copy, Creative, Layout, Project } from "@/lib/types";
import { message } from "./util";

export function Preview({ c, brand, size }: { c: Creative; brand: Brand; size: Size }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState("");
  const { image, layout, copy, lang } = c, { name, panel, accent } = brand;
  useEffect(() => {
    // Draw off screen first, so a slow earlier draw can never land on top of a newer one.
    let live = true;
    const off = document.createElement("canvas");
    draw(off, { size, layout, image, copy, lang, brand: { name, panel, accent } }).then(() => {
      if (!live || !ref.current) return;
      ref.current.width = off.width; ref.current.height = off.height;
      ref.current.getContext("2d")!.drawImage(off, 0, 0); setError("");
    }, (e) => live && setError(message(e)));
    return () => { live = false; };
  }, [image, layout, copy, lang, size, name, panel, accent]);
  return <>{error && <p className="error">{error}</p>}<canvas ref={ref} role="img" aria-label={`${copy.headline}. ${copy.subline}`} style={{ aspectRatio: `${SIZES[size].w} / ${SIZES[size].h}` }} /></>;
}

const LAYOUTS: { id: Layout; label: string }[] = [{ id: "panel", label: "Colour panel" }, { id: "poster", label: "Full photo" }, { id: "card", label: "White card" }];
const TEXT: { key: keyof Copy; label: string; long?: boolean; max?: number }[] = [
  { key: "headline", label: "Headline on picture" }, { key: "subline", label: "Second line" }, { key: "tag", label: "Offer tag" }, { key: "cta", label: "Button" },
  { key: "primaryText", label: "Meta caption", long: true }, { key: "metaHeadline", label: "Meta headline", max: 40 }, { key: "metaDescription", label: "Meta description", max: 30 }];

export function Studio({ project, update, go }: { project: Project; update: Update; go: (s: Step) => void }) {
  const { creatives, brand, ads } = project;
  const [size, setSize] = useState<Size>("feed");
  const [openId, setOpenId] = useState("");
  const open = creatives.find((c) => c.id === openId) ?? creatives[0];
  const flags = useMemo(() => (open ? checkCopy(open.copy, ads) : []), [open, ads]);
  if (!open) return <Empty title="Image studio" text="Choose ideas in the brief and your finished ads open here. You can change any word before you approve one." note="What we check on every ad" rows={[["Copied lines", "Compared with each rival ad you added"], ["Rival names", "Stopped before you can approve"], ["Claims", "Listed for you to prove"], ["Sizes", "Feed, square, Story and wide"]]}><button className="primary" onClick={() => go("Brief")}>Go to the brief</button></Empty>;

  const patch = (x: Partial<Creative>) => update((p) => ({ ...p, creatives: p.creatives.map((c) => (c.id === open.id ? { ...c, ...x } : c)) }));
  // Any edit takes the approval away, so nobody ships words they have not looked at.
  const text = (x: Partial<Copy>) => patch({ copy: { ...open.copy, ...x }, approved: false });
  const stop = flags.some((f) => f.level === "stop");
  const approved = creatives.filter((c) => c.approved).length;

  return (
    <div className="studio">
      <div className="strip" role="group" aria-label="All ads">{creatives.map((c) => (
        <button key={c.id} aria-pressed={c.id === open.id} onClick={() => setOpenId(c.id)}><Preview c={c} brand={brand} size="feed" /><span>{c.lang}{c.approved && <b> Approved</b>}</span></button>))}</div>
      <div className="stage">
        <div className="tabs" role="group" aria-label="Size">{(Object.keys(SIZES) as Size[]).map((s) => <button key={s} aria-pressed={s === size} onClick={() => setSize(s)}>{SIZES[s].label}</button>)}</div>
        <div className={`board ${size}`}><Preview c={open} brand={brand} size={size} /></div>
        {size !== "wide" && <div className="tabs" role="group" aria-label="Layout">{LAYOUTS.map((l) => <button key={l.id} aria-pressed={l.id === open.layout} onClick={() => patch({ layout: l.id })}>{l.label}</button>)}</div>}
      </div>
      <aside>
        <h2>{open.title}</h2><p className="muted">{open.lang}</p>
        {open.copy.english && <details open><summary>In English</summary><p className="pre">{open.copy.english}</p></details>}
        {flags.length > 0 && <ul className="flags">{flags.map((f) => <li key={f.text} className={f.level}>{f.text}</li>)}</ul>}
        <div className="row">
          <button className="primary" disabled={stop && !open.approved} onClick={() => patch({ approved: !open.approved })}>{open.approved ? "Take back approval" : "Approve this ad"}</button>
          <button className="link" onClick={() => { if (confirm("Delete this ad?")) update((p) => ({ ...p, creatives: p.creatives.filter((c) => c.id !== open.id) })); }}>Delete</button>
        </div>
        {stop && <p className="error">Fix the red items before approving.</p>}
        <div className="edit">
          {TEXT.map((f) => <label key={f.key}><b>{f.label}{f.max && <em>{visibleLength(open.copy[f.key] as string)}/{f.max}</em>}</b>
            {f.long ? <textarea rows={5} value={open.copy[f.key] as string} onChange={(e) => text({ [f.key]: e.target.value })} /> : <input value={open.copy[f.key] as string} onChange={(e) => text({ [f.key]: e.target.value })} />}</label>)}
          <label><b>Google headlines, one per line (30 characters each)</b><textarea rows={8} value={open.copy.googleHeadlines.join("\n")} onChange={(e) => text({ googleHeadlines: e.target.value.split("\n") })} /></label>
          <label><b>Google descriptions, one per line (90 characters each)</b><textarea rows={6} value={open.copy.googleDescriptions.join("\n")} onChange={(e) => text({ googleDescriptions: e.target.value.split("\n") })} /></label>
        </div>
        {approved > 0 && <button className="ghost" onClick={() => go("Ship")}>Ship {approved} approved</button>}
      </aside>
    </div>
  );
}
