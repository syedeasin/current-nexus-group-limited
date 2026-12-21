/**
 * Default product photos for the seeded Tier 1 series. A product saved in
 * Dashboard → Tier 1 Brands without its own photo shows the one listed here;
 * a series that isn't listed shows the brand logo.
 */
const DIR = "/images/client/tier1-brands/products";

const SERIES_IMAGE: Record<string, string> = {
  "DeepBlue 4.0 Pro · 72-cell": `${DIR}/ja-deepblue-4-72.webp`,
  "DeepBlue 4.0 Pro · 54-cell": `${DIR}/ja-deepblue-4-54.webp`,
  "DeepBlue 3.0 · 72-cell": `${DIR}/ja-deepblue-3-72.webp`,
  "TNC Series · 72-cell": `${DIR}/tongwei-tnc-72.webp`,
  "TNC Series · 54-cell": `${DIR}/tongwei-tnc-54.webp`,
  "THC Series": `${DIR}/tongwei-thc.webp`,
  "SUN-SG04LP3 Series": `${DIR}/deye-sg04lp3.webp`,
  "SUN-SG03LP1 Series": `${DIR}/deye-sg03lp1.webp`,
  "RW-M6.1 Battery": `${DIR}/deye-rw-m61.webp`,
  "ET Plus+ Series": `${DIR}/goodwe-et-plus.webp`,
  "DNS Series": `${DIR}/goodwe-dns.webp`,
  "SMT Series": `${DIR}/goodwe-smt.webp`,
  "MIN TL-X Series": `${DIR}/growatt-min.webp`,
  "MOD TL3-X Series": `${DIR}/growatt-mod.webp`,
  "MAX TL3-X Series": `${DIR}/growatt-max.webp`,
  "S6 Single-phase Series": `${DIR}/solis-s6.webp`,
  "Three-phase 5G Series": `${DIR}/solis-5g.webp`,
  "EHV 5G Utility Series": `${DIR}/solis-ehv.webp`,
};

export function productImage(series: string, image: string): string {
  return image || SERIES_IMAGE[series.trim()] || "";
}

/** Longer names for the featured products on the brands collection page. */
const FEATURED_TITLE: Record<string, string> = {
  "DeepBlue 4.0 Pro · 72-cell": "DeepBlue 4.0 Pro · 72-cell bifacial n-type module",
  "TNC Series · 72-cell": "TNC Series · 72-cell n-type TOPCon module",
  "MIN TL-X Series": "MIN TL-X Series single-phase residential inverter",
};

export function productTitle(series: string): string {
  return FEATURED_TITLE[series.trim()] ?? series;
}
