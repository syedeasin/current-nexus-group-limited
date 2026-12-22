import type { Metadata } from "next";
import { Fragment } from "react";
import { getTranslations } from "next-intl/server";
import { ArrowRight as ArrowIcon, ChevronLeft, ChevronRight, Download, FileText, SearchIcon, SlidersHorizontal, X } from "lucide-react";
import Container from "@/components/layout/Container";
import Picture from "@/components/ui/Picture";
import Reveal from "@/components/ui/Reveal";
import { BaseLink } from "@/i18n/navigation";
import { AutoSubmitForm, SelectField } from "@/components/sections/utility/SearchFilters";
import { stagger } from "@/lib/motion/timing";
import { pageTitle } from "@/lib/seo";
import {
  SEARCH_DATES,
  SEARCH_MARKETS,
  SEARCH_TYPES,
  parseSearchParams,
  searchHref,
  searchTerms,
  siteSearch,
  type SearchItem,
  type SearchMarket,
  type SearchType,
  type SearchQuery,
} from "@/lib/search/site-search";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/site.config";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "search" });
  return { title: pageTitle(t("metaTitle")), description: t("metaDescription"), robots: { index: false, follow: true } };
}

const CHECK =
  "peer size-20 shrink-0 cursor-pointer appearance-none rounded-4 border border-neutral-6 bg-white transition-colors duration-150 checked:border-primary checked:bg-primary hover:border-neutral-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Bold every query word inside a result's text. */
function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return <>{text}</>;
  const pattern = new RegExp(`(${terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return (
    <>
      {text.split(pattern).map((part, index) =>
        index % 2 ? (
          <strong key={index} className="font-semibold text-neutral-1">
            {part}
          </strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        )
      )}
    </>
  );
}

function Check({ name, value, checked, label, count }: { name: string; value: string; checked: boolean; label: string; count?: number }) {
  return (
    <label className="group flex cursor-pointer items-center gap-12">
      <span className="relative flex">
        <input type="checkbox" name={name} value={value} defaultChecked={checked} className={CHECK} />
        <svg viewBox="0 0 12 12" aria-hidden="true" className="pointer-events-none absolute top-4 left-4 size-12 opacity-0 peer-checked:opacity-100">
          <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="flex-1 text-[16px] leading-[24px] text-neutral-3 group-has-[:checked]:text-neutral-1">{label}</span>
      {count !== undefined ? <span className="text-[14px] leading-[20px] text-neutral-5 tabular-nums">{count}</span> : null}
    </label>
  );
}

function ResultCard({ item, terms, typeLabel, host }: { item: SearchItem; terms: string[]; typeLabel: string; host: string }) {
  const url = `${host}${item.href}`;
  const media = item.image ? (
    <Picture
      src={item.image}
      alt=""
      fill
      sizes="(min-width: 768px) 208px, 100vw"
      className={cn("transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.04] motion-reduce:transition-none", item.contain ? "object-contain p-16" : "object-cover")}
    />
  ) : (
    <span className="flex size-full items-center justify-center">
      {item.download ? <FileText className="size-40 text-primary" strokeWidth={1.5} aria-hidden="true" /> : <SearchIcon className="size-40 text-neutral-7" aria-hidden="true" />}
    </span>
  );
  const body = (
    <>
      <span className="relative block h-180 w-full shrink-0 overflow-hidden rounded-12 bg-neutral-11 md:h-148 md:w-208">{media}</span>
      <span className="flex min-w-0 flex-1 flex-col gap-6">
        <span className="text-[14px] font-medium uppercase tracking-[0.08em] text-[#8c6a2a]">{typeLabel}</span>
        <span className="text-[18px] font-semibold leading-[26px] tracking-[-0.1px] text-neutral-1 underline-offset-4 group-hover:underline md:text-[20px] md:leading-[28px]">
          <Highlight text={item.title} terms={terms} />
        </span>
        {item.description ? (
          <span className="line-clamp-3 text-[14px] leading-[20px] text-neutral-4">
            <Highlight text={item.description} terms={terms} />
          </span>
        ) : null}
        <span className="flex items-center gap-6 truncate text-[14px] leading-[20px] text-neutral-5">
          {item.download ? <Download className="size-14 shrink-0" aria-hidden="true" /> : null}
          <span className="truncate">{url}</span>
        </span>
      </span>
    </>
  );
  const className =
    "group flex flex-col gap-16 rounded-16 border border-neutral-10 bg-white p-16 transition-[border-color,box-shadow] duration-150 hover:border-neutral-9 hover:shadow-[0_8px_24px_rgba(10,13,27,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:flex-row md:items-center md:gap-24";
  return item.download ? (
    <a href={item.href} className={className}>
      {body}
    </a>
  ) : (
    <BaseLink href={item.href} className={className}>
      {body}
    </BaseLink>
  );
}

function Pager({ query, page, totalPages, labels }: { query: SearchQuery; page: number; totalPages: number; labels: { nav: string; prev: string; next: string; page: (n: number) => string } }) {
  if (totalPages <= 1) return null;
  const cell = "flex size-40 items-center justify-center rounded-full text-[14px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  return (
    <nav aria-label={labels.nav} className="flex items-center justify-center gap-8 pt-24">
      {page > 1 ? (
        <BaseLink href={searchHref(query, { page: page - 1 })} aria-label={labels.prev} className={cn(cell, "border border-neutral-10 bg-white hover:border-neutral-6")}>
          <ChevronLeft className="size-18" aria-hidden="true" />
        </BaseLink>
      ) : null}
      {pages.map((number) => (
        <BaseLink
          key={number}
          href={searchHref(query, { page: number })}
          aria-label={labels.page(number)}
          aria-current={number === page ? "page" : undefined}
          className={cn(cell, number === page ? "bg-primary text-white" : "text-neutral-1 hover:bg-neutral-11")}
        >
          {number}
        </BaseLink>
      ))}
      {page < totalPages ? (
        <BaseLink href={searchHref(query, { page: page + 1 })} aria-label={labels.next} className={cn(cell, "border border-neutral-10 bg-white hover:border-neutral-6")}>
          <ChevronRight className="size-18" aria-hidden="true" />
        </BaseLink>
      ) : null}
    </nav>
  );
}

export default async function SearchPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "search" });
  const query = parseSearchParams(await searchParams);
  const result = await siteSearch(locale, query);
  const terms = searchTerms(query.q);
  const host = siteConfig.url.replace(/^https?:\/\/(www\.)?/, "") + `/${locale}`;

  const typeLabel = (type: SearchType) => t(`types.${type}`);
  const marketLabel = (market: SearchMarket) => t(`markets.${market}`);
  const chips = [
    ...query.types.map((type) => ({ label: typeLabel(type), href: searchHref(query, { types: query.types.filter((value) => value !== type) }) })),
    ...query.markets.map((market) => ({ label: marketLabel(market), href: searchHref(query, { markets: query.markets.filter((value) => value !== market) }) })),
  ];
  const from = result.total ? (result.page - 1) * 6 + 1 : 0;
  const to = Math.min(result.page * 6, result.total);
  const hasFilters = query.types.length > 0 || query.markets.length > 0 || query.date !== "any";

  const filters = (
    <AutoSubmitForm label={t("filters")} className="flex flex-col gap-20">
      <input type="hidden" name="q" value={query.q} />
      {query.sort !== "relevant" ? <input type="hidden" name="sort" value={query.sort} /> : null}
      <div className="flex items-center gap-8">
        <SlidersHorizontal className="size-20 text-neutral-1" aria-hidden="true" />
        <h2 className="flex-1 text-[20px] font-semibold leading-[28px] tracking-[-0.1px] text-neutral-1">{t("filters")}</h2>
        {hasFilters ? (
          <BaseLink href={searchHref(query, { types: [], markets: [], date: "any" })} className="rounded-4 text-[14px] font-medium leading-[20px] text-neutral-5 underline-offset-2 hover:text-neutral-1 hover:underline focus-visible:outline-2 focus-visible:outline-primary">
            {t("clearAll")}
          </BaseLink>
        ) : null}
      </div>
      <fieldset className="flex flex-col gap-16 border-t border-neutral-10 pt-20">
        <legend className="float-left mb-4 w-full text-[16px] font-medium leading-[24px] text-neutral-1">{t("contentType")}</legend>
        {SEARCH_TYPES.map((type) => (
          <Check key={type} name="type" value={type} checked={query.types.includes(type)} label={typeLabel(type)} count={result.counts[type]} />
        ))}
      </fieldset>
      <fieldset className="flex flex-col gap-16 border-t border-neutral-10 pt-20">
        <legend className="float-left mb-4 w-full text-[16px] font-medium leading-[24px] text-neutral-1">{t("market")}</legend>
        {SEARCH_MARKETS.map((market) => (
          <Check key={market} name="market" value={market} checked={query.markets.includes(market)} label={marketLabel(market)} />
        ))}
      </fieldset>
      <div className="flex flex-col gap-12 border-t border-neutral-10 pt-20">
        <span id="search-date-label" className="text-[16px] font-medium leading-[24px] text-neutral-1">
          {t("date")}
        </span>
        <SelectField name="date" value={query.date} label={t("date")} options={SEARCH_DATES.map((date) => ({ value: date, label: t(`dates.${date}`) }))} />
      </div>
      <noscript>
        <button type="submit" className="h-48 w-full rounded-full bg-secondary text-[16px] font-semibold text-neutral-1">
          {t("apply")}
        </button>
      </noscript>
    </AutoSubmitForm>
  );

  return (
    <>
      <section aria-labelledby="search-heading" className="w-full bg-neutral-11">
        <Container className="flex flex-col gap-16 pt-40 pb-40 md:gap-20 md:pt-48 xl:pt-56 xl:pb-48">
          <nav aria-label={t("breadcrumb")}>
            <ol className="flex items-center gap-8 text-[14px] leading-[20px]">
              <li>
                <BaseLink href="/" className="text-neutral-5 hover:text-neutral-1 focus-visible:outline-2 focus-visible:outline-primary">
                  {t("home")}
                </BaseLink>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-16 text-neutral-6" />
              </li>
              <li aria-current="page" className="font-medium text-neutral-1">
                {t("heading")}
              </li>
            </ol>
          </nav>
          <h1 id="search-heading" className="text-[36px] font-semibold leading-[44px] tracking-[-1px] text-neutral-1 md:text-[44px] md:leading-[52px] xl:text-[48px] xl:leading-[56px] xl:tracking-[-0.72px]">
            {t("heading")}
          </h1>
          <form action="" method="get" role="search" className="flex items-center gap-8 rounded-full border border-neutral-10 bg-white py-6 pr-6 pl-16 focus-within:border-primary md:gap-12 md:pl-24">
            <SearchIcon className="size-20 shrink-0 text-neutral-1 md:size-24" aria-hidden="true" />
            <label htmlFor="site-search" className="sr-only">
              {t("inputLabel")}
            </label>
            <input
              id="site-search"
              type="search"
              name="q"
              defaultValue={query.q}
              placeholder={t("placeholder")}
              autoComplete="off"
              enterKeyHint="search"
              maxLength={120}
              className="min-w-0 flex-1 bg-transparent text-[16px] leading-[24px] text-neutral-1 placeholder:text-neutral-5 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query.q ? (
              <BaseLink href="/search" aria-label={t("clear")} className="flex size-32 shrink-0 items-center justify-center rounded-full text-neutral-5 hover:bg-neutral-11 hover:text-neutral-1 focus-visible:outline-2 focus-visible:outline-primary">
                <X className="size-20" aria-hidden="true" />
              </BaseLink>
            ) : null}
            <button
              type="submit"
              className="flex h-44 shrink-0 items-center gap-8 rounded-full bg-secondary px-20 text-[16px] font-semibold text-neutral-1 transition-colors duration-150 hover:bg-secondary-hover active:bg-secondary-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:h-48 md:px-24 md:text-[18px]"
            >
              {t("submit")}
              <ArrowIcon className="hidden size-20 min-[400px]:block" aria-hidden="true" />
            </button>
          </form>
        </Container>
      </section>

      <section aria-label={t("resultsLabel")} className="w-full bg-white">
        <Container className="flex flex-col gap-24 pt-40 pb-80 md:pt-48 lg:flex-row lg:items-start lg:gap-32 xl:gap-48 xl:pt-56 xl:pb-112">
          {query.q ? (
            <>
              <details className="group rounded-16 border border-neutral-10 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center gap-8 p-16 text-[16px] font-semibold text-neutral-1 [&::-webkit-details-marker]:hidden">
                  <SlidersHorizontal className="size-20" aria-hidden="true" />
                  {t("filters")}
                  {chips.length ? <span className="rounded-full bg-primary px-8 text-[12px] leading-[20px] text-white">{chips.length}</span> : null}
                  <ChevronRight className="ml-auto size-18 transition-transform duration-200 group-open:rotate-90" aria-hidden="true" />
                </summary>
                <div className="border-t border-neutral-10 p-16">{filters}</div>
              </details>
              <aside className="hidden w-280 shrink-0 rounded-16 border border-neutral-10 p-24 lg:block xl:w-304">{filters}</aside>
            </>
          ) : null}

          <div className="flex min-w-0 flex-1 flex-col gap-16">
            {query.q ? (
              <div className="flex flex-col gap-12 pb-8 md:flex-row md:items-center">
                <p className="flex-1 text-[16px] leading-[24px] text-neutral-4" aria-live="polite">
                  {result.total
                    ? t.rich("showing", { from, to, total: result.total, query: query.q, b: (chunks) => <strong className="font-semibold text-neutral-1">{chunks}</strong> })
                    : t.rich("none", { query: query.q, b: (chunks) => <strong className="font-semibold text-neutral-1">{chunks}</strong> })}
                </p>
                {result.total ? (
                  <form action="" method="get" className="flex items-center gap-12">
                    <input type="hidden" name="q" value={query.q} />
                    {query.types.length ? <input type="hidden" name="type" value={query.types.join(",")} /> : null}
                    {query.markets.length ? <input type="hidden" name="market" value={query.markets.join(",")} /> : null}
                    {query.date !== "any" ? <input type="hidden" name="date" value={query.date} /> : null}
                    <span className="text-[14px] leading-[20px] text-neutral-5" aria-hidden="true">
                      {t("sortBy")}
                    </span>
                    <span className="w-168">
                      <SelectField compact submitOnChange name="sort" value={query.sort} label={t("sortBy")} options={[{ value: "relevant", label: t("sorts.relevant") }, { value: "newest", label: t("sorts.newest") }]} />
                    </span>
                    <noscript>
                      <button type="submit" className="text-[14px] font-semibold underline">
                        {t("apply")}
                      </button>
                    </noscript>
                  </form>
                ) : null}
              </div>
            ) : (
              <p className="text-[16px] leading-[24px] text-neutral-4">{t("prompt")}</p>
            )}

            {chips.length ? (
              <ul className="flex flex-wrap gap-8" aria-label={t("activeFilters")}>
                {chips.map((chip) => (
                  <li key={chip.label}>
                    <BaseLink
                      href={chip.href}
                      aria-label={t("removeFilter", { label: chip.label })}
                      className="flex items-center gap-6 rounded-full bg-surface-1 py-6 pr-8 pl-14 text-[14px] font-medium leading-[20px] text-primary transition-colors duration-150 hover:bg-[#dfe3f4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {chip.label}
                      <X className="size-16" aria-hidden="true" />
                    </BaseLink>
                  </li>
                ))}
              </ul>
            ) : null}

            {result.items.length ? (
              <ul className="flex flex-col gap-16">
                {result.items.map((item, index) => (
                  <Reveal key={`${item.type}-${item.href}`} as="li" delay={stagger(index, 0)}>
                    <ResultCard item={item} terms={terms} typeLabel={t(`singular.${item.type}`)} host={host} />
                  </Reveal>
                ))}
              </ul>
            ) : query.q ? (
              <div className="flex flex-col items-start gap-12 rounded-16 border border-neutral-10 p-24 md:p-32">
                <h2 className="text-[20px] font-semibold leading-[28px] text-neutral-1">{t("emptyTitle")}</h2>
                <p className="text-[16px] leading-[24px] text-neutral-4">{t("emptyBody")}</p>
                {hasFilters ? (
                  <BaseLink href={searchHref(query, { types: [], markets: [], date: "any" })} className="text-[16px] font-semibold text-neutral-1 underline underline-offset-4">
                    {t("clearAll")}
                  </BaseLink>
                ) : null}
              </div>
            ) : null}

            <Pager
              query={query}
              page={result.page}
              totalPages={result.totalPages}
              labels={{ nav: t("pagination"), prev: t("previous"), next: t("next"), page: (n) => t("goToPage", { page: n }) }}
            />
          </div>
        </Container>
      </section>
    </>
  );
}
