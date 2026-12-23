"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { FORMATS } from "@/lib/formats";
import { ADS, PAIRS, type Demo } from "@/lib/site";
import { deliveredRoas } from "@/lib/tools";

const vars = (o: Record<string, string | number>) => o as React.CSSProperties;

/** Rival ad in, scorecard, better version out. Approving fills the pack. */
export function Better() {
  const [n, setN] = useState(0), [turned, setTurned] = useState(false), [pack, setPack] = useState<number[]>([]);
  const p = PAIRS[n], done = pack.length === PAIRS.length;
  const next = () => { setTurned(false); setN((n + 1) % PAIRS.length); };
  const rows: [string, string, number?][] = [["Type", p.kind], ["Hook", p.hook, p.hookMark], ["Offer", p.offer, p.offerMark], ["Asks people to", p.cta], ["Claim risk", p.risk]];
  return (
    <div className="better">
      <div className="picks" role="group" aria-label="Choose a rival ad">{PAIRS.map((x, i) => (
        <button key={x.rival.line} aria-pressed={i === n} onClick={() => { setN(i); setTurned(false); }}><b>{x.rival.brand}</b><span>{x.days} days, {x.copies} copies</span></button>))}
        <div className="pack"><b>{done ? "Pack ready" : "Your pack"}</b><div>{PAIRS.map((x, i) => <i key={x.ours} className={pack.includes(i) ? "on" : ""}>{pack.includes(i) && <Image src={x.ours} alt="" width={64} height={80} />}</i>)}</div>
          <small>{done ? "In the app, you’d download every size and caption now." : `${pack.length} of ${PAIRS.length} approved`}</small></div>
      </div>
      <div className="flip" data-tilt><div className={turned ? "flip-in turned" : "flip-in"}>
        <div className="face rival" aria-hidden={turned} style={vars({ background: p.rival.bg, color: p.rival.fg })}><small>Rival ad</small><b>{p.rival.brand}</b><p>{p.rival.line}</p><span>{p.rival.cta}</span></div>
        <div className="face ours" aria-hidden={!turned}><Image src={p.ours} alt={p.alt} fill sizes="400px" /></div>
      </div></div>
      <div className="card-side" aria-live="polite">
        {!turned ? <>
          <h3>Why it lasted</h3>
          <dl>{rows.map(([k, v, m]) => <div key={k}><dt>{k}</dt><dd>{v}{m != null && <i className="mark" style={vars({ "--m": m })}><u /><em>{m}/10</em></i>}</dd></div>)}
            <div><dt>Staying power</dt><dd className="big">{p.power}</dd></div></dl>
          <button className="btn" onClick={() => setTurned(true)}>Make a better one</button>
        </> : <>
          <h3>What we did with it</h3>
          <dl><div><dt>Kept</dt><dd>{p.keep}</dd></div><div><dt>Changed</dt><dd>{p.change}</dd></div><div><dt>Checked</dt><dd>No shared wording. No rival name. Claims listed for you to prove.</dd></div></dl>
          <div className="row"><button className="btn" onClick={() => { setPack((l) => (l.includes(n) ? l : [...l, n])); next(); }}>Approve</button><button className="btn line" onClick={next}>Not this one</button></div>
        </>}
      </div>
    </div>
  );
}

export function Wheel() {
  const [at, setAt] = useState(3);
  const from = useRef<{ x: number; at: number } | null>(null);
  const go = (n: number) => setAt(Math.max(0, Math.min(ADS.length - 1, n)));
  const ad: Demo = ADS[at], f = FORMATS.find((x) => x.name === ad.format)!;
  return (
    <div className="wheel">
      <div className="wheel-stage" role="group" aria-roledescription="carousel" aria-label="Ad formats" tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(at + 1); if (e.key === "ArrowLeft") go(at - 1); }}
        onPointerDown={(e) => { from.current = { x: e.clientX, at }; }} onPointerMove={(e) => { if (from.current && e.buttons) go(from.current.at - Math.round((e.clientX - from.current.x) / 110)); }}
        onPointerUp={() => { from.current = null; }} onPointerCancel={() => { from.current = null; }}>
        {ADS.map((a, i) => { const d = i - at, s = Math.sign(d); return (
          <button key={a.brand} tabIndex={-1} aria-hidden={d !== 0} className="slide" onClick={(e) => { if (e.detail === 0 || !from.current) go(i); }}
            style={vars({ transform: `translate(-50%, 0) translateX(calc(${s} * var(--gap) + ${d} * var(--step))) translateZ(${d ? -180 - Math.abs(d) * 50 : 0}px) rotateY(${-s * 58}deg)`, zIndex: 50 - Math.abs(d), background: a.bg, color: a.fg })}>
            <Image src={`/p/${a.img}.webp`} alt="" fill sizes="320px" draggable={false} /><span className="cap"><b>{a.brand}</b><strong lang={a.code}>{a.line}</strong><em>{a.cta}</em></span></button>); })}
      </div>
      <div className="wheel-info"><button className="arrow" aria-label="Previous format" disabled={!at} onClick={() => go(at - 1)}>←</button>
        <div aria-live="polite"><h3>{f.name}</h3><p>{f.idea}</p><small>{ad.what}, in {ad.lang}{ad.en && `: “${ad.en}”`}</small></div>
        <button className="arrow" aria-label="Next format" disabled={at === ADS.length - 1} onClick={() => go(at + 1)}>→</button></div>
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
