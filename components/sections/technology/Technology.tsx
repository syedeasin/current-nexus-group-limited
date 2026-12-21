"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ArrowLink from "@/components/ui/ArrowLink";
import RichText from "@/components/ui/RichText";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import PhotoStack from "@/components/sections/technology/PhotoStack";
import TechnologyAccordion from "@/components/sections/technology/TechnologyAccordion";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

/** A section's accordion items, each with the photo it shows. */
export function readAccordionItems(data: MessageTree) {
  return entries(data.items).map(([id, item]) => ({
    id,
    title: str(item, "title"),
    description: str(item, "description"),
    image: str(item, "image"),
    imageAlt: str(item, "imageAlt"),
  }));
}

/**
 * The accordion items and which one is open. Until the reader picks one, the
 * first is open on desktop and all are closed on phones and tablets (Figma).
 */
function useItems(data: MessageTree) {
  const items = readAccordionItems(data);
  const isCompact = useMediaQuery("(max-width: 1023px)");
  const [picked, setPicked] = useState<string | null | undefined>(undefined);
  const openId = picked === undefined ? (isCompact ? null : (items[0]?.id ?? null)) : picked;
  return { items, openId, onOpenChange: setPicked };
}

function SourceLink({ data, dark }: { data: MessageTree; dark: boolean }) {
  return <ArrowLink href={str(data, "linkHref")} label={str(data, "linkLabel")} tone={dark ? "dark" : "light"} className="lg:mt-24" />;
}

/** Heading and copy beside an accordion: navy and numbered on BC, light grey on HJT (Figma Template B). */
export function TechnologySplit({ data, dark }: { data: MessageTree; dark: boolean }) {
  const { items, ...open } = useItems(data);
  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", dark ? "bg-neutral-1" : "bg-surface-2")}>
      <Container className={cn("grid gap-32 md:gap-40 lg:grid-cols-2 lg:items-start lg:gap-48 xl:gap-80", SECTION_PADDING)}>
        <div className="flex flex-col gap-16">
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} dark={dark} />
          <SourceLink data={data} dark={dark} />
        </div>
        <Reveal as="div" delay={cascade(2)}>
          <TechnologyAccordion items={items} dark={dark} numbered={dark} {...open} />
        </Reveal>
      </Container>
    </section>
  );
}

/** TOPCon: heading and copy on top, then a photo that follows the open accordion item (Figma Template B). */
export function TechnologyPhotos({ data }: { data: MessageTree }) {
  const { items, ...open } = useItems(data);
  const columns = "lg:grid lg:grid-cols-[minmax(0,521fr)_minmax(0,719fr)] lg:items-start lg:gap-48 xl:gap-80";
  return (
    <section aria-label={str(data, "heading")} className="w-full bg-neutral-1">
      <Container className={cn("flex flex-col", SECTION_GAP, "lg:gap-48", SECTION_PADDING)}>
        <div className={cn("flex flex-col gap-20", columns)}>
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} dark />
          <Reveal as="div" delay={cascade(2)} className="flex flex-col gap-16">
            <RichText text={str(data, "intro")} className="text-neutral-8" />
            <SourceLink data={data} dark />
          </Reveal>
        </div>
        <div className={cn("flex flex-col gap-32 md:gap-40", columns)}>
          <Reveal variant="scale" delay={cascade(1)}>
            <PhotoStack
              photos={items.map((item) => ({ id: item.id, src: item.image, alt: item.imageAlt }))}
              activeId={open.openId}
              sizes="(min-width: 1280px) 521px, (min-width: 1024px) 36vw, 90vw"
              className="aspect-[335/385] md:aspect-square lg:aspect-[4/5]"
            />
          </Reveal>
          <Reveal as="div" delay={cascade(2)}>
            <TechnologyAccordion items={items} dark numbered {...open} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
