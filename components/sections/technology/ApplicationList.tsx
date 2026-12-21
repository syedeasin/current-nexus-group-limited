"use client";

import { createElement, useState } from "react";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import RichText from "@/components/ui/RichText";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import PhotoStack from "@/components/sections/technology/PhotoStack";
import { cascade, stagger } from "@/lib/motion/timing";
import { pageIcon } from "@/lib/page-content/icons";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

/** Applications as an icon list whose photo follows the item pointed at, focused or tapped (Figma Template B, HJT page). */
export default function ApplicationList({ data }: { data: MessageTree }) {
  const rows = entries(data.rows);
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section aria-label={str(data, "heading")} className="w-full bg-white">
      <Container className={cn("flex flex-col items-center", SECTION_GAP, SECTION_PADDING)}>
        <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} centered className="max-w-560" />
        <div className="flex w-full flex-col-reverse gap-32 lg:grid lg:grid-cols-[minmax(0,413fr)_minmax(0,435fr)] lg:gap-48 xl:grid-cols-[minmax(0,600fr)_minmax(0,640fr)] xl:gap-80">
          <ul className="flex flex-col">
            {rows.map(([id, row], index) => (
              <Reveal
                key={id}
                as="li"
                delay={stagger(index, cascade(1))}
                className={cn("border-b border-neutral-9 pb-24", index > 0 && "pt-24")}
              >
                <div className="relative flex items-start gap-16" onMouseEnter={() => setActiveId(id)}>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-44 shrink-0 items-center justify-center rounded-12 text-neutral-1 transition-colors duration-200 motion-reduce:transition-none",
                      activeId === id ? "bg-secondary/30" : "bg-[#f1f2f5]"
                    )}
                  >
                    {createElement(pageIcon(str(row, "icon")), { size: 22, strokeWidth: 1.75 })}
                  </span>
                  <div className="flex min-w-0 flex-col gap-8">
                    <h3 className="text-[20px] font-semibold leading-[28px] tracking-[-1.2px] text-neutral-1">
                      {/* The button covers the whole item, so a tap anywhere on it changes the photo. */}
                      <button
                        type="button"
                        aria-pressed={activeId === id}
                        onClick={() => setActiveId(id)}
                        onFocus={() => setActiveId(id)}
                        className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-12 focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-secondary"
                      >
                        {str(row, "title")}
                      </button>
                    </h3>
                    <RichText text={str(row, "description")} />
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal variant="scale" delay={cascade(1)}>
            <PhotoStack
              photos={rows.map(([id, row]) => ({ id, src: str(row, "image"), alt: str(row, "imageAlt") }))}
              activeId={activeId}
              sizes="(min-width: 1280px) 640px, (min-width: 1024px) 435px, 90vw"
              className="aspect-[4/3] lg:aspect-auto lg:h-full"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
