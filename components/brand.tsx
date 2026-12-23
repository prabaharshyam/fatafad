"use client";
import { useState } from "react";
import type { Update } from "./workspace";
import type { Brand, Project } from "@/lib/types";
import { message, readImage } from "./util";

const FIELDS: { key: keyof Brand; label: string; hint: string; max: number; long?: boolean; required?: boolean }[] = [
  { key: "name", label: "Brand name", hint: "", max: 80, required: true },
  { key: "product", label: "What you sell", hint: "Product, sizes and price in ₹", max: 1500, long: true, required: true },
  { key: "audience", label: "Who buys it", hint: "And when they feel the need for it", max: 600, long: true },
  { key: "offer", label: "Offer", hint: "Leave empty if there isn’t one. We never make one up.", max: 400 },
  { key: "proof", label: "Facts you can prove", hint: "Ingredients, test results, ratings. Ads will only use what you write here.", max: 1000, long: true },
  { key: "tone", label: "How you talk", hint: "For example: warm, a little cheeky", max: 300 },
  { key: "url", label: "Landing page", hint: "Starts with https://", max: 500 },
];

export function BrandForm({ project, update, next }: { project: Project; update: Update; next: () => void }) {
  const { brand } = project;
  const [error, setError] = useState("");
  const put = (patch: Partial<Brand>) => update((p) => ({ ...p, brand: { ...p.brand, ...patch } }));
  return (
    <form className="page" onSubmit={(e) => { e.preventDefault(); next(); }}>
      <h2>Your brand</h2>
      <div className="fields">
        {FIELDS.map((f) => (
          <label key={f.key} className={f.long ? "wide" : ""}>
            <b>{f.label}</b>
            {f.long ? <textarea rows={3} maxLength={f.max} required={f.required} value={brand[f.key] ?? ""} onChange={(e) => put({ [f.key]: e.target.value })} />
              : <input maxLength={f.max} type={f.key === "url" ? "url" : "text"} pattern={f.key === "url" ? "https://.*" : undefined} required={f.required} value={brand[f.key] ?? ""} onChange={(e) => put({ [f.key]: e.target.value })} />}
            {f.hint && <small>{f.hint}</small>}
          </label>
        ))}
        <fieldset>
          <legend>Brand colours</legend>
          <label className="swatch"><input type="color" value={brand.panel} onChange={(e) => put({ panel: e.target.value })} />Background</label>
          <label className="swatch"><input type="color" value={brand.accent} onChange={(e) => put({ accent: e.target.value })} />Button</label>
        </fieldset>
        <div className="photo">
          <b>Product photo</b>
          <small>Optional. With one, pictures show your real pack. Without one, the pack is plain.</small>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {brand.photo && <img src={brand.photo} alt="Your product" />}
            <label className="ghost file">{brand.photo ? "Change photo" : "Choose photo"}
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={async (e) => {
                const f = e.target.files?.[0]; e.target.value = "";
                if (!f) return;
                try { put({ photo: await readImage(f, 1400) }); setError(""); } catch (x) { setError(message(x)); }
              }} />
            </label>
            {brand.photo && <button type="button" className="link" onClick={() => put({ photo: undefined })}>Remove</button>}
          </div>
          {error && <p className="error" role="alert">{error}</p>}
        </div>
      </div>
      <button className="primary">Next: rival ads</button>
    </form>
  );
}
