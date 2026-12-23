import type { MetadataRoute } from "next";
import { COMPARES, INDUSTRIES, POSTS } from "@/lib/pages";
import { SITE } from "@/lib/site";
import { TOOLS } from "@/lib/tools";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/how-it-works", "/templates", "/formats", "/pricing", "/agencies", "/about", "/contact", "/tools", "/guides", "/privacy", "/terms",
    ...TOOLS.map((t) => `/tools/${t.slug}`), ...INDUSTRIES.map((t) => `/for/${t.slug}`), ...COMPARES.map((t) => `/compare/${t.slug}`), ...POSTS.map((t) => `/guides/${t.slug}`)].map((p) => ({ url: SITE + p }));
}
