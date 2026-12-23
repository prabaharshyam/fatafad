"use client";
import { useState } from "react";
import { ClipView } from "./clip";
import type { Step, Update } from "./workspace";
import { learn, learnAds } from "./learner";
import { templateId, toLearn } from "@/lib/learn";
import { CLIP_KINDS, rank, TEMPLATES, withArt, type ClipKind, type Template } from "@/lib/templates";
import type { Ad, Project } from "@/lib/types";
import { message, readImage } from "./util";

export function Templates({ project, update, go, make }: { project: Project; update: Update; go: (s: Step) => void; make: (t: Template) => void }) {
  const learned = project.learned ?? [];
  const [kind, setKind] = useState<ClipKind | "all" | "learned">("all");
  const [busy, setBusy] = useState(""), [error, setError] = useState("");
  const [days, setDays] = useState("");
  const [now] = useState(() => Date.now());
  const list = rank([...learned, ...TEMPLATES], project.clips ?? []).filter((t) => (kind === "all" ? true : kind === "learned" ? !!t.learned : t.kind === kind));
  const fresh = toLearn(project, now).slice(0, 4), passed = project.ads.filter((a) => project.passed?.includes(templateId(a)) && !learned.some((t) => t.id === templateId(a)));
  const auto = !project.sample && project.autoLearn !== false;
  const study = async (list: Ad[]) => {
    setBusy("Studying how they’re built…"); setError("");
    const { ok, failed, why } = await learnAds(update, list);
    setBusy(""); if (ok) setKind("learned"); if (failed) setError(`${failed} of ${list.length} didn’t work. ${why}`);
  };

  const run = async (label: string, jobs: (() => Promise<void>)[]) => {
    setBusy(label); setError("");
    const bad = (await Promise.allSettled(jobs.map((j) => j()))).filter((r) => r.status === "rejected");
    setBusy(""); if (bad.length < jobs.length) setKind("learned");
    if (bad.length) setError(`${bad.length} of ${jobs.length} didn’t work. ${message(bad[0].reason)}`);
  };

  return (
    <div className="page wide-page">
      <div className="title"><h2>Templates</h2><p className="lead">Ways of building a clip. Teach it from ads that keep running, and it gets better at your market.</p></div>
      <section className="teach">
        <div><h3>Learn from rivals</h3>
          <p>{fresh.length ? `${fresh.length} rival ad${fresh.length > 1 ? "s have" : " has"} run 45 days or more. We keep how each one is built and leave its words behind.` : learned.length ? "You’ve learned from every long-running ad so far. Add more rival ads to keep going." : "Add rival ads first. The ones that run 45 days or more can be turned into templates here."}</p>
          {fresh.length ? <button className="primary" disabled={!!busy} onClick={() => study(fresh)}>Learn from {fresh.length} ad{fresh.length > 1 ? "s" : ""}</button> : <button className="ghost" onClick={() => go("Rival ads")}>Add rival ads</button>}
          {passed.length > 0 && <button className="link" disabled={!!busy} onClick={() => study(passed.slice(0, 4))}>Try {passed.length} skipped or forgotten ad{passed.length > 1 ? "s" : ""} again</button>}
          {!project.sample && <label className="check"><input type="checkbox" checked={auto} onChange={(e) => update((p) => ({ ...p, autoLearn: e.target.checked }))} />Keep learning by itself while the app is open</label>}</div>
        <div><h3>Learn from screenshots</h3>
          <p>Ads, reels or memes that are everywhere this week, up to six at a time. We keep the format and use our own AI people, never the person in the picture.</p>
          <div className="row"><label className="days"><span className="sr">Days it has run</span><input type="number" min={1} max={2000} placeholder="Days run" value={days} onChange={(e) => setDays(e.target.value)} /></label>
            <label className="ghost file">Choose screenshots<input type="file" multiple disabled={!!busy} accept="image/png,image/jpeg,image/webp" onChange={(e) => {
              const f = [...(e.target.files ?? [])].slice(0, 6); e.target.value = ""; if (!f.length) return;
              run(`Studying ${f.length} screenshot${f.length > 1 ? "s" : ""}…`, f.map((x) => async () => learn(update, `shot-${crypto.randomUUID()}`, "a screenshot you added", { text: "", image: await readImage(x), days: Number(days) || null })));
            }} /></label></div></div>
      </section>
      {busy && <p className="busy" role="status">{busy}</p>}{error && <p className="error" role="alert">{error}</p>}
      <div className="chips" role="group" aria-label="Kind of clip">
        {([["all", "All"], ...(learned.length ? [["learned", `Learned (${learned.length})`]] : []), ...Object.entries(CLIP_KINDS).map(([k, v]) => [k, v.name])] as [typeof kind, string][]).map(([k, n]) => <button key={k} aria-pressed={kind === k} onClick={() => setKind(k)}>{n}</button>)}
      </div>
      <ul className="tgrid">{list.map((t, i) => <li key={t.id}>
        <div className="phone"><ClipView d={withArt(t)} small label={`${t.name}: ${t.lines.join(" ")}`} offset={(i % 5) * 0.7} /></div>
        <h3>{t.name}</h3>
        <p>{t.why}</p>
        <small>{t.learned ? `Learned from ${t.learned.from}${t.learned.days ? `, ${t.learned.ended ? `ended after ${t.learned.days} days` : `${t.learned.days} days running`}` : ""}` : CLIP_KINDS[t.kind].name}</small>
        <div className="row"><button className="ghost" onClick={() => make(t)}>Use this</button>{t.learned && <button className="link" onClick={() => update((p) => ({ ...p, learned: (p.learned ?? []).filter((y) => y.id !== t.id), passed: [...(p.passed ?? []), t.id] }))}>Forget</button>}</div>
      </li>)}</ul>
    </div>
  );
}
