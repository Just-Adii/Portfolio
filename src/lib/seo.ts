import type { Metadata } from "next";
import { getSiteUrl } from "./utils";

/** Page metadata with a canonical URL only when the real domain is configured. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const siteUrl = getSiteUrl();
  return {
    title,
    description,
    openGraph: { title, description, ...(siteUrl ? { url: `${siteUrl}${path}` } : {}) },
    ...(siteUrl ? { alternates: { canonical: path } } : {}),
  };
}
