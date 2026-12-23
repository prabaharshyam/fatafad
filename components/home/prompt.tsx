"use client";
import { useEffect, useRef, useState } from "react";

const ASK = "Make a new ad for each of my six clients.";
const OUT = ["dog", "kaapi", "soap", "tamil", "sleep", "rider"];
/** The request is typed at headline size, then the six ads are dealt underneath. */
export function Prompt() {
  const box = useRef<HTMLDivElement>(null), [on, setOn] = useState(false), [n, setN] = useState(0), [made, setMade] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(box.current!); return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!on || made) return;
    const still = !document.documentElement.classList.contains("motion");
    const t = setTimeout(() => { if (still) { setN(ASK.length); setMade(true); } else if (n < ASK.length) setN(n + 1); else setMade(true); }, still ? 0 : n < ASK.length ? 42 : 900);
    return () => clearTimeout(t);
  }, [on, n, made]);
  return (
    <section className={made ? "prompt made" : "prompt"}><div ref={box}>
      <p className="ask"><span className="sr">Example request: {ASK}</span><span aria-hidden>{ASK.slice(0, n)}<i /><s>{ASK.slice(n)}</s></span></p>
      <div className="deal">{OUT.map((f, i) => <img key={f} style={{ "--i": i } as React.CSSProperties} src={`/ads/${f}.webp`} alt="" width={480} height={600} loading="lazy" />)}</div>
      <div className="after-deal"><p>Six brands, six ads. You approve each one before it’s finished.</p><button onClick={() => { setN(0); setMade(false); }}>Play again</button></div>
    </div></section>);
}
