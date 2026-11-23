import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { works } from "@/data/works";
import { getSiteUrl } from "@/lib/utils";

/** Uses NEXT_PUBLIC_SITE_URL / siteConfig.url; falls back to relative paths until a domain is set. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl() ?? "";
  const pages = ["", "/about", "/works", "/projects", "/collaborate", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${base}${p || "/"}`, changeFrequency: "monthly" as const, priority: p ? 0.7 : 1 })),
    ...works.map((w) => ({ url: `${base}/works/${w.slug}`, priority: 0.5 })),
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, priority: 0.5 })),
  ];
}
