import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { LAUNCH_SEO } from "@/lib/seo-launch";

/**
 * Page <title> that respects the root layout's "%s | CNX Energy" template.
 * Copy and CMS editors often already end titles with the site name
 * ("Solar Panels | CNX Energy Manufacturing"); running those through the
 * template doubled it ("… | CNX Energy | CNX Energy"). Titles that already
 * mention the site name are used as-is.
 */
export function pageTitle(title: string): Metadata["title"] {
  return title.includes(siteConfig.name) ? { absolute: title } : title;
}

/**
 * Applies the launch SEO copy (lib/seo-launch.ts) for `path` to English
 * metadata: absolute <title>, description, keywords and the matching share
 * titles. Other locales, and paths without launch copy, are returned as-is.
 */
export function launchMetadata(metadata: Metadata, locale: string, path: string): Metadata {
  const seo = locale === "en" ? LAUNCH_SEO[path] : undefined;
  if (!seo) return metadata;
  return {
    ...metadata,
    title: { absolute: seo.title },
    description: seo.description,
    keywords: seo.keywords,
    openGraph: { ...metadata.openGraph, title: seo.title, description: seo.description },
    twitter: { ...metadata.twitter, title: seo.title, description: seo.description },
  };
}
