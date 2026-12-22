import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

/**
 * Any address no marketing route matches lands here and shows the designed
 * 404 (./not-found.tsx one level up) inside the site's header and footer,
 * instead of Next's bare root not-found page.
 */
export default function UnknownPage() {
  notFound();
}
