import assert from "node:assert/strict";
import { test } from "node:test";
import { checkCopy, sharedRun } from "./checks.ts";
import { daysRun, stayingPower, verdict } from "./score.ts";
import type { Ad, Copy } from "./types.ts";

const now = Date.parse("2026-12-23T00:00:00Z");
const ad = (x: Partial<Ad>): Ad => ({ id: "1", advertiser: "Rival Snacks", platform: "meta", text: "", headline: "", format: "image", language: "", picked: true, ...x });
const copy = (x: Partial<Copy>): Copy => ({ headline: "", subline: "", cta: "", tag: "", primaryText: "", metaHeadline: "", metaDescription: "", googleHeadlines: [], googleDescriptions: [], english: "", claims: [], ...x });

test("counts days from the start date, or trusts the library's own count", () => {
  assert.equal(daysRun(ad({ firstSeen: "2026-12-13" }), now), 10);
  assert.equal(daysRun(ad({ daysShown: 42, firstSeen: "2026-12-13" }), now), 42);
});
test("missing dates give no score instead of a guess", () => {
  assert.equal(stayingPower(ad({}), now), undefined);
  assert.equal(stayingPower(ad({ firstSeen: "2026-01-01", active: false }), now), undefined);
  assert.equal(verdict(ad({}), now), "No dates");
});
test("an ended ad stops counting on its last day", () => {
  const a = ad({ firstSeen: "2026-10-01", lastSeen: "2026-10-06", active: false });
  assert.equal(daysRun(a, now), 5); assert.equal(verdict(a, now), "Cut early");
});
test("score tops out at 100 and rises with days and copies", () => {
  const s = (d: number, v: number) => stayingPower(ad({ daysShown: d, variants: v, active: true }), now)!;
  assert.equal(s(400, 50), 100); assert.ok(s(60, 1) > s(10, 1)); assert.ok(s(60, 5) > s(60, 1));
});
test("finds wording lifted from a rival, in any script", () => {
  assert.equal(sharedRun("so chips khaya phir guilt again", "Chips khaya, phir guilt?").length, 4);
  const f = checkCopy(copy({ primaryText: "यह चार बजे की भूख का इलाज नहीं" }), [ad({ text: "चार बजे की भूख का साथी" })]);
  assert.ok(f.some((x) => x.level === "stop"));
});
test("blocks a rival's name but not one that only contains it", () => {
  assert.ok(checkCopy(copy({ headline: "Better than Rival Snacks" }), [ad({})]).some((x) => x.level === "stop"));
  assert.ok(!checkCopy(copy({ headline: "A bowl of oats" }), [ad({ advertiser: "Oat" })]).some((x) => x.level === "stop"));
});
test("flags risky claims and over-long Google lines", () => {
  const t = checkCopy(copy({ headline: "India's best, 100% guaranteed", googleHeadlines: ["x".repeat(31), "ok"] }), []).map((f) => f.text).join();
  assert.match(t, /Superlative/); assert.match(t, /Absolute/); assert.match(t, /1 Google headline is over/);
});
