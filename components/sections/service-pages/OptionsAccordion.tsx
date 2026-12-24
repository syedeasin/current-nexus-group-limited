"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeader, { SECTION_GAP, SECTION_PADDING_TIGHT_TOP } from "@/components/sections/shared/SectionHeader";
import PhotoStack from "@/components/sections/technology/PhotoStack";
import { readAccordionItems } from "@/components/sections/technology/Technology";
import TechnologyAccordion from "@/components/sections/technology/TechnologyAccordion";
import type { BlockProps } from "@/components/sections/blocks/types";
import { sectionBg, SectionButton } from "@/components/sections/service-pages/shared";
import { cascade } from "@/lib/motion/timing";
import { str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/**
 * Program / service options (Figma Template C): an accordion with its first
 * item open beside a photo that follows the open item; the photo comes first
 * on phones and tablets. `ruledButton` (ODM) moves the closing line from the
 * accordion to the full width above the button.
 */
export default function OptionsAccordion({ data, tone, ruledButton = false }: BlockProps & { ruledButton?: boolean }) {
  const items = readAccordionItems(data);
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("flex flex-col", SECTION_GAP, SECTION_PADDING_TIGHT_TOP)}>
        <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} centered introClassName="max-w-720" />
        <div className="flex flex-col gap-32 lg:grid lg:grid-cols-[minmax(0,413fr)_minmax(0,435fr)] lg:gap-48 xl:grid-cols-[minmax(0,600fr)_minmax(0,640fr)] xl:gap-80">
          <Reveal variant="scale" delay={cascade(1)} className="lg:order-2">
            <PhotoStack
              photos={items.map((item) => ({ id: item.id, src: item.image, alt: item.imageAlt }))}
              activeId={openId}
              sizes="(min-width: 1280px) 860px, (min-width: 1024px) 70vw, 125vw"
              className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-376 min-[90rem]:min-h-420 min-[100rem]:min-h-460"
            />
          </Reveal>
          <Reveal as="div" delay={cascade(2)}>
            <TechnologyAccordion items={items} openId={openId} onOpenChange={setOpenId} flush={ruledButton ? "both" : "top"} />
          </Reveal>
        </div>
        {str(data, "ctaLabel") && str(data, "ctaHref") ? (
          <Reveal as="div" delay={cascade(1)} className={cn(ruledButton && "border-t border-neutral-9 pt-32")}>
            <SectionButton data={data} />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
