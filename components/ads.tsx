"use client";
import { useEffect, useRef, useState } from "react";
import type { Step, Update } from "./workspace";
import { due, mergeAds } from "@/lib/learn";
import { daysRun, stayingPower, verdict } from "@/lib/score";
import type { Ad, Brief, Project, Xray } from "@/lib/types";
import { brandFacts, message, post, readImage } from "./util";

type Read = { ads: { advertiser: string; headline: string; text: string; format: Ad["format"]; language: string; startedRunning: string | null; ended: string | null; active: boolean | null; variants: number | null }[] };
const libraryUrl = (q: string) => `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=IN&q=${encodeURIComponent(q)}&search_type=keyword_unordered`;
const googleUrl = "https://adstransparency.google.com/?region=IN";

export function Ads({ project, update, go }: { project: Project; update: Update; go: (s: Step) => void }) {
  const { ads, brand } = project;
  const [rival, setRival] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [google, setGoogle] = useState(false);
  const [now] = useState(() => Date.now());
  useEffect(() => { fetch("/api/google-ads").then((r) => r.json()).then((d) => setGoogle(!!d.ready), () => {}); }, []);

  const add = (list: Ad[]) => update((p) => ({ ...p, ads: mergeAds(p.ads, list).ads }));
  const rivals = project.rivals ?? [];
  const keep = (name: string) => { if (name && !rivals.some((r) => r.name.toLowerCase() === name.toLowerCase())) update((p) => ({ ...p, rivals: [...(p.rivals ?? []), { name }].slice(0, 25) })); setRival(""); };
  const checked = (name: string) => update((p) => ({ ...p, rivals: p.rivals?.map((r) => (r.name === name ? { ...r, meta: new Date().toISOString() } : r)) }));
  const ago = (d?: string) => { if (!d) return "Not checked yet"; const n = Math.floor((now - Date.parse(d)) / 86400_000); return n < 1 ? "Checked today" : `Checked ${n} day${n > 1 ? "s" : ""} ago`; };
  const patch = (id: string, x: Partial<Ad>) => update((p) => ({ ...p, ads: p.ads.map((a) => (a.id === id ? { ...a, ...x } : a)) }));
  const run = async (label: string, fn: () => Promise<void>) => { setBusy(label); setError(""); try { await fn(); } catch (e) { setError(message(e)); } finally { setBusy(""); } };

  const screenshots = (files: File[]) => run("Reading screenshots…", async () => {
    const problems: string[] = [];
    for (const [i, f] of files.entries()) {
      setBusy(`Reading screenshot ${i + 1} of ${files.length}…`);
      try {
        const image = await readImage(f);
        const { ads: found } = await post<Read>("/api/read-ad", { image });
        if (!found.length) { problems.push(`No ads found in ${f.name}.`); continue; }
        add(found.map((a) => ({
          id: crypto.randomUUID(), advertiser: a.advertiser || "Unknown advertiser", platform: "meta", headline: a.headline, text: a.text, format: a.format, language: a.language,
          firstSeen: a.startedRunning ?? undefined, lastSeen: a.ended ?? undefined, active: a.active ?? undefined, variants: a.variants ?? undefined,
          thumb: found.length === 1 ? image : undefined, picked: true,
        })));
      } catch (e) { problems.push(`${f.name}: ${message(e)}`); }
    }
    if (problems.length) throw new Error(problems.join(" "));
  });

  // Paste a screenshot straight from the clipboard, so checking five rivals doesn't mean saving files.
  const paste = useRef(screenshots); useEffect(() => { paste.current = screenshots; });
  useEffect(() => {
    const on = (e: ClipboardEvent) => { const f = [...(e.clipboardData?.files ?? [])].filter((x) => /^image\/(png|jpeg|webp)$/.test(x.type)); if (f.length) { e.preventDefault(); paste.current(f); } };
    addEventListener("paste", on); return () => removeEventListener("paste", on);
  }, []);

  const readPicked = (list: Ad[]) => run("Reading Google ads…", async () => {
    let failed = 0;
    for (const [i, a] of list.entries()) {
      setBusy(`Reading ad ${i + 1} of ${list.length}…`);
      try {
        const [x] = (await post<Read>("/api/read-ad", { image: a.thumb })).ads;
        if (x) patch(a.id, { headline: x.headline, text: x.text, language: x.language }); else failed++;
      } catch { failed++; }
    }
    if (failed) throw new Error(`${failed} of ${list.length} ads could not be read. Type their text in, or untick them.`);
  });

  const xray = (list: Ad[]) => run(`Taking ${list.length} ads apart. About 20 seconds.`, async () => {
    const { ads: read } = await post<{ ads: (Xray & { id: string })[] }>("/api/xray", { ads: list.map((a) => ({ id: a.id, headline: a.headline.slice(0, 500), text: a.text.slice(0, 4000), format: a.format, language: a.language.slice(0, 40) })) });
    for (const { id, ...x } of read) patch(id, { xray: x });
    if (read.length < list.length) throw new Error(`${list.length - read.length} of ${list.length} ads could not be read. Try again.`);
  });

  const picked = ads.filter((a) => a.picked);
  const usable = picked.filter((a) => a.headline || a.text);
  const unread = picked.filter((a) => a.platform === "google" && a.thumb && !a.headline && !a.text);
  const toXray = usable.filter((a) => !a.xray).slice(0, 40);
  const kinds = Object.entries(Object.groupBy(ads.filter((a) => a.xray), (a) => a.xray!.kind)).map(([k, l]) => ({ k, n: l!.length, lasted: l!.filter((a) => verdict(a, now) === "Long-runner").length })).sort((a, b) => b.n - a.n);
  const sorted = [...ads].sort((a, b) => (stayingPower(b, now) ?? -1) - (stayingPower(a, now) ?? -1));

  return (
    <div className="page">
      <h2>Rival ads</h2>
      <p className="lead">Brands stop paying for ads that lose money, so an ad that keeps running is a good sign. Ad libraries don’t publish spend, clicks or ROAS for commercial ads in India, so days running is the best public signal.</p>

      <section className="collect">
        {rivals.length > 0 && <div className="round-up"><h3>Your weekly check</h3><ul>{rivals.map((r) => <li key={r.name}><b>{r.name}</b><small className={due(r.meta, now) ? "due" : ""}>{ago(r.meta)}</small>
          <a className="ghost" href={libraryUrl(r.name)} target="_blank" rel="noreferrer" onClick={() => checked(r.name)}>Open on Meta</a><button className="link" aria-label={`Stop checking ${r.name}`} onClick={() => update((p) => ({ ...p, rivals: p.rivals?.filter((x) => x.name !== r.name) }))}>Remove</button></li>)}</ul>
          <p>{google ? "Google ads are looked up by themselves once a week. " : ""}For Meta, open each rival, take screenshots and paste them here. Ads you’ve added before get new dates, and new ones that have lasted become templates.</p></div>}
        <label><b>Rival brand</b>
          <input value={rival} onChange={(e) => setRival(e.target.value)} placeholder="Brand name or website" /></label>
        <div className="row">
          <button className="ghost" disabled={rival.trim().length < 2} onClick={() => keep(rival.trim())}>Check every week</button>
          <a className="ghost" href={libraryUrl(rival || brand.name)} target="_blank" rel="noreferrer">Open Meta Ad Library</a>
          {google ? <button className="ghost" disabled={!!busy || rival.trim().length < 2} onClick={() => run("Looking up Google ads…", async () => {
            const { ads: found } = await post<{ ads: Ad[] }>("/api/google-ads", { query: rival.trim() });
            if (!found.length) throw new Error(`No Google ads found in India for “${rival.trim()}”. Try the website address.`);
            add(found.map((a, i) => ({ ...a, picked: i < 10 })));
          })}>Get Google ads</button> : <a className="ghost" href={googleUrl} target="_blank" rel="noreferrer">Open Google Ads Transparency</a>}
          <label className="primary file">Add screenshots
            <input type="file" multiple disabled={!!busy} accept="image/png,image/jpeg,image/webp" onChange={(e) => { const f = [...(e.target.files ?? [])]; e.target.value = ""; if (f.length) screenshots(f); }} /></label>
        </div>
        <small>Take a screenshot of the ads you want, with the “Started running on” line showing. You can also paste them. We read the text, dates and number of copies.</small>
        {busy && <p className="busy" role="status">{busy}</p>}
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      {ads.length > 0 && <>
        <div className="tablewrap"><table>
          <thead><tr><th><span className="sr">Use</span></th><th>Ad</th><th className="num">Days run</th><th className="num">Copies</th><th>Staying power</th><th><span className="sr">Remove</span></th></tr></thead>
          <tbody>{sorted.map((a) => {
            const score = stayingPower(a, now), v = verdict(a, now);
            return <tr key={a.id} className={a.picked ? "" : "off"}>
              <td><input type="checkbox" checked={a.picked} aria-label={`Use ${a.advertiser}: ${a.headline}`} onChange={(e) => patch(a.id, { picked: e.target.checked })} /></td>
              <td><div className="adcell">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {a.thumb && <img src={a.thumb} alt="" loading="lazy" />}
                <div><b>{a.headline || (a.text ? a.text.slice(0, 60) : "Not read yet")}</b><p>{a.text}</p>
                  <small>{[a.advertiser, a.platform === "meta" ? "Meta" : "Google", a.format, a.language].filter(Boolean).join(", ")}{a.link && <> <a href={a.link} target="_blank" rel="noreferrer">See ad</a></>}</small>
                  {a.xray && <dl className="xray"><div><dt>Type</dt><dd>{a.xray.kind}</dd></div><div><dt>Hook</dt><dd>{a.xray.hook}, {a.xray.hookStrength}/10</dd></div><div><dt>Offer</dt><dd>{a.xray.offer || "None"}, {a.xray.offerStrength}/10</dd></div><div><dt>Claim risk</dt><dd>{a.xray.claimRisk}</dd></div><p>{a.xray.note}</p></dl>}</div>
              </div></td>
              <td className="num">{daysRun(a, now) ?? <input type="date" aria-label={`Start date for ${a.advertiser}`} onChange={(e) => e.target.value && patch(a.id, { firstSeen: e.target.value, active: a.active ?? true })} />}</td>
              <td className="num">{a.variants ?? "–"}</td>
              <td><div className="power"><span>{v}</span>{score != null && <><i><u style={{ width: `${score}%` }} /></i><em>{score}</em></>}</div></td>
              <td><button className="link" aria-label={`Remove ${a.advertiser}: ${a.headline}`} onClick={() => update((p) => ({ ...p, ads: p.ads.filter((x) => x.id !== a.id) }))}>Remove</button></td>
            </tr>; })}</tbody>
        </table></div>
        <details><summary>How staying power is worked out</summary>
          <p>Out of 100: up to 70 for days run (full marks at 90 days), up to 20 for copies running at once (full marks at 8), and 10 if it is still live. A big brand can keep a weak ad running, so treat it as a clue and not as proof.</p></details>
        {kinds.length > 0 && <section className="kinds"><h3>What rivals are running</h3><ul>{kinds.map(({ k, n, lasted }) => <li key={k}><b>{k}</b> {n} ad{n > 1 ? "s" : ""}, {lasted} lasted 45 days or more</li>)}</ul><small>Type, hook and offer are read by AI. Marks out of 10 are its opinion of the writing, and not results.</small></section>}
        {unread.length > 0 && <button className="ghost" disabled={!!busy} onClick={() => readPicked(unread)}>Read text in {unread.length} Google ad{unread.length > 1 ? "s" : ""}</button>}
        <div className="row">
          {toXray.length > 0 && <button className="ghost" disabled={!!busy} onClick={() => xray(toXray)}>X-ray {toXray.length} ad{toXray.length > 1 ? "s" : ""}</button>}
          <button className="primary" disabled={!!busy || !usable.length || !brand.name || !brand.product} onClick={() => run("Comparing ads and planning yours. This takes about 20 seconds.", async () => {
            const brief = await post<Brief>("/api/brief", { brand: brandFacts(brand), ads: usable.slice(0, 40).map((a) => ({ id: a.id, advertiser: a.advertiser.slice(0, 120), platform: a.platform, headline: a.headline.slice(0, 500), text: a.text.slice(0, 4000), format: a.format, language: a.language.slice(0, 40), days: daysRun(a) ?? null, variants: a.variants ?? null, verdict: verdict(a), xray: a.xray && { ...a.xray, offer: a.xray.offer.slice(0, 200) } })) });
            update((p) => ({ ...p, brief })); go("Brief");
          })}>Write a brief from {Math.min(40, usable.length)} ads</button>
          {(!brand.name || !brand.product) && <button className="link" onClick={() => go("Brand")}>Add your brand first</button>}
        </div>
      </>}
    </div>
  );
}
