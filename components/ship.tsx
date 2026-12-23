"use client";
import { Empty } from "@/components/empty";
import { useState } from "react";
import type { Step, Update } from "./workspace";
import { Kept } from "./clips";
import { buildZip } from "@/lib/export";
import { toJpeg } from "@/lib/render";
import type { Project } from "@/lib/types";
import { Preview } from "./studio";
import { message, post } from "./util";

type Named = { id: string; name: string; currency?: string };
const asData = (b: Blob) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result as string); r.onerror = () => no(new Error("Could not read the picture.")); r.readAsDataURL(b); });

export function Ship({ project, update, go }: { project: Project; update: Update; go: (s: Step) => void }) {
  const { brand } = project;
  const list = project.creatives.filter((c) => c.approved);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const [conn, setConn] = useState<{ accounts: Named[]; pages: Named[] } | null>(null);
  const [form, setForm] = useState({ account: "", page: "", pixel: "", budget: "500" });
  const [done, setDone] = useState<{ ads: number; link: string } | null>(null);
  const run = async (label: string, fn: () => Promise<void>) => { setBusy(label); setError(""); try { await fn(); } catch (e) { setError(message(e)); } finally { setBusy(""); } };
  const clips = project.clips?.some((c) => c.state === "kept");
  if (!list.length && !clips) return <Empty title="Download" text="Keep a clip or approve an image ad, and its files will be waiting here." note="What a download looks like" rows={[["Clips", "Vertical MP4, or a GIF for WhatsApp"], ["Image ads", "Four sizes, named by idea and language"], ["Words", "Captions and headlines in one sheet"]]}><button className="primary" onClick={() => go("Video clips")}>Go to video clips</button><button className="ghost" onClick={() => go("Studio")}>Go to the image studio</button></Empty>;
  if (!list.length) return <div className="page wide-page"><h2>Download</h2><Kept project={project} update={update} /></div>;

  return (
    <div className="page">
      <h2>Download {list.length} approved image ad{list.length > 1 ? "s" : ""}</h2>
      <div className="shiplist">{list.map((c) => <figure key={c.id}><Preview c={c} brand={brand} size="square" /><figcaption>{c.title}, {c.lang}</figcaption></figure>)}</div>
      {error && <p className="error" role="alert">{error}</p>}
      {busy && <p className="busy" role="status">{busy}</p>}
      <section className="ship">
        <h3>Download everything</h3>
        <p>A ZIP with every ad in four sizes, the photo without text, captions, and sheets for Meta and Google Ads Editor.</p>
        <button className="primary" disabled={!!busy} onClick={() => run("Drawing every size…", async () => {
          const blob = await buildZip(brand, list, (n) => setBusy(`Drew ${n} of ${list.length} ads…`));
          const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${brand.name || "ads"}-ads.zip`; a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
        })}>Download ZIP</button>
      </section>
      <section className="ship">
        <h3>Send to Meta, switched off</h3>
        <p>Creates one campaign in your ad account with everything paused. Nothing spends until you turn it on in Ads Manager.</p>
        {done ? <p className="ok">{done.ads} ad{done.ads > 1 ? "s are" : " is"} waiting, paused. <a href={done.link} target="_blank" rel="noreferrer">Open Ads Manager</a></p>
        : !conn ? <form onSubmit={(e) => { e.preventDefault(); run("Connecting to Meta…", async () => {
            const c = await post<{ accounts: Named[]; pages: Named[] }>("/api/meta", { action: "connect", token });
            if (!c.accounts.length || !c.pages.length) throw new Error(`This token can’t see ${c.accounts.length ? "a Facebook Page" : "an ad account"}. Add it to the token and try again.`);
            setConn(c); setForm((f) => ({ ...f, account: c.accounts[0].id, page: c.pages[0].id }));
          }); }}>
            <label><b>Meta access token</b><input type="password" autoComplete="off" required minLength={20} value={token} onChange={(e) => setToken(e.target.value)} />
              <small>Needs ads_management, ads_read and pages_show_list. We use it for this visit only and don’t save it.</small></label>
            <button className="ghost" disabled={!!busy}>Connect</button></form>
        : <form className="fields" onSubmit={(e) => { e.preventDefault(); run("Sending pictures…", async () => {
            const ads = [];
            for (const [i, c] of list.entries()) {
              setBusy(`Sending picture ${i + 1} of ${list.length}…`);
              const image = await asData(await toJpeg({ size: "feed", layout: c.layout, image: c.image, copy: c.copy, lang: c.lang, brand }));
              const { hash } = await post<{ hash: string }>("/api/meta", { action: "upload", token, account: form.account, image });
              ads.push({ name: `${c.title} | ${c.lang}`, hash, text: c.copy.primaryText, headline: c.copy.metaHeadline, description: c.copy.metaDescription });
            }
            setBusy("Creating the paused campaign…");
            setDone(await post("/api/meta", { action: "create", token, account: form.account, page: form.page, pixel: form.pixel.trim(), url: brand.url, name: `${brand.name} | Fatafad | ${new Date().toISOString().slice(0, 10)}`, dailyBudget: Number(form.budget), ads }));
          }); }}>
            <label><b>Ad account</b><select value={form.account} onChange={(e) => setForm({ ...form, account: e.target.value })}>{conn.accounts.map((a) => <option key={a.id} value={a.id}>{a.name} ({a.currency})</option>)}</select></label>
            <label><b>Facebook Page</b><select value={form.page} onChange={(e) => setForm({ ...form, page: e.target.value })}>{conn.pages.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
            <label><b>Daily budget in ₹</b><input type="number" min={100} max={100000} required value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} /></label>
            <label><b>Pixel ID</b><input inputMode="numeric" pattern="\d*" value={form.pixel} onChange={(e) => setForm({ ...form, pixel: e.target.value })} /><small>Optional. With it we aim for purchases, without it for clicks.</small></label>
            {!/^https:\/\//.test(brand.url) && <p className="error">Add a landing page starting with https:// in Brand first.</p>}
            <button className="primary" disabled={!!busy || list.length > 20 || !/^https:\/\//.test(brand.url)}>Create paused campaign</button>
            {list.length > 20 && <p className="error">Send up to 20 ads at a time.</p>}</form>}
      </section>
      <Kept project={project} update={update} />
      <p className="muted">These pictures are AI-made. India’s IT Rules require platforms to label realistic AI images, so answer “yes” if Meta or Google asks.</p>
    </div>
  );
}
