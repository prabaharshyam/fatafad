import type { Clip, Template } from "./templates";

export const LANGS = ["English", "Hinglish", "Hindi", "Marathi", "Tamil", "Telugu", "Kannada", "Malayalam", "Bengali", "Gujarati"] as const;
export type Lang = (typeof LANGS)[number];

export type Brand = {
  name: string; product: string; audience: string; offer: string; proof: string;
  tone: string; url: string; panel: string; accent: string; photo?: string;
};

export const KINDS = ["offer", "product news", "lifestyle", "problem and solution", "proof", "other"] as const;
export const HOOKS = ["question", "price", "problem", "claim", "story", "comparison", "none"] as const;
/** What an ad is doing, read by AI. The two strengths are the model's opinion, 0-10, and not results. */
export type Xray = { kind: (typeof KINDS)[number]; hook: (typeof HOOKS)[number]; hookStrength: number; offer: string; offerStrength: number; cta: string; claimRisk: "low" | "medium" | "high"; note: string };

export type Ad = {
  id: string; advertiser: string; platform: "meta" | "google"; text: string; headline: string;
  format: "image" | "video" | "carousel" | "text"; language: string;
  firstSeen?: string; lastSeen?: string; daysShown?: number; active?: boolean; variants?: number;
  thumb?: string; link?: string; picked: boolean; xray?: Xray;
};

export type Concept = {
  id: string; title: string; angle: string; hook: string; audience: string;
  imageDirection: string; format?: string; basedOn: string[]; why: string;
};
export type Brief = {
  summary: string;
  patterns: { name: string; detail: string; evidence: string[] }[];
  gaps: string[]; concepts: Concept[];
};

export type Copy = {
  headline: string; subline: string; cta: string; tag: string;
  primaryText: string; metaHeadline: string; metaDescription: string;
  googleHeadlines: string[]; googleDescriptions: string[];
  english: string; claims: string[];
};
export type Layout = "panel" | "poster" | "card";
export type Creative = {
  id: string; conceptId: string; title: string; lang: Lang; copy: Copy;
  image: string; layout: Layout; approved: boolean;
};
export type Project = { brand: Brand; ads: Ad[]; brief?: Brief; creatives: Creative[]; sample?: boolean; clips?: Clip[]; learned?: Template[];
  /** Rivals to look at each week, with when each library was last checked. */
  rivals?: { name: string; meta?: string; google?: string }[];
  /** Templates the person forgot, or ads that couldn't be learned. Never learned again by itself. */
  passed?: string[]; autoLearn?: boolean };

export const EMPTY: Project = {
  brand: { name: "", product: "", audience: "", offer: "", proof: "", tone: "", url: "", panel: "#16181b", accent: "#ffffff" },
  ads: [], creatives: [],
};
