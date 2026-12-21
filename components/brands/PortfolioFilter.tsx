"use client";

import { useState } from "react";
import Image from "@/components/ui/Picture";
import { Link } from "@/i18n/navigation";
import { ArrowLinkContent, arrowLinkClass } from "@/components/ui/ArrowLink";
import { BODY_TEXT, CAPTION_TEXT } from "@/components/ui/RichText";
import { cn } from "@/lib/utils";

export interface PortfolioCard {
  key: string;
  name: string;
  logo: string;
  summary: string;
  href: string;
}

export interface PortfolioTab {
  id: string;
  label: string;
  cards: PortfolioCard[];
}

/** Brand wall: category filters on the left (a wrapped row below 1280) and the brand cards beside them. */
export default function PortfolioFilter({ tabs, viewLabel, label }: { tabs: PortfolioTab[]; viewLabel: string; label: string }) {
  const [active, setActive] = useState(0);
  const current = tabs[active];

  return (
    <div className="flex flex-col gap-32 xl:flex-row xl:items-start xl:gap-48">
      <div role="group" aria-label={label} className="flex flex-wrap gap-8 xl:w-280 xl:shrink-0 xl:flex-col xl:gap-4">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={cn(
              BODY_TEXT,
              "flex min-h-46 cursor-pointer items-center justify-between gap-12 rounded-8 border px-16 py-10 text-left transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none xl:min-h-52 xl:border-0 xl:py-14",
              index === active ? "border-white bg-white font-semibold text-neutral-1" : "border-neutral-9 text-neutral-3 hover:bg-white/60 hover:text-neutral-1"
            )}
          >
            {tab.label}
            <span className={cn(CAPTION_TEXT, "text-neutral-4 tabular-nums")}>{tab.cards.length}</span>
          </button>
        ))}
      </div>

      <ul
        key={current.id}
        className="grid min-w-0 flex-1 animate-[fade-up_300ms_ease-out] gap-12 motion-reduce:animate-none md:grid-cols-2 md:gap-24 lg:grid-cols-3"
      >
        {current.cards.map((card) => (
          <li key={card.key} className="flex">
            <Link
              href={card.href}
              className="group group/link flex w-full items-start gap-16 rounded-16 border border-neutral-9 bg-white p-16 transition-[border-color,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:border-secondary hover:shadow-[0_16px_40px_rgba(10,13,27,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none md:flex-col md:items-stretch md:gap-20 md:p-24"
            >
              <span className="flex h-72 w-116 shrink-0 items-center justify-center rounded-12 bg-surface-2 md:h-112 md:w-full">
                {card.logo ? (
                  <Image
                    src={card.logo}
                    alt=""
                    aria-hidden="true"
                    width={180}
                    height={28}
                    className="h-28 w-auto max-w-92 object-contain opacity-70 transition-opacity duration-[var(--dur-base)] group-hover:opacity-100 motion-reduce:transition-none md:max-w-[70%]"
                  />
                ) : (
                  <span aria-hidden="true" className="text-h6 font-semibold text-neutral-4">
                    {card.name}
                  </span>
                )}
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-6">
                <span className="text-h5 font-semibold text-neutral-1">{card.name}</span>
                {card.summary ? <span className={cn(CAPTION_TEXT, "text-neutral-3")}>{card.summary}</span> : null}
                <span className={arrowLinkClass({ className: "mt-auto ml-0 md:-ml-4 md:pt-14" })}>
                  <ArrowLinkContent label={viewLabel} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
