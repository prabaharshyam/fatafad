"use client";
import { get, set } from "idb-keyval";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Ads } from "@/components/ads";
import { Logo } from "@/components/logo";
import { BrandForm } from "@/components/brand";
import { BriefView } from "@/components/brief";
import { Clips } from "@/components/clips";
import { Learner } from "@/components/learner";
import { Ship } from "@/components/ship";
import { Studio } from "@/components/studio";
import { Templates } from "@/components/templates";
import { due } from "@/lib/learn";
import { sample } from "@/lib/sample";
import type { Template } from "@/lib/templates";
import { EMPTY, type Project } from "@/lib/types";

export type Step = "Brand" | "Rival ads" | "Templates" | "Video clips" | "Brief" | "Studio" | "Ship";
const GROUPS: [string, Step[]][] = [["Learn", ["Rival ads", "Templates"]], ["Make", ["Video clips", "Brief", "Studio"]], ["Deliver", ["Ship"]]];
const ICON: Record<Step, string> = {
  Brand: "M4 20V9l8-5 8 5v11M9 20v-6h6v6", "Rival ads": "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L20 20", Templates: "M4 5h7v14H4zM14 5h6v6h-6zM14 14h6v5h-6z", "Video clips": "M7 3h10v18H7zM11 9.5v5l3.5-2.5z",
  Brief: "M6 3h12v18H6zM9 8h6M9 12h6M9 16h3", Studio: "M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17", Ship: "M12 4v11M7.5 11L12 15.5 16.5 11M5 20h14",
};
const LABEL: Partial<Record<Step, string>> = { Brief: "Image brief", Studio: "Image studio", Ship: "Download" };
export type Update = (fn: (p: Project) => Project) => void;

export function Workspace() {
  const [project, setProject] = useState<Project | null>(null);
  const [step, setStep] = useState<Step>("Brand");
  const [wanted, setWanted] = useState<Template | null>(null);
  const [now, setNow] = useState(0);
  const [unsaved, setUnsaved] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    get<Project>("project").then((p) => setProject(p ?? EMPTY), () => { setProject(EMPTY); setUnsaved(true); }).finally(() => { loaded.current = true; setNow(Date.now()); });
  }, []);
  useEffect(() => {
    if (!project || !loaded.current) return;
    const t = setTimeout(() => set("project", project).then(() => setUnsaved(false), () => setUnsaved(true)), 300);
    return () => clearTimeout(t);
  }, [project]);
  const update: Update = useCallback((fn) => setProject((p) => (p ? fn(p) : p)), []);
  const go = (s: Step) => { setStep(s); window.scrollTo(0, 0); };

  if (!project) return <p className="loading">Opening your project…</p>;
  const { brand, ads, brief, creatives } = project;
  const kept = (project.clips ?? []).filter((c) => c.state === "kept").length, waiting = (project.clips ?? []).filter((c) => c.state === "new").length;
  const late = (project.rivals ?? []).filter((r) => due(r.meta, now)).length;
  const count: Record<Step, string> = {
    Templates: project.learned?.length ? `${project.learned.length} learned` : "", "Video clips": waiting ? `${waiting}` : kept ? `${kept} kept` : "",
    Brand: brand.name, "Rival ads": late ? `${late} to check` : ads.length ? `${ads.length}` : "", Brief: brief ? `${brief.concepts.length}` : "",
    Studio: creatives.length ? `${creatives.length}` : "", Ship: creatives.some((c) => c.approved) ? `${creatives.filter((c) => c.approved).length} approved` : "",
  };
  const blank = !brand.name && !ads.length;

  const item = (s: Step) => <button key={s} onClick={() => go(s)} aria-current={s === step ? "step" : undefined}><svg viewBox="0 0 24 24" aria-hidden><path d={ICON[s]} /></svg><span>{LABEL[s] ?? s}</span><small>{count[s]}</small></button>;

  return (
    <div className="shell">
      <header className="rail">
        <Link href="/" prefetch={false} aria-label="Fatafad website"><Logo /></Link>
        <nav aria-label="Steps">
          {GROUPS.map(([g, list]) => <div key={g}><b>{g}</b>{list.map((s) => item(s))}</div>)}
        </nav>
        <div className="rail-foot">
          <nav aria-label="Brand">{item("Brand")}</nav>
          <Learner project={project} update={update} />
          {unsaved && <p role="alert">This browser is not letting us save. Download your work before you close the tab.</p>}
          <button onClick={() => {
            if (blank || confirm("Start over? This removes the brand, ads and pictures saved in this browser.")) { setProject(EMPTY); go("Brand"); }
          }}>Start over</button>
        </div>
      </header>
      <main>
        {project.sample && <p className="sample">Sample project. These brands and ads are made up.</p>}
        {step === "Brand" && <>
          {blank && <section className="intro">
            <h1>Learn from the ads that last. Make your own.</h1>
            <p>Add your brand and a few rival ads. Get short videos, slideshows and image ads in ten Indian languages.</p>
            <button className="ghost" onClick={() => { setProject(sample()); go("Rival ads"); }}>Try it with a sample brand</button>
          </section>}
          <BrandForm project={project} update={update} next={() => go("Rival ads")} />
        </>}
        {step === "Rival ads" && <Ads project={project} update={update} go={go} />}
        {step === "Templates" && <Templates project={project} update={update} go={go} make={(t) => { setWanted(t); go("Video clips"); }} />}
        {step === "Video clips" && <Clips project={project} update={update} go={go} wanted={wanted} clearWanted={() => setWanted(null)} />}
        {step === "Brief" && <BriefView project={project} update={update} go={go} />}
        {step === "Studio" && <Studio project={project} update={update} go={go} />}
        {step === "Ship" && <Ship project={project} update={update} go={go} />}
      </main>
    </div>
  );
}
