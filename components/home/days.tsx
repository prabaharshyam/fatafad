import { ADS } from "@/lib/ads";

const BEST = ["dog", "uncle", "kaapi", "saree"], N = 60, KEEP = [15, 32, 37, 42];
/** Day each example ad stops: many early, fewer later. Survivors have none. */
const ends = Array.from({ length: N }, (_, i) => (KEEP.includes(i) ? 2 : 0.05 + 0.86 * Math.pow(((i * 37) % 61) / 61, 1.7)));

/** Scroll through 118 days. Ads that stop running drop out; four are left. */
export function Days() {
  return (
    <section className="days" id="days" suppressHydrationWarning data-scene><div className="stick">
      <div className="days-top"><p className="count" role="img" aria-label="Day 1 to day 118"><span>Day</span><b /></p>
        <div className="swap"><p className="w0">Your rivals launch sixty ads. On day one, they all look like good ideas.</p><p className="w1">Brands stop paying for ads that lose money. So wait, and watch what drops out.</p><p className="w2">Four are still running. Those are the ones worth learning from, and Fatafad finds them for you.</p></div></div>
      <div className="field" aria-hidden>{ends.map((d, i) => <i key={i} className={d > 1 ? "stays" : ""} style={{ "--d": d.toFixed(3), "--r": `${((i * 53) % 17) - 8}deg` } as React.CSSProperties}><img src={`/ads/s/${d > 1 ? BEST[KEEP.indexOf(i)] : ADS[(i * 7 + Math.floor(i / 12)) % ADS.length][0]}.webp`} alt="" width={320} height={400} loading="lazy" />{d > 1 && <em>118 days</em>}</i>)}</div>
      <p className="fine">An example, not real data. Every brand here is made up.</p>
    </div></section>);
}
