import "server-only";
import { DownloadStatus, PostSection, PostStatus } from "@prisma/client";
import { getMessages } from "next-intl/server";
import { BLOCK_PAGES, BLOCK_PAGES_NAMESPACE } from "@/lib/block-pages/config";
import { brandEntryHref } from "@/config/nav.config";
import { downloadHref } from "@/lib/data/downloads";
import { toPrismaLocale } from "@/lib/data/manufacturing-pages";
import { str } from "@/lib/page-content/read";
import { getAt } from "@/lib/page-content/tree";
import { prisma } from "@/lib/prisma";

/**
 * Site search (Figma 09 · Utility / Search results). One in-memory pass over
 * everything a visitor can open: the content-block pages (copy from the
 * merged messages, so Dashboard edits are searchable), published Tier 1
 * brand pages, News Room posts and published downloads. The catalogue is a
 * few hundred rows at most, so filtering and paging happen here rather than
 * in SQL.
 */

export const SEARCH_TYPES = ["product", "technology", "solution", "news", "project", "download"] as const;
export type SearchType = (typeof SEARCH_TYPES)[number];

export const SEARCH_MARKETS = ["utility", "commercial", "residential"] as const;
export type SearchMarket = (typeof SEARCH_MARKETS)[number];

export const SEARCH_DATES = ["any", "month", "year"] as const;
export type SearchDate = (typeof SEARCH_DATES)[number];

export const SEARCH_SORTS = ["relevant", "newest"] as const;
export type SearchSort = (typeof SEARCH_SORTS)[number];

export const SEARCH_PER_PAGE = 6;

export interface SearchItem {
  type: SearchType;
  title: string;
  description: string;
  href: string;
  /** Opens the file instead of a page. */
  download?: boolean;
  image?: string;
  /** Cut-out product shot on a grey tile rather than a cover photo. */
  contain?: boolean;
  date?: Date;
  /** Lower-cased text the query and market words are matched against. */
  haystack: string;
}

export interface SearchQuery {
  q: string;
  types: SearchType[];
  markets: SearchMarket[];
  date: SearchDate;
  sort: SearchSort;
  page: number;
}

export interface SearchResult {
  items: SearchItem[];
  total: number;
  page: number;
  totalPages: number;
  /** Matches per content type for the query, before the type filter. */
  counts: Record<SearchType, number>;
}

const MARKET_WORDS: Record<SearchMarket, string[]> = {
  utility: ["utility", "utility-scale", "solar farm", "power plant", "mw", "tracker"],
  commercial: ["commercial", "industrial", "c&i", "factory", "warehouse", "logistics"],
  residential: ["residential", "home", "household", "rooftop"],
};

const TECHNOLOGY_KEYS = new Set(["backContact", "hjt", "topcon"]);

function blockType(key: string, href: string): SearchType {
  if (TECHNOLOGY_KEYS.has(key)) return "technology";
  if (href.startsWith("/solutions-projects/solutions")) return "solution";
  if (href.startsWith("/solutions-projects/renewable-projects")) return "project";
  return "product";
}

/** Every string leaf under a message subtree, joined, for full-text matching. */
function textOf(tree: unknown, out: string[] = []): string[] {
  if (typeof tree === "string") {
    if (!tree.startsWith("/") && !tree.startsWith("#") && !/^https?:/.test(tree)) out.push(tree);
  } else if (tree && typeof tree === "object") {
    for (const value of Object.values(tree)) textOf(value, out);
  }
  return out;
}

const plain = (text: string) => text.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();

async function safe<T>(label: string, query: Promise<T[]>): Promise<T[]> {
  try {
    return await query;
  } catch (error) {
    console.error(`[search] ${label} query failed`, error);
    return [];
  }
}

async function catalogue(locale: string): Promise<SearchItem[]> {
  const messages = await getMessages({ locale });
  const prismaLocale = toPrismaLocale(locale);

  const pages: SearchItem[] = BLOCK_PAGES.map((page) => {
    const tree = getAt(messages, `${BLOCK_PAGES_NAMESPACE}.${page.key}`);
    const meta = getAt(tree, "meta");
    const hero = getAt(tree, "hero");
    const title = plain(str(meta, "title") || str(hero, "heading") || page.label).split(" | ")[0];
    const description = plain(str(meta, "description") || str(hero, "description"));
    const type = blockType(page.key, page.href);
    return {
      type,
      title,
      description,
      href: page.href,
      image: str(hero, "image") || undefined,
      contain: type === "technology",
      haystack: plain(textOf(tree).join(" ")).toLowerCase(),
    };
  });

  const [brands, posts, downloads] = await Promise.all([
    safe(
      "brands",
      prisma.brandPage.findMany({
        where: { locale: prismaLocale, status: DownloadStatus.PUBLISHED },
        select: { name: true, slug: true, summary: true, logo: true },
      })
    ),
    safe(
      "posts",
      prisma.post.findMany({
        where: { locale: prismaLocale, status: PostStatus.PUBLISHED, noIndex: false, publishedAt: { lte: new Date() } },
        select: { title: true, slug: true, excerpt: true, content: true, section: true, featuredImage: true, publishedAt: true, focusKeyword: true },
        orderBy: { publishedAt: "desc" },
        take: 300,
      })
    ),
    safe(
      "downloads",
      prisma.downloadResource.findMany({
        where: { locale: prismaLocale, status: DownloadStatus.PUBLISHED },
        select: { id: true, title: true, description: true, fileName: true, tags: true, publishedAt: true, createdAt: true },
        take: 300,
      })
    ),
  ]);

  const brandItems: SearchItem[] = brands.map((brand) => ({
    type: "product",
    title: brand.name,
    description: plain(brand.summary ?? ""),
    href: brandEntryHref(brand.slug),
    image: brand.logo || undefined,
    contain: true,
    haystack: `${brand.name} ${brand.summary ?? ""} tier 1 brand`.toLowerCase(),
  }));

  const postItems: SearchItem[] = posts.map((post) => {
    const body = plain(post.content.replace(/<[^>]+>/g, " "));
    return {
      type: post.section === PostSection.CASE_STUDIES ? "project" : "news",
      title: post.title,
      description: plain(post.excerpt ?? "") || body.slice(0, 180),
      href: `/news/${post.slug}`,
      image: post.featuredImage || undefined,
      date: post.publishedAt ?? undefined,
      haystack: `${post.title} ${post.excerpt ?? ""} ${post.focusKeyword ?? ""} ${body}`.toLowerCase(),
    };
  });

  const downloadItems: SearchItem[] = downloads.map((file) => ({
    type: "download",
    title: file.title,
    description: plain(file.description ?? "") || file.fileName,
    href: downloadHref(file.id),
    download: true,
    date: file.publishedAt ?? file.createdAt,
    haystack: `${file.title} ${file.description ?? ""} ${file.fileName} ${file.tags.join(" ")}`.toLowerCase(),
  }));

  return [...pages, ...brandItems, ...postItems, ...downloadItems];
}

/** Query words, without one-letter noise; quoted text is not treated specially. */
export function searchTerms(q: string): string[] {
  return Array.from(new Set(q.toLowerCase().split(/[^\p{L}\p{N}&+-]+/u).filter((word) => word.length > 1))).slice(0, 8);
}

/** Pages people usually look for (products, technologies, solutions) edge ahead of posts on a tie. */
const TYPE_BONUS: Record<SearchType, number> = { product: 2, technology: 2, solution: 2, project: 1, news: 0, download: 0 };

function score(item: SearchItem, terms: string[]): number {
  const title = item.title.toLowerCase();
  const description = item.description.toLowerCase();
  let total = 0;
  for (const term of terms) {
    if (!item.haystack.includes(term) && !title.includes(term)) return 0;
    total += title.includes(term) ? 6 : description.includes(term) ? 3 : 1;
  }
  return total + TYPE_BONUS[item.type];
}

const DAY = 86_400_000;

export async function siteSearch(locale: string, query: SearchQuery): Promise<SearchResult> {
  const counts = Object.fromEntries(SEARCH_TYPES.map((type) => [type, 0])) as Record<SearchType, number>;
  const terms = searchTerms(query.q);
  if (terms.length === 0) return { items: [], total: 0, page: 1, totalPages: 1, counts };

  const now = Date.now();
  const since = query.date === "month" ? now - 31 * DAY : query.date === "year" ? now - 366 * DAY : 0;

  const matched = (await catalogue(locale))
    .map((item) => ({ item, score: score(item, terms) }))
    .filter(({ item, score }) => {
      if (score === 0) return false;
      if (since && (!item.date || item.date.getTime() < since)) return false;
      if (query.markets.length && !query.markets.some((market) => MARKET_WORDS[market].some((word) => item.haystack.includes(word)))) return false;
      return true;
    });

  for (const { item } of matched) counts[item.type] += 1;

  const filtered = query.types.length ? matched.filter(({ item }) => query.types.includes(item.type)) : matched;
  filtered.sort((a, b) =>
    query.sort === "newest"
      ? (b.item.date?.getTime() ?? 0) - (a.item.date?.getTime() ?? 0) || b.score - a.score
      : b.score - a.score || (b.item.date?.getTime() ?? 0) - (a.item.date?.getTime() ?? 0)
  );

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / SEARCH_PER_PAGE));
  const page = Math.min(Math.max(1, query.page), totalPages);
  const items = filtered.slice((page - 1) * SEARCH_PER_PAGE, page * SEARCH_PER_PAGE).map(({ item }) => item);
  return { items, total, page, totalPages, counts };
}

/** Reads ?q=&type=&market=&date=&sort=&page= into a safe query. */
export function parseSearchParams(params: Record<string, string | string[] | undefined>): SearchQuery {
  const list = (value: string | string[] | undefined) => (Array.isArray(value) ? value : value ? value.split(",") : []);
  const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";
  const pick = <T extends string>(values: readonly T[], value: string, fallback: T): T => (values.includes(value as T) ? (value as T) : fallback);
  return {
    q: one(params.q).slice(0, 120).trim(),
    types: list(params.type).filter((value): value is SearchType => SEARCH_TYPES.includes(value as SearchType)),
    markets: list(params.market).filter((value): value is SearchMarket => SEARCH_MARKETS.includes(value as SearchMarket)),
    date: pick(SEARCH_DATES, one(params.date), "any"),
    sort: pick(SEARCH_SORTS, one(params.sort), "relevant"),
    page: Number.parseInt(one(params.page), 10) || 1,
  };
}

/** Query string for a search with some values changed; empty values are dropped. */
export function searchHref(query: SearchQuery, change: Partial<SearchQuery> = {}): string {
  const next = { ...query, page: 1, ...change };
  const params = new URLSearchParams();
  if (next.q) params.set("q", next.q);
  if (next.types.length) params.set("type", next.types.join(","));
  if (next.markets.length) params.set("market", next.markets.join(","));
  if (next.date !== "any") params.set("date", next.date);
  if (next.sort !== "relevant") params.set("sort", next.sort);
  if (next.page > 1) params.set("page", String(next.page));
  const text = params.toString();
  return `/search${text ? `?${text}` : ""}`;
}
