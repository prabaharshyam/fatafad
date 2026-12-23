"use client";
import { get, set } from "idb-keyval";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Ads } from "@/components/ads";
import { Logo } from "@/components/logo";
import { BrandForm } from "@/components/brand";
import { BriefView } from "@/components/brief";
import { Ship } from "@/components/ship";
import { Studio } from "@/components/studio";
import { sample } from "@/lib/sample";
import { EMPTY, type Project } from "@/lib/types";

const STEPS = ["Brand", "Rival ads", "Brief", "Studio", "Ship"] as const;
export type Step = (typeof STEPS)[number];
export type Update = (fn: (p: Project) => Project) => void;

export function Workspace() {
  const [project, setProject] = useState<Project | null>(null);
  const [step, setStep] = useState<Step>("Brand");
  const [unsaved, setUnsaved] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    get<Project>("project").then((p) => setProject(p ?? EMPTY), () => { setProject(EMPTY); setUnsaved(true); }).finally(() => { loaded.current = true; });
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
  const count: Record<Step, string> = {
    Brand: brand.name, "Rival ads": ads.length ? `${ads.length}` : "", Brief: brief ? `${brief.concepts.length} ideas` : "",
    Studio: creatives.length ? `${creatives.length}` : "", Ship: creatives.some((c) => c.approved) ? `${creatives.filter((c) => c.approved).length} approved` : "",
  };
  const blank = !brand.name && !ads.length;

  return (
    <div className="shell">
      <header className="rail">
        <Link href="/" prefetch={false} aria-label="Fatafad website"><Logo /></Link>
        <nav aria-label="Steps">
          {STEPS.map((s) => (
            <button key={s} onClick={() => go(s)} aria-current={s === step ? "step" : undefined}><span>{s}</span><small>{count[s]}</small></button>
          ))}
        </nav>
        <div className="rail-foot">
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
            <h1>See which rival ads keep running. Make yours in your customer’s language.</h1>
            <p>Add your brand, collect rival ads, and get finished ads in ten Indian languages and four sizes.</p>
            <button className="ghost" onClick={() => { setProject(sample()); go("Rival ads"); }}>Try it with a sample brand</button>
          </section>}
          <BrandForm project={project} update={update} next={() => go("Rival ads")} />
        </>}
        {step === "Rival ads" && <Ads project={project} update={update} go={go} />}
        {step === "Brief" && <BriefView project={project} update={update} go={go} />}
        {step === "Studio" && <Studio project={project} update={update} go={go} />}
        {step === "Ship" && <Ship project={project} go={go} />}
      </main>
    </div>
  );
}
