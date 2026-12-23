import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { FORMATS } from "./formats.ts";
import { INDUSTRIES, POSTS } from "./pages.ts";
import { ADS, PAIRS } from "./site.ts";
import { stayingPower } from "./score.ts";
import { deliveredRoas, fatigue, FESTIVALS, fitSpot } from "./tools.ts";

test("ROAS after returns matches the worked example on the site", () => {
  const base = { spend: 1000, orders: 10, margin: 50, returnCost: 0 };
  const a = deliveredRoas({ ...base, value: 320, rto: 38 }), b = deliveredRoas({ ...base, value: 260, rto: 12 });
  assert.equal(a.shown.toFixed(2), "3.20"); assert.equal(a.real.toFixed(2), "1.98"); assert.equal(b.real.toFixed(2), "2.29");
});
test("ROAS survives empty and extreme inputs", () => {
  const z = deliveredRoas({ spend: 0, orders: 0, value: 0, rto: 500, margin: 0, returnCost: 0 });
  assert.deepEqual([z.shown, z.real, z.costPerOrder], [0, 0, 0]);
  assert.equal(deliveredRoas({ spend: 100, orders: 10, value: 100, rto: 50, margin: 40, returnCost: 20 }).profit, 0);
});
test("fatigue needs more than one signal", () => {
  assert.equal(fatigue({ ctrThen: 2, ctrNow: 1.6, cpaThen: 200, cpaNow: 200, freq: 1.5 }).state, "Still fresh");
  assert.equal(fatigue({ ctrThen: 2, ctrNow: 1.6, cpaThen: 200, cpaNow: 250, freq: 1.5 }).state, "Getting tired");
  assert.equal(fatigue({ ctrThen: 2, ctrNow: 1, cpaThen: 200, cpaNow: 400, freq: 5 }).state, "Worn out");
});
test("pictures match the right placement", () => {
  assert.equal(fitSpot(1080, 1920).spot.id, "story"); assert.equal(fitSpot(1080, 1350).spot.id, "feed");
  assert.equal(fitSpot(1200, 628).spot.id, "wide"); assert.equal(fitSpot(500, 500).sharp, false); assert.equal(fitSpot(1080, 1500).shape, false);
});
test("example scores on the site come from the real scoring rule", () => {
  for (const p of PAIRS) assert.equal(p.power, stayingPower({ id: "", advertiser: "", platform: "meta", text: "", headline: "", format: "image", language: "", picked: true, daysShown: p.days, variants: p.copies, active: true }), p.rival.line);
});
test("festivals are in date order, and every picture and format named on the site exists", () => {
  assert.deepEqual(FESTIVALS.map((f) => f.date), FESTIVALS.map((f) => f.date).toSorted());
  for (const x of [...ADS, ...INDUSTRIES, ...POSTS]) assert.ok(existsSync(`public/p/${x.img}.webp`), x.img);
  const names = new Set(FORMATS.map((f) => f.name));
  assert.equal(names.size, FORMATS.length);
  for (const n of [...ADS.map((a) => a.format), ...INDUSTRIES.flatMap((i) => i.ideas.map((x) => x[0]))]) assert.ok(names.has(n), n);
});
