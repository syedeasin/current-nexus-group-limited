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

/** A site path (or an address that is already absolute) as an absolute URL, for canonical/share tags and JSON-LD. */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const base = (process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url).replace(/\/+$/, "");
  return `${base}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

function titleText(title: Metadata["title"]): string {
  if (typeof title === "string") return title;
  return title && "absolute" in title && title.absolute ? title.absolute : siteConfig.name;
}

/** Fills in the canonical link and the share (Open Graph / Twitter) tags a page didn't set itself. */
function withShareTags(metadata: Metadata, locale: string, path: string, image?: string): Metadata {
  const url = absoluteUrl(`/${locale}${path === "/" ? "" : path}`);
  const shared = {
    title: titleText(metadata.title),
    description: metadata.description ?? undefined,
    images: [absoluteUrl(image || siteConfig.shareImage)],
  };
  return {
    ...metadata,
    alternates: { canonical: url, ...metadata.alternates },
    openGraph: metadata.openGraph ?? { type: "website", siteName: siteConfig.name, url, ...shared },
    twitter: metadata.twitter ?? { card: "summary_large_image", ...shared },
  };
}

/**
 * Metadata for a public page. Adds the canonical link and share tags (with
 * `image`, usually the page's banner), then applies the launch SEO copy
 * (lib/seo-launch.ts) for `path` to English pages: absolute <title>,
 * description, keywords and the matching share titles.
 */
export function launchMetadata(pageMetadata: Metadata, locale: string, path: string, image?: string): Metadata {
  const metadata = withShareTags(pageMetadata, locale, path, image);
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
