"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import Carousel, { type CarouselHandle } from "@/components/ui/Carousel";
import RichText from "@/components/ui/RichText";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { ArrowLeft } from "@/components/icons/ArrowLeft";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { arrowButtonClass } from "@/components/ui/arrowButton";
import { cascade, stagger } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

/** Applications as a card carousel with arrows in the header (Figma Template B, BC page). */
export default function ApplicationCarousel({ data }: { data: MessageTree }) {
  const t = useTranslations("home.applicationScenes");
  const carousel = useRef<CarouselHandle>(null);
  const [scroll, setScroll] = useState({ canScrollPrev: false, canScrollNext: true });
  const heading = str(data, "heading");

  return (
    <section aria-label={heading} className="w-full bg-white">
      <Container className={cn("flex flex-col", SECTION_GAP, SECTION_PADDING)}>
        <div className="flex flex-col gap-24 md:flex-row md:items-end md:justify-between md:gap-32">
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={heading} intro={str(data, "intro")} />
          <Reveal as="div" delay={cascade(2)} className="flex shrink-0 items-center gap-12">
            <button
              type="button"
              aria-label={t("previous")}
              aria-disabled={!scroll.canScrollPrev}
              onClick={() => scroll.canScrollPrev && carousel.current?.scrollPrev()}
              className={arrowButtonClass(scroll.canScrollPrev, "border border-neutral-9")}
            >
              <ArrowLeft size={24} />
            </button>
            <button
              type="button"
              aria-label={t("next")}
              aria-disabled={!scroll.canScrollNext}
              onClick={() => scroll.canScrollNext && carousel.current?.scrollNext()}
              className={arrowButtonClass(scroll.canScrollNext, "border border-neutral-9")}
            >
              <ArrowRight size={24} />
            </button>
          </Reveal>
        </div>
        <Carousel ref={carousel} ariaLabel={heading} progressVariant="none" rowClassName="gap-16! pb-0! lg:gap-20! xl:gap-24!" onScrollStateChange={setScroll}>
          {entries(data.rows).map(([id, row], index) => (
            <Reveal
              key={id}
              as="article"
              delay={stagger(index, cascade(1))}
              className="flex w-full shrink-0 snap-start flex-col gap-16 md:w-[calc((100%-16px)/2)] lg:w-[calc((100%-20px)/2)] xl:w-[calc((100%-48px)/3)]"
            >
              <div className="relative aspect-[424/300] w-full overflow-hidden rounded-16 bg-surface-2">
                <Image
                  src={str(row, "image")}
                  alt={str(row, "imageAlt")}
                  fill
                  draggable={false}
                  sizes="(min-width: 1280px) 424px, (min-width: 768px) 46vw, 90vw"
                  className="object-cover"
                />
              </div>
              <h3 className="text-h4 font-semibold text-pretty text-neutral-1">{str(row, "title")}</h3>
              <RichText text={str(row, "description")} />
            </Reveal>
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
