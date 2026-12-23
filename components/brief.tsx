"use client";
import { Empty } from "@/components/empty";
import { useState } from "react";
import type { Step, Update } from "./workspace";
import { LANGS, type Concept, type Copy, type Creative, type Lang, type Project } from "@/lib/types";
import { brandFacts, message, post } from "./util";

export function BriefView({ project, update, go }: { project: Project; update: Update; go: (s: Step) => void }) {
  const { brief, ads, brand } = project;
  const [langs, setLangs] = useState<Lang[]>(["Hinglish", "English"]);
  const [chosen, setChosen] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  if (!brief) return <Empty title="Image brief" text="Tick a few rival ads first. We’ll work out what they share, what they leave out and what your brand could say." note="Part of a brief for a made-up snack brand" rows={[["They all use", "A trial pack under ₹150"], ["Nobody says", "What to eat at 4 pm in the office"], ["Your idea", "The desk-drawer snack"], ["You can prove", "Roasted, 6 g protein a pack"]]}><button className="primary" onClick={() => go("Rival ads")}>Go to rival ads</button></Empty>;

  const cite = (ids: string[]) => ids.map((i) => ads.find((a) => a.id === i)).filter((a) => !!a).map((a) => `${a.advertiser}: “${a.headline || a.text.slice(0, 40)}”`);
  const toggle = <T,>(l: T[], x: T) => (l.includes(x) ? l.filter((y) => y !== x) : [...l, x]);
  const total = chosen.length * langs.length;

  async function make() {
    setError(""); setStatus(`Making ${total} ads. About 30 seconds.`);
    let done = 0;
    const problems: string[] = [];
    // One picture is shared by every language of an idea, which keeps the look and the cost steady.
    await Promise.all(brief!.concepts.filter((c) => chosen.includes(c.id)).map(async (c: Concept, n) => {
      try {
        const image = post<{ image: string }>("/api/image", { direction: c.imageDirection, product: brand.product, photo: brand.photo });
        image.catch(() => {});
        const results = await Promise.allSettled(langs.map(async (lang) => {
          const [copy, pic] = await Promise.all([
            post<Copy>("/api/copy", { brand: brandFacts(brand), lang, concept: { title: c.title, angle: c.angle, hook: c.hook, audience: c.audience } }), image]);
          const made: Creative = { id: crypto.randomUUID(), conceptId: c.id, title: c.title, lang, copy, image: pic.image, layout: (["panel", "poster", "card"] as const)[n % 3], approved: false };
          update((p) => ({ ...p, creatives: [made, ...p.creatives] }));
          setStatus(`${++done} of ${total} ads ready`);
        }));
        results.forEach((r, i) => { if (r.status === "rejected") problems.push(`${c.title} in ${langs[i]}: ${message(r.reason)}`); });
      } catch (e) { problems.push(`${c.title}: ${message(e)}`); }
    }));
    setStatus("");
    if (problems.length) setError([...new Set(problems)].join(" ")); else go("Studio");
  }

  return (
    <div className="page">
      <h2>Brief</h2>
      <p className="lead">{brief.summary}</p>
      <h3>What the ads that lasted share</h3>
      <ul className="patterns">{brief.patterns.map((p) => <li key={p.name}><b>{p.name}</b><p>{p.detail}</p><small>{cite(p.evidence).join(" · ") || "No single ad shows this clearly"}</small></li>)}</ul>
      <h3>What nobody is saying</h3>
      <ul className="gaps">{brief.gaps.map((g) => <li key={g}>{g}</li>)}</ul>
      <h3>Ideas for {brand.name}</h3>
      <div className="concepts">{brief.concepts.map((c) => (
        <label key={c.id} className={chosen.includes(c.id) ? "on" : ""}>
          <input type="checkbox" disabled={!!status} checked={chosen.includes(c.id)} onChange={() => setChosen(toggle(chosen, c.id))} />
          <div><b>{c.title}</b><p>{c.angle}</p><p>{c.why}</p><small>{c.format && <>Format: {c.format}. </>}{c.basedOn.length ? `Built on ${cite(c.basedOn).join(" · ")}` : "New angle, no rival uses it"}</small></div>
        </label>))}</div>
      <fieldset className="langs"><legend>Languages</legend>{LANGS.map((l) => <label key={l} className={langs.includes(l) ? "on" : ""}><input type="checkbox" disabled={!!status} checked={langs.includes(l)} onChange={() => setLangs(toggle(langs, l))} />{l}</label>)}</fieldset>
      <button className="primary" disabled={!total || total > 20 || !!status} onClick={make}>{total ? `Make ${total} ad${total > 1 ? "s" : ""}` : "Pick an idea and a language"}</button>
      {total > 20 && <p className="error">That is {total} ads. Make up to 20 at a time.</p>}
      {status && <p className="busy" role="status">{status}</p>}
      {error && <p className="error" role="alert">{error} <button className="link" onClick={() => go("Studio")}>See the ads that worked</button></p>}
    </div>
  );
}
