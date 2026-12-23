"use client";
import { useEffect, useRef, useState } from "react";
import { ClipView } from "./clip";
import type { Step, Update } from "./workspace";
import { checkCopy } from "@/lib/checks";
import { exportGif, exportVideo, type Drawable } from "@/lib/clip";
import { CAST, castFor, CLIP_KINDS, nextUp, PHOTOS, PLACES, TEMPLATES, withArt, type CastId, type Clip, type ClipKind, type PhotoId, type PlaceId, type Template } from "@/lib/templates";
import { LANGS, type Ad, type Lang, type Project } from "@/lib/types";
import { brandFacts, message, post } from "./util";

const drawable = (c: Clip, photo?: string): Drawable => ({ kind: c.template.kind, cast: c.cast, place: c.place, photos: c.photos, lines: c.lines, photo });
const flagsFor = (c: Clip, ads: Ad[]) => checkCopy({ headline: c.lines.join(" \n "), subline: "", cta: "", tag: "", primaryText: c.caption, metaHeadline: "", metaDescription: "", googleHeadlines: [], googleDescriptions: [], english: "", claims: [] }, ads);
const thumb = (id: string) => ({ backgroundImage: `url(/clips/s/${id.slice(0, "bu".includes(id[0]) ? 2 : 3)}.webp)`, backgroundPosition: "bu".includes(id[0]) ? `${(Number(id[2]) % 2) * 100}% ${Math.floor(Number(id[2]) / 2) * 100}%` : "0 0" });

export function Kept({ project, update }: { project: Project; update: Update }) {
  const kept = (project.clips ?? []).filter((c) => c.state === "kept");
  const [busy, setBusy] = useState(""), [error, setError] = useState(""), [note, setNote] = useState("");
  if (!kept.length) return null;
  const save = async (c: Clip, kind: "video" | "gif") => {
    setError(""); setNote("");
    const step = (n: number) => setBusy(`${kind === "gif" ? "Making the GIF" : "Making the video"}, ${Math.round(n * 100)}%`); step(0);
    try {
      const d = drawable(c, project.brand.photo), { blob, ext } = kind === "gif" ? { blob: await exportGif(d, step), ext: "gif" } : await exportVideo(d, step);
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${project.brand.name || "clip"}-${c.template.name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-") + `.${ext}`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
      if (ext === "webm") setNote("This browser saved a WebM file. For an MP4, which Instagram needs, use the latest Chrome, Edge or Safari.");
    } catch (e) { setError(message(e)); } finally { setBusy(""); }
  };
  return <section className="kept"><h3>Kept clips</h3><p className="muted">Vertical, 1080 × 1920, no sound. Add a track from Instagram’s own library when you post.</p>
    {busy && <p className="busy" role="status">{busy}</p>}{error && <p className="error" role="alert">{error}</p>}{note && <p role="status">{note}</p>}
    <ul className="tgrid">{kept.map((c) => <li key={c.id}><div className="phone"><ClipView d={drawable(c, project.brand.photo)} small label={c.lines.join(" ")} /></div>
      <h3>{c.template.name}</h3><p>{c.caption}</p>
      <div className="row"><button className="primary" disabled={!!busy} onClick={() => save(c, "video")}>Video</button><button className="ghost" disabled={!!busy} onClick={() => save(c, "gif")}>GIF</button>
        <button className="link" onClick={() => navigator.clipboard.writeText(c.caption).then(() => setNote("Caption copied."), () => setError("Couldn’t copy the caption."))}>Copy caption</button>
        <button className="link" onClick={() => update((p) => ({ ...p, clips: p.clips?.map((x) => (x.id === c.id ? { ...x, state: "new" } : x)) }))}>Put back</button></div></li>)}</ul></section>;
}

export function Clips({ project, update, go, wanted, clearWanted }: { project: Project; update: Update; go: (s: Step) => void; wanted: Template | null; clearWanted: () => void }) {
  const clips = project.clips ?? [], { brand } = project;
  const deck = clips.filter((c) => c.state === "new"), top = deck[0];
  const [lang, setLang] = useState<Lang>("Hinglish"), [mix, setMix] = useState<ClipKind[]>(Object.keys(CLIP_KINDS) as ClipKind[]);
  const [busy, setBusy] = useState(""), [error, setError] = useState(""), [edit, setEdit] = useState(false), [leaving, setLeaving] = useState<"" | "kept" | "skipped">("");
  const drag = useRef<number | null>(null), card = useRef<HTMLDivElement>(null);
  const ready = !!brand.name && !!brand.product;
  const flags = top ? flagsFor(top, project.ads) : [], stop = flags.some((f) => f.level === "stop");

  const make = async (list: Template[]) => {
    if (!list.length) return setError("Pick at least one kind of clip.");
    setBusy(`Writing ${list.length} clip${list.length > 1 ? "s" : ""} in ${lang}. About 20 seconds.`); setError("");
    try {
      const arts = list.map(withArt);
      const { clips: made } = await post<{ clips: { id: string; lines: string[]; caption: string; english: string }[] }>("/api/clips", {
        brand: brandFacts(brand), lang, recent: clips.slice(0, 20).flatMap((c) => c.lines.slice(0, 2)).map((l) => l.slice(0, 200)),
        templates: arts.map((t) => ({ id: t.id, name: t.name, kind: t.kind, shape: t.shape, lines: t.lines, setting: [t.cast && CAST[t.cast], t.place && PLACES[t.place], t.kind === "slides" && t.photos && `${PHOTOS[t.photos]} photos`].filter(Boolean).join(", ") })) });
      if (!made.length) throw new Error("Nothing came back. Try again.");
      const fresh: Clip[] = made.map((m) => { const t = arts.find((x) => x.id === m.id)!; return { id: crypto.randomUUID(), template: t, cast: t.cast, place: t.place, photos: t.photos, lines: m.lines, lang, caption: m.caption, english: m.english, state: "new" }; });
      update((p) => ({ ...p, clips: [...fresh, ...(p.clips ?? [])] }));
    } catch (e) { setError(message(e)); } finally { setBusy(""); }
  };
  const patch = (x: Partial<Clip>) => update((p) => ({ ...p, clips: p.clips?.map((c) => (c.id === top.id ? { ...c, ...x } : c)) }));
  const decide = (state: "kept" | "skipped") => {
    if (!top || leaving || (state === "kept" && stop)) return;
    setLeaving(state); const id = top.id;
    setTimeout(() => { update((p) => ({ ...p, clips: p.clips?.map((c) => (c.id === id ? { ...c, state } : c)) })); setLeaving(""); setEdit(false); }, 260);
  };
  const decideRef = useRef(decide); useEffect(() => { decideRef.current = decide; });
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if ((e.target as Element).closest("input,textarea,select,button")) return; if (e.key === "ArrowRight") decideRef.current("kept"); if (e.key === "ArrowLeft") decideRef.current("skipped"); };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, []);
  const pool = [...(project.learned ?? []), ...TEMPLATES].filter((t) => mix.includes(t.kind));
  const pics = top ? (top.template.kind === "slides" ? (Object.keys(PHOTOS) as PhotoId[]).filter((k) => k !== "p6") : castFor(top.template.kind)) : [];

  return (
    <div className="page wide-page">
      <div className="title"><h2>Video clips</h2><p className="lead">Keep what you’d post. Skip the rest. Each choice changes which templates come up next.</p></div>
      <div className="maker">
        <label><span className="sr">Language</span><select value={lang} onChange={(e) => setLang(e.target.value as Lang)}>{LANGS.map((l) => <option key={l}>{l}</option>)}</select></label>
        <div className="chips" role="group" aria-label="Kinds to include">{(Object.keys(CLIP_KINDS) as ClipKind[]).map((k) => <button key={k} aria-pressed={mix.includes(k)} onClick={() => setMix((m) => (m.includes(k) ? m.filter((x) => x !== k) : [...m, k]))}>{CLIP_KINDS[k].name}</button>)}</div>
        <button className="primary" disabled={!!busy || !ready} onClick={() => make(nextUp(pool, clips, 6))}>Make 6 clips</button>
      </div>
      {!ready && <p>Tell us about your brand first. <button className="link" onClick={() => go("Brand")}>Add your brand</button></p>}
      {wanted && ready && <div className="wanted"><p>Make a clip from the “{wanted.name}” template?</p><button className="primary" disabled={!!busy} onClick={() => { make([wanted]); clearWanted(); }}>Make it</button><button className="link" onClick={clearWanted}>Not now</button></div>}
      {busy && <p className="busy" role="status">{busy}</p>}{error && <p className="error" role="alert">{error}</p>}
      {top ? <div className="deckrow">
        <div className="source"><small>{top.template.learned ? `Learned from ${top.template.learned.from}` : "The template"}</small><div className="phone"><ClipView d={withArt(top.template)} small label={`Template example: ${top.template.lines.join(" ")}`} /></div><h3>{top.template.name}</h3><p>{top.template.why}</p></div>
        <div className="deckcol">
          <div className="deck">
            {deck.slice(1, 3).map((c, i) => <i key={c.id} className={`under u${i + 1}`} />)}
            <div ref={card} key={top.id} className={`phone top ${leaving}`} onPointerDown={(e) => { drag.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
              onPointerMove={(e) => { if (drag.current != null && card.current) { const x = e.clientX - drag.current; card.current.style.transform = `translateX(${x}px) rotate(${x / 22}deg)`; } }}
              onPointerUp={(e) => { const x = e.clientX - (drag.current ?? e.clientX); drag.current = null; if (card.current) card.current.style.transform = ""; if (Math.abs(x) > 110) decide(x > 0 ? "kept" : "skipped"); }} onPointerCancel={() => { drag.current = null; if (card.current) card.current.style.transform = ""; }}>
              <ClipView d={drawable(top, brand.photo)} label={top.lines.join(" ")} /></div>
          </div>
          <div className="verbs"><button className="round" aria-label="Skip" onClick={() => decide("skipped")}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
            <button className="ghost" aria-pressed={edit} onClick={() => setEdit(!edit)}>{edit ? "Done" : "Edit"}</button>
            <button className="round yes" aria-label="Keep" disabled={stop} onClick={() => decide("kept")}><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7" /></svg></button></div>
          <small className="muted">{deck.length} to look at</small>
        </div>
        <div className="about">
          {edit ? <div className="edit">
            {top.lines.map((l, i) => <label key={i}><b>{CLIP_KINDS[top.template.kind].slots > 1 ? `${top.template.kind === "slides" ? "Slide" : top.template.kind === "chat" ? "Message" : "Line"} ${i + 1}` : "Line"}</b><textarea rows={3} maxLength={180} value={l} onChange={(e) => patch({ lines: top.lines.map((x, k) => (k === i ? e.target.value : x)) })} /></label>)}
            <label><b>Caption</b><textarea rows={3} maxLength={500} value={top.caption} onChange={(e) => patch({ caption: e.target.value })} /></label>
            <fieldset><legend>{top.template.kind === "slides" ? "Photos" : "Person"}</legend><div className="picks">{pics.map((k) => <button key={k} type="button" aria-label={k[0] === "p" ? PHOTOS[k as PhotoId] : CAST[k as CastId]} aria-pressed={k === (top.template.kind === "slides" ? top.photos : top.cast)} style={thumb(k)} onClick={() => patch(k[0] === "p" ? { photos: k as PhotoId } : { cast: k as CastId })} />)}</div></fieldset>
            {top.template.kind === "green" && <fieldset><legend>Place</legend><div className="picks">{(Object.keys(PLACES) as PlaceId[]).map((k) => <button key={k} type="button" aria-label={PLACES[k]} aria-pressed={k === top.place} style={thumb(k)} onClick={() => patch({ place: k })} />)}</div></fieldset>}
          </div> : <><small>{CLIP_KINDS[top.template.kind].name}, {top.lang}</small>{top.english && <p className="pre">{top.english}</p>}<p className="cap">{top.caption}</p></>}
          {flags.length > 0 && <ul className="flags">{flags.map((f) => <li key={f.text} className={f.level}>{f.text}</li>)}</ul>}
        </div>
      </div> : !busy && ready && <div className="emptydeck">{nextUp(pool, clips, 5).map((t, i) => <div key={t.id} className="phone"><ClipView d={withArt(t)} small still={i > 2} label={`${t.name} template`} /></div>)}<p>These templates are next in line. Make 6 clips to see them with your brand’s words.</p></div>}
      <Kept project={project} update={update} />
    </div>
  );
}
