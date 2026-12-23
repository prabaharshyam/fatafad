import { due, mergeAds, refreshLearned, templateId, toLearn } from "./learn.ts";
import { EMPTY, type Ad } from "./types.ts";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { FORMATS } from "./formats.ts";
import { INDUSTRIES, POSTS } from "./pages.ts";
import { ERAS } from "./site.ts";
import { CAST, CLIP_KINDS, nextUp, PHOTOS, PLACES, rank, TEMPLATES, withArt, type Clip } from "./templates.ts";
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
test("festivals are in date order, and every picture and format named on the site exists", () => {
  assert.deepEqual(FESTIVALS.map((f) => f.date), FESTIVALS.map((f) => f.date).toSorted());
  for (const x of [...ERAS, ...POSTS]) assert.ok(existsSync(`public/${x.img[0] === "e" ? "scene" : "p"}/${x.img}.webp`), x.img);
  for (const x of INDUSTRIES) assert.ok(TEMPLATES.some((t) => t.id === x.img), x.img);
  const names = new Set(FORMATS.map((f) => f.name));
  assert.equal(names.size, FORMATS.length);
  for (const n of [...INDUSTRIES.flatMap((i) => i.ideas.map((x) => x[0]))]) assert.ok(names.has(n), n);
});

const seen = (id: string, state: Clip["state"]) => ({ template: TEMPLATES.find((t) => t.id === id)!, state });
test("every template has its pictures and the right number of lines", () => {
  assert.equal(new Set(TEMPLATES.map((t) => t.id)).size, TEMPLATES.length);
  for (const t of TEMPLATES) {
    assert.deepEqual(withArt(t), { ...t, cast: t.cast, place: t.place, photos: t.photos }, t.id);
    assert.equal(t.lines.length, CLIP_KINDS[t.kind].slots, t.id);
    for (const l of t.lines) assert.ok(l.length <= CLIP_KINDS[t.kind].max, `${t.id}: ${l}`);
  }
  for (const id of [...Object.keys(CAST).map((k) => (k[0] === "u" ? "u1" : k)), ...Object.keys(PHOTOS), ...Object.keys(PLACES).map((p) => p.slice(0, 2))]) for (const d of ["", "s/"]) assert.ok(existsSync(`public/clips/${d}${id}.webp`), d + id);
});
test("a learned template always gets art that fits its kind", () => {
  const green = withArt({ ...TEMPLATES[0], id: "x1", kind: "green", cast: "a1", place: undefined });
  assert.equal(green.cast![0], "c"); assert.ok(green.place);
  const slides = withArt({ ...TEMPLATES[0], id: "x2", kind: "slides" });
  assert.equal(slides.cast, undefined); assert.ok(slides.photos && slides.photos !== "p6");
});
test("keeping and skipping changes the order, and long-running ads come first", () => {
  const list = TEMPLATES.slice(0, 5), learned = { ...TEMPLATES[9], id: "L", learned: { from: "Rival", days: 120, note: "" } };
  assert.equal(rank([...list, learned], [])[0].id, "L");
  const after = rank(list, [seen(list[0].id, "skipped"), seen(list[0].id, "skipped")]);
  assert.equal(after.at(-1)!.id, list[0].id);
});
test("the next batch never repeats a kind three times running or a template twice", () => {
  const got = nextUp(TEMPLATES, [], 12);
  assert.equal(new Set(got.map((t) => t.id)).size, 12);
  for (let i = 2; i < got.length; i++) assert.ok(!(got[i].kind === got[i - 1].kind && got[i].kind === got[i - 2].kind));
});

const NOW = Date.parse("2026-12-23T00:00:00Z");
const rivalAd = (x: Partial<Ad>): Ad => ({ id: "a", advertiser: "Rival", platform: "meta", text: "Roasted snack box for the office", headline: "4 pm?", format: "image", language: "", picked: true, active: true, ...x });
test("only ads that lasted are learned, once, and never after being forgotten", () => {
  const ads = [rivalAd({ id: "old", firstSeen: "2026-09-01" }), rivalAd({ id: "new", firstSeen: "2026-12-10" }), rivalAd({ id: "undated" })];
  assert.deepEqual(toLearn({ ads }, NOW).map((a) => a.id), ["old"]);
  assert.equal(toLearn({ ads, passed: [templateId(ads[0])] }, NOW).length, 0);
  assert.equal(toLearn({ ads, learned: [{ ...TEMPLATES[0], id: templateId(ads[0]) }] }, NOW).length, 0);
});
test("seeing an ad again updates it and doesn't add a copy", () => {
  const r = mergeAds([rivalAd({ id: "1", variants: 2, firstSeen: "2026-10-01" })], [rivalAd({ id: "2", variants: 6, active: false, lastSeen: "2026-12-20" }), rivalAd({ id: "3", text: "Something else altogether" })]);
  assert.equal(r.added, 1); assert.equal(r.seen, 1); assert.equal(r.ads.length, 2);
  const kept = r.ads.find((a) => a.id === "1")!;
  assert.equal(kept.variants, 6); assert.equal(kept.active, false); assert.equal(kept.firstSeen, "2026-10-01");
});
test("a learned template ages with its ad and drops when the ad ends", () => {
  const ad = rivalAd({ id: "x", firstSeen: "2026-10-04" }), t = { ...TEMPLATES[0], id: templateId(ad), learned: { from: "Rival", days: 50, note: "" } };
  const p = refreshLearned({ ...EMPTY, ads: [ad], learned: [t] }, NOW);
  assert.equal(p.learned![0].learned!.days, 80);
  assert.equal(refreshLearned(p, NOW), p);
  const over = refreshLearned({ ...p, ads: [{ ...ad, active: false, lastSeen: "2026-12-23" }] }, NOW).learned![0];
  assert.equal(over.learned!.ended, true);
  assert.equal(rank([over, { ...p.learned![0], id: "y" }], [])[0].id, "y");
  assert.ok(due(undefined, NOW) && due("2026-12-15T00:00:00Z", NOW) && !due("2026-12-20T00:00:00Z", NOW));
});
