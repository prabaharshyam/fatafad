"use client";
import { useEffect, useRef, useState } from "react";
import type { Update } from "./workspace";
import { sharedRun } from "@/lib/checks";
import { due, mergeAds, refreshLearned, templateId, toLearn } from "@/lib/learn";
import { daysRun } from "@/lib/score";
import { castFor, withArt, type CastId, type Template } from "@/lib/templates";
import type { Ad, Project } from "@/lib/types";
import { message, post } from "./util";

type Learnt = Omit<Template, "id" | "learned"> & { note: string };
export type Source = { text: string; image?: string; days: number | null };

/** Turns one ad into a template and saves it. */
export async function learn(update: Update, id: string, from: string, body: Source) {
  const { note, ...x } = await post<Learnt>("/api/learn", body);
  if (sharedRun([...x.lines, x.name].join(" \n "), body.text).length >= 5) throw new Error("One came back too close to the original, so we threw it away. Try it again.");
  update((p) => {
    const rest = (p.learned ?? []).filter((y) => y.id !== id);
    const t = withArt({ ...x, name: x.name[0].toUpperCase() + x.name.slice(1), id, learned: { from, days: body.days ?? undefined, note } });
    // Several ads can be learned at once, so give each one a different face.
    const used = (c: CastId) => rest.filter((y) => y.cast === c).length;
    if (t.cast && used(t.cast)) t.cast = castFor(t.kind).reduce((a, b) => (used(b) < used(a) ? b : a));
    return { ...p, learned: [t, ...rest], passed: p.passed?.filter((y) => y !== id) };
  });
}

/** Google ads arrive as pictures, so read the words first. */
async function learnAd(update: Update, a: Ad) {
  let { headline, text } = a;
  if (!headline && !text && a.thumb) {
    const [x] = (await post<{ ads: { headline: string; text: string; language: string }[] }>("/api/read-ad", { image: a.thumb })).ads;
    if (!x || !(x.headline || x.text)) throw new Error("One ad had no words to learn from.");
    ({ headline, text } = x);
    update((p) => ({ ...p, ads: p.ads.map((b) => (b.id === a.id ? { ...b, headline: x.headline, text: x.text, language: x.language } : b)) }));
  }
  await learn(update, templateId(a), a.advertiser, { text: `${headline}\n${text}`.slice(0, 5000), days: daysRun(a) ?? null });
}
export const learnAds = async (update: Update, list: Ad[]) => {
  const done = await Promise.allSettled(list.map((a) => learnAd(update, a)));
  // Don't keep paying to retry an ad that can't be learned. The button on the Templates page still works for it.
  const failed = list.filter((_, i) => done[i].status === "rejected").map(templateId);
  if (failed.length) update((p) => ({ ...p, passed: [...new Set([...(p.passed ?? []), ...failed])] }));
  const bad = done.find((r) => r.status === "rejected");
  return { ok: list.length - failed.length, failed: failed.length, why: bad ? message(bad.reason) : "" };
};

const AT_ONCE = 4, PER_VISIT = 12;
/** Works in the background while the app is open: once a week it looks up each rival's Google ads, then learns from any ad that has lasted. It stops after a dozen each visit, because each one costs an AI call. */
export function Learner({ project, update }: { project: Project; update: Update }) {
  const [say, setSay] = useState(""), busy = useRef(false), used = useRef(0), google = useRef<boolean | null>(null), [round, setRound] = useState(0);
  const on = !project.sample && project.autoLearn !== false;
  useEffect(() => { update((p) => refreshLearned(p, Date.now())); }, [project.ads, update]);
  useEffect(() => {
    if (!on || busy.current) return;
    const now = Date.now(), next = toLearn(project, now).slice(0, Math.min(AT_ONCE, PER_VISIT - used.current)), rival = google.current === false ? undefined : (project.rivals ?? []).find((r) => due(r.google, now));
    if (!next.length && !rival) return;
    const t = setTimeout(async () => {
      busy.current = true;
      try {
        if (rival) {
          google.current ??= await fetch("/api/google-ads").then((r) => r.json()).then((d) => !!d.ready, () => false);
          if (google.current) {
            setSay(`Checking ${rival.name} on Google`);
            const found = await post<{ ads: Ad[] }>("/api/google-ads", { query: rival.name }).then((d) => d.ads, () => null);
            const at = new Date().toISOString();
            update((p) => ({ ...p, ads: found ? mergeAds(p.ads, found).ads : p.ads, rivals: p.rivals?.map((r) => (r.name === rival.name ? { ...r, google: at } : r)) }));
            return;
          }
        }
        if (next.length) {
          used.current += next.length;
          setSay(`Learning from ${next.length} ad${next.length > 1 ? "s" : ""}`);
          const { ok } = await learnAds(update, next);
          setSay(ok ? `Learned ${ok} new template${ok > 1 ? "s" : ""}` : "");
        }
      } finally { busy.current = false; setRound((n) => n + 1); }
    }, 1200);
    return () => clearTimeout(t);
  }, [on, project, update, round]);
  return on && say ? <p className="learning" role="status">{say}</p> : null;
}
