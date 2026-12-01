import type { MetadataRoute } from "next";
import { LABS } from "@/labs/registry";
const base = "https://qaira-platform.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/labs", "/schools", "/about", "/faq", "/privacy", "/contact", ...LABS.filter((l) => l.sample).map((l) => `/labs/${l.slug}`)]
    .map((p) => ({ url: base + p, lastModified: new Date() }));
}
