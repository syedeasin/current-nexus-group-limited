"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import RichText, { BODY_TEXT } from "@/components/ui/RichText";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import type { BlockProps } from "@/components/sections/blocks/ContentBlocks";
import { cardBg, sectionBg, SectionButton } from "@/components/sections/service-pages/shared";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/**
 * Project process (Figma Template C, Revamping): from 1024 the steps are tabs
 * beside one photo panel; on phones and tablets every step is its own card.
 */
export default function ProcessTabs({ data, tone }: BlockProps) {
  const steps = entries(data.steps);
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const targets: Record<string, number> = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: steps.length - 1 };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const next = (targets[event.key] + steps.length) % steps.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("flex flex-col", SECTION_GAP, SECTION_PADDING)}>
        <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} centered introClassName="max-w-800" />
        <div className="flex flex-col gap-32 md:gap-40 lg:grid lg:grid-cols-[minmax(0,300fr)_minmax(0,548fr)] lg:grid-rows-[auto_1fr] lg:gap-x-48 lg:gap-y-32 xl:grid-cols-[minmax(0,340fr)_minmax(0,660fr)] xl:gap-x-80 min-[90rem]:grid-cols-[minmax(0,380fr)_minmax(0,740fr)] min-[100rem]:grid-cols-[minmax(0,400fr)_minmax(0,840fr)]">
          <div role="tablist" aria-orientation="vertical" aria-label={str(data, "heading")} className="hidden flex-col lg:flex">
            {steps.map(([id, step], index) => {
              const selected = index === active;
              return (
                <button
                  key={id}
                  ref={(node) => {
                    tabs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${id}`}
                  aria-controls={`${baseId}-panel-${id}`}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={cn(
                    "cursor-pointer py-20 pl-24 text-left text-h5 font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none",
                    selected ? "border-l-3 border-primary text-neutral-1" : "border-l border-neutral-9 text-neutral-1/60 hover:text-neutral-1"
                  )}
                >
                  {str(step, "title")}
                </button>
              );
            })}
          </div>
          {/* From 1024 the panels share one grid cell, so the height never jumps between steps. */}
          <Reveal as="div" delay={cascade(1)} className="grid gap-16 md:grid-cols-2 lg:row-span-2 lg:grid-cols-1 lg:gap-0">
            {steps.map(([id, step], index) => (
              <div
                key={id}
                role="tabpanel"
                id={`${baseId}-panel-${id}`}
                aria-labelledby={`${baseId}-tab-${id}`}
                className={cn(
                  "flex flex-col overflow-hidden rounded-16 lg:[grid-area:1/1] lg:transition-[opacity,visibility] lg:duration-300 lg:motion-reduce:transition-none xl:min-h-420 xl:flex-row",
                  cardBg(tone),
                  index === active ? "lg:z-1" : "lg:invisible lg:opacity-0"
                )}
              >
                {str(step, "image") ? (
                  <div className="relative h-188 w-full shrink-0 md:h-176 lg:h-280 xl:h-auto xl:w-1/2">
                    <Image
                      src={str(step, "image")}
                      alt={str(step, "imageAlt")}
                      fill
                      sizes="(min-width: 1280px) 750px, (min-width: 1024px) 548px, (min-width: 768px) 320px, 90vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className="flex min-w-0 flex-1 flex-col gap-12 p-20 md:p-24 lg:p-32 xl:justify-center xl:p-40">
                  <div className="flex flex-col gap-8">
                    <span aria-hidden="true" className="text-h3 font-semibold text-primary tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-h5 font-semibold text-neutral-1">{str(step, "title")}</h3>
                  </div>
                  <RichText text={str(step, "description")} />
                </div>
              </div>
            ))}
          </Reveal>
          <Reveal as="div" delay={cascade(2)} className="flex flex-col gap-16">
            <SectionButton data={data} />
            {str(data, "linkLabel") && str(data, "linkHref") ? (
              <a
                href={str(data, "linkHref")}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  BODY_TEXT,
                  "rounded-4 text-neutral-3 underline decoration-neutral-8 underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none"
                )}
              >
                {str(data, "linkLabel")}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
