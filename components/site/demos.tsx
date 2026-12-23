"use client";
import { useState } from "react";
import { ClipView } from "@/components/clip";
import { byId, CLIP_KINDS, TEMPLATES, type ClipKind, type Template } from "@/lib/templates";
import { deliveredRoas } from "@/lib/tools";

const vars = (o: Record<string, string | number>) => o as React.CSSProperties;

const DECK = ["chai-laugh", "uncle-discipline", "nani-knows", "aunty-approves", "eleven-pm", "mummy-order"].map(byId);

/** The eight kinds of clip. Choosing a name plays two examples of it. */
export function ClipKinds() {
  const all = Object.keys(CLIP_KINDS) as ClipKind[], [kind, setKind] = useState<ClipKind>("line");
  const pair = TEMPLATES.filter((t) => t.kind === kind).slice(0, 2);
  return <div className="kinds"><ul>{all.map((k) => <li key={k}><button aria-pressed={k === kind} onClick={() => setKind(k)}>{CLIP_KINDS[k].name}</button>{k === kind && <p>{CLIP_KINDS[k].idea}</p>}</li>)}</ul>
    <div className="pair">{pair.map((t, i) => <div key={t.id} className="phone"><ClipView d={t} offset={i} label={`Example clip: ${t.lines.join(" ")}`} /></div>)}</div></div>;
}

/** Another template of the same kind, to show the structure without the brand. */
const twin = (t: Template) => TEMPLATES.find((x) => x.kind === t.kind && x.id !== t.id && !DECK.includes(x)) ?? t;

/** The app's swipe deck, with the built-in examples. */
export function KeepOrSkip() {
  const [n, setN] = useState(0), [kept, setKept] = useState<string[]>([]), [out, setOut] = useState<"" | "kept" | "skipped">("");
  const t = DECK[n % DECK.length], done = n >= DECK.length;
  const go = (keep: boolean) => {
    if (out) return;
    setOut(keep ? "kept" : "skipped");
    setTimeout(() => { if (keep) setKept((l) => [...l, t.id]); setN((x) => x + 1); setOut(""); }, document.documentElement.classList.contains("motion") ? 280 : 0);
  };
  return (
    <div className="pick">
      <div className="pick-from"><small>Same structure, another brand</small><div className="phone"><ClipView d={twin(t)} small still label="Another clip with the same structure" /></div><small>{CLIP_KINDS[t.kind].name}</small></div>
      <div><div className="pick-stack"><i /><i /><div key={n} className={`phone ${out}`}><ClipView d={t} label={`Example clip: ${t.lines.join(" ")}`} /></div></div>
        <div className="verbs"><button className="round" aria-label="Skip" disabled={done} onClick={() => go(false)}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
          <button className="round yes" aria-label="Keep" disabled={done} onClick={() => go(true)}><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></button></div></div>
      <div className="pick-why" aria-live="polite">{done ? <><h3>{kept.length ? `You kept ${kept.length} of ${DECK.length}.` : "You kept none of them."}</h3><p>In the app, that choice decides which templates come up next.</p><button className="btn small" onClick={() => { setN(0); setKept([]); }}>Start again</button></>
        : <><small>Why this clip?</small><h3>{t.name}</h3><p>{t.why}</p></>}
        <div className="tray" aria-label={`${kept.length} kept`}>{kept.map((k) => <div key={k} className="phone"><ClipView d={byId(k)} small still label={byId(k).name} /></div>)}</div></div>
    </div>
  );
}

export function Parcels() {
  const [a, setA] = useState(40), [b, setB] = useState(10);
  const one = (name: string, line: string, shown: number, rto: number, set: (n: number) => void) => {
    const r = deliveredRoas({ spend: 100, orders: 100, value: shown, rto, margin: 0, returnCost: 0 });
    return { name, line, shown, rto, set, real: r.real };
  };
  const list = [one("Ad A", "Flat 60% off, today only", 3.2, a, setA), one("Ad B", "₹799. Real photo, real size.", 2.6, b, setB)];
  const win = Math.abs(list[0].real - list[1].real) < 0.005 ? -1 : list[0].real > list[1].real ? 0 : 1;
  return (
    <div className="parcels">{list.map((x, n) => (
      <div key={x.name} className={win === n ? "lot win" : "lot"}>
        <h3>{x.name}: “{x.line}”</h3>
        <div className="stack" aria-hidden>{Array.from({ length: 10 }, (_, i) => <div key={i} className={i >= 10 - Math.round(x.rto / 10) ? "box back" : "box"} style={vars({ "--c": i % 5, "--r": Math.floor(i / 5) })}><i /><i /><i /></div>)}</div>
        <label htmlFor={`rto-${n}`}>{x.rto} of 100 orders come back</label>
        <input id={`rto-${n}`} type="range" min={0} max={70} step={5} value={x.rto} onChange={(e) => x.set(Number(e.target.value))} />
        <div className="nums"><p><span>Ads Manager says</span><b>{x.shown.toFixed(1)}</b></p><p><span>After returns</span><b className="real">{x.real.toFixed(2)}</b></p></div>
      </div>))}
      <p className="verdict" role="status">{win < 0 ? "It’s a tie. Test them longer." : <>Keep <b>{list[win].name}</b>.{win === 1 && " Ads Manager would have told you to keep the other one."}</>}</p>
    </div>
  );
}
