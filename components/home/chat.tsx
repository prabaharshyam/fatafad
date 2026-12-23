"use client";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "./ui";

const ASK = "Make one new ad for each of my six clients.";
const MADE = ["chips", "tamil", "missing", "kaapi", "jhumka", "chat"];
/** Types a request, waits for a click, then shows the ads arriving. */
export function Chat() {
  const box = useRef<HTMLDivElement>(null), [go, setGo] = useState(false), [n, setN] = useState(0), [stage, setStage] = useState(0);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.45 });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!go || stage) return;
    if (!document.documentElement.classList.contains("motion")) { const t = setTimeout(() => { setN(ASK.length); setStage(3); }); return () => clearTimeout(t); }
    const t = setTimeout(() => (n < ASK.length ? setN(n + 1) : setStage(1)), n < ASK.length ? 48 : 3200);
    return () => clearTimeout(t);
  }, [go, n, stage]);
  useEffect(() => { if (stage !== 1) return; const t = setTimeout(() => setStage(2), 1900); return () => clearTimeout(t); }, [stage]);
  return (
    <div className="chat-bg"><div className="chatwin" ref={box} data-stage={stage}>
      <div className="macbar"><i /><i /><i /><span><u />Fatafad <small>Example agency</small></span>{stage > 1 && <button onClick={() => { setN(0); setStage(0); }}>Replay</button>}</div>
      <div className="chatbody">
        {stage === 0 && <div className="ask"><p>{ASK.slice(0, n)}<i className="caret" /></p><button aria-label="Send the example request" disabled={n < ASK.length} onClick={() => setStage(1)}><svg viewBox="0 0 20 20" aria-hidden><path d="M17 3 3 8.5l5.5 2.5L11 17z" /></svg>{n === ASK.length && <em aria-hidden>Click me</em>}</button></div>}
        {stage === 1 && <div className="think"><i /><p>Reading 17 rival ads</p></div>}
        {stage > 1 && <div className="reply"><p className="me">{ASK}</p><p>Most of their rivals lead with a discount, and most of those ads stop within 21 days. I kept the prices small and led with one clear idea each. Six ads are ready, and the murukku one is in Tamil.</p>
          <ul>{MADE.map((f, i) => <li key={f} style={{ animationDelay: `${i * 0.12}s` }}><img src={`/ads/${f}.webp`} alt="" width={480} height={600} /></li>)}</ul>
          <div className="replybar"><span>Nothing is finished until you approve it.</span><a className="pink" href="/contact">Get ads like these<i><Arrow /></i></a></div></div>}
      </div></div></div>);
}
