"use client";

import { useState, type ReactNode } from "react";
import Image from "@/components/ui/Picture";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/motion/ImageReveal";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface ClientStoryFact {
  label: string;
  value: string;
}

interface ClientStoryCardProps {
  /** Project photos; the first is the card background until another tile is picked. */
  photos: string[];
  /** "Client, Location" line under the photo tiles. */
  caption: string;
  quote: string;
  /** Phrases of the quote drawn on a navy highlight. */
  highlights: string[];
  author?: string;
  role?: string;
  clientName: string;
  logo?: string;
  href?: string;
  cta: string;
  galleryLabel: string;
  /** One label per photo tile, e.g. "Show project photo 2". */
  photoLabels: string[];
  facts: ClientStoryFact[];
  stats: ClientStoryFact[];
  cardDelay: number;
  contentDelay: number;
  factsDelay: number;
}

/** Splits the quote around each highlighted phrase (first occurrence, in order of appearance). */
function highlightQuote(quote: string, highlights: string[]): ReactNode[] {
  const ranges = highlights
    .map((phrase) => ({ phrase, start: phrase ? quote.indexOf(phrase) : -1 }))
    .filter((range) => range.start >= 0)
    .sort((a, b) => a.start - b.start);
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const { phrase, start } of ranges) {
    if (start < cursor) continue;
    if (start > cursor) parts.push(quote.slice(cursor, start));
    parts.push(
      <mark
        key={start}
        className="-mx-3 bg-primary px-3 text-inherit [-webkit-box-decoration-break:clone] [box-decoration-break:clone]"
      >
        {phrase}
      </mark>
    );
    cursor = start + phrase.length;
  }
  if (cursor < quote.length) parts.push(quote.slice(cursor));
  return parts;
}

/**
 * Homepage client success story card (Figma: Section / Client story, frames
 * 419:883 / 472:348 / 473:2304 / 476:10286 / 476:507 / 476:6695).
 *
 * - 375: 500px photo card (20px padding) with the quote at the bottom, then a
 *   facts card below (16px apart) with the three results stacked.
 * - 768: 520px card, 40px padding; facts card with the results in a row.
 * - 1024: 48px padding, 680px quote; facts card turns horizontal (details on
 *   the left, results on the right behind a white rule), never overlapping.
 * - 1280+: one 600px+ card with 64px padding: project photo tiles top-left,
 *   quote bottom-left and the facts as a 320px glass panel on the right. The
 *   card and the panel share one grid cell, so the card grows with the panel.
 *
 * Picking a tile cross-fades the background to that photo.
 */
export default function ClientStoryCard({
  photos,
  caption,
  quote,
  highlights,
  author,
  role,
  clientName,
  logo,
  href,
  cta,
  galleryLabel,
  photoLabels,
  facts,
  stats,
  cardDelay,
  contentDelay,
  factsDelay,
}: ClientStoryCardProps) {
  const [selected, setSelected] = useState(0);
  // Photos stay mounted once shown, so switching back cross-fades instead of reloading.
  const [visited, setVisited] = useState<Set<number>>(() => new Set([0]));

  const select = (index: number) => {
    setSelected(index);
    setVisited((previous) => (previous.has(index) ? previous : new Set(previous).add(index)));
  };

  return (
    <Reveal
      as="div"
      variant="fade"
      delay={cardDelay}
      className="flex w-full flex-col gap-16 md:gap-20 xl:grid xl:grid-cols-1 xl:grid-rows-1 xl:gap-0"
    >
      {/* Photo card */}
      <div className="relative flex h-500 w-full flex-col justify-end overflow-hidden rounded-16 bg-neutral-1 md:h-520 xl:col-start-1 xl:row-start-1 xl:h-auto xl:min-h-600">
        {photos.length > 0 && (
          <ImageReveal delay={cardDelay} className="absolute inset-0">
            {photos.map((photo, index) =>
              visited.has(index) ? (
                <Image
                  key={photo + index}
                  src={photo}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(min-width: 1280px) 1320px, 100vw"
                  className={cn(
                    "object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none",
                    index === selected ? "opacity-100" : "opacity-0"
                  )}
                  style={{ objectPosition: "center 45%" }}
                />
              ) : null
            )}
          </ImageReveal>
        )}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0",
            "bg-[linear-gradient(180deg,rgba(10,13,27,0)_14.6%,rgba(10,13,27,0.74)_39.6%,rgba(10,13,27,0.9)_58.6%,rgba(10,13,27,0.95)_100%)]",
            "md:bg-[linear-gradient(180deg,rgba(10,13,27,0)_23.654%,rgba(10,13,27,0.74)_48.654%,rgba(10,13,27,0.9)_67.654%,rgba(10,13,27,0.95)_100%)]",
            "lg:bg-[linear-gradient(180deg,rgba(10,13,27,0)_26.731%,rgba(10,13,27,0.74)_51.731%,rgba(10,13,27,0.9)_70.731%,rgba(10,13,27,0.95)_100%)]",
            "xl:bg-[linear-gradient(180deg,rgba(10,13,27,0.15)_0%,rgba(10,13,27,0)_45%,rgba(10,13,27,0.6)_100%),linear-gradient(77.45deg,rgb(10,13,27)_1.411%,rgba(10,13,27,0.84)_43.7%,rgba(10,13,27,0.48)_57.796%,rgba(10,13,27,0.36)_67.193%,rgba(10,13,27,0.24)_76.591%,rgba(10,13,27,0.08)_85.988%,rgba(10,13,27,0)_95.385%)]"
          )}
        />

        <Reveal
          as="div"
          variant="fade"
          delay={contentDelay}
          className="relative flex w-full p-20 md:p-40 lg:p-48 xl:flex-1 xl:p-64"
        >
          <div className="flex w-full max-w-[620px] flex-col xl:justify-between">
            {/* Project photo tiles (1280+ only) */}
            {photos.length > 1 && (
              <div className="mb-64 hidden flex-col gap-12 xl:flex">
                <div className="flex items-end gap-12" role="group" aria-label={galleryLabel}>
                  {photos.map((photo, index) => {
                    const active = index === selected;
                    return (
                      <button
                        key={photo + index}
                        type="button"
                        onClick={() => select(index)}
                        aria-pressed={active}
                        aria-label={photoLabels[index]}
                        className={cn(
                          "relative shrink-0 overflow-hidden rounded-12 outline-none",
                          "transition-[width,height,opacity] duration-300 ease-out motion-reduce:transition-none",
                          "focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-1",
                          active ? "h-136 w-102 border-2 border-white" : "size-80 opacity-85 hover:opacity-100"
                        )}
                      >
                        <Image src={photo} alt="" aria-hidden="true" fill sizes="102px" className="object-cover" />
                      </button>
                    );
                  })}
                </div>
                <p className="text-[14px] font-medium leading-[20px] tracking-[-0.5px] text-neutral-9">{caption}</p>
              </div>
            )}

            <div className="flex w-full flex-col gap-20 md:gap-24 xl:max-w-[568px] min-[1440px]:max-w-[500px] min-[1600px]:max-w-[550px]">
              <figure className="m-0 flex flex-col gap-20">
                <blockquote className="m-0">
                  <p className="text-h5 font-semibold text-white md:text-h4 lg:w-[680px] xl:w-auto">
                    {highlightQuote(quote, highlights)}
                  </p>
                </blockquote>
                {(author || role) && (
                  <figcaption className="flex flex-col gap-2">
                    {author && <span className="text-p3 font-semibold text-white">{author}</span>}
                    {role && <span className="text-p4 text-neutral-8">{role}</span>}
                  </figcaption>
                )}
              </figure>

              <div className="flex h-81 items-center justify-between gap-8 border-t border-white pt-16 md:h-auto md:pt-24">
                <div className="flex min-w-0 items-center gap-10">
                  {logo ? (
                    <Image src={logo} alt="" aria-hidden="true" width={21} height={20} className="h-20 w-[20.5px] shrink-0" />
                  ) : null}
                  <span className="truncate text-p3 font-semibold tracking-[-0.5px] text-white">{clientName}</span>
                </div>
                {href ? (
                  <Link
                    href={href}
                    className="group inline-flex shrink-0 items-center gap-8 rounded-4 p-4 text-p3 font-semibold tracking-[-0.5px] text-secondary underline underline-offset-4 transition-colors duration-200 hover:text-white hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none"
                  >
                    {cta}
                    <ArrowRight size={18} />
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Facts and results: card under the photo below 1280, glass panel inside it from 1280. */}
      {(facts.length > 0 || stats.length > 0) && (
        <Reveal
          as="div"
          variant="fade"
          delay={factsDelay}
          className={cn(
            "relative flex flex-col gap-4 rounded-16 bg-neutral-1 p-20",
            "md:gap-12 md:p-28",
            "lg:flex-row lg:items-center lg:gap-48 lg:px-40 lg:py-28",
            "xl:col-start-1 xl:row-start-1 xl:m-64 xl:w-320 xl:flex-col xl:items-stretch xl:gap-4 xl:self-start xl:justify-self-end xl:rounded-12 xl:border xl:border-white/12 xl:bg-[#0a0d1bd1] xl:p-24 xl:backdrop-blur-[12px]"
          )}
        >
          {facts.length > 0 && (
            <dl className="flex flex-col lg:w-300 lg:shrink-0 xl:w-auto">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center justify-between gap-16 border-b border-white/12 py-12 tracking-[-0.5px] last:border-b-0 xl:h-46 xl:py-0"
                >
                  <dt className="text-[14px] font-medium leading-[20px] text-neutral-8">{fact.label}</dt>
                  <dd className="text-right text-[16px] font-semibold leading-[24px] text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {stats.length > 0 && (
            <dl
              className={cn(
                "flex flex-col",
                "md:flex-row md:gap-24 md:border-t md:border-white md:pt-20",
                "lg:min-w-0 lg:flex-1 lg:gap-32 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-48",
                "xl:flex-col xl:gap-0 xl:border-l-0 xl:pl-0"
              )}
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-4 border-t border-white py-16 last:pb-0 md:min-w-0 md:flex-1 md:border-t-0 md:py-0 xl:flex-none xl:border-t xl:py-16 xl:last:pb-0"
                >
                  <dt className="order-2 text-[14px] font-medium leading-[20px] tracking-[-0.5px] text-neutral-9">{stat.label}</dt>
                  <dd className="order-1 whitespace-nowrap text-[24px] font-semibold leading-[32px] tracking-[-1.3px] text-secondary md:text-[28px] md:leading-[36px] md:tracking-[-1.5px]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      )}
    </Reveal>
  );
}
