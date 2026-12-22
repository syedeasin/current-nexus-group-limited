import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ArrowLink from "@/components/ui/ArrowLink";
import RichText from "@/components/ui/RichText";
import SectionHeader from "@/components/sections/shared/SectionHeader";
import type { BlockProps } from "@/components/sections/blocks/types";
import { sectionBg } from "@/components/sections/service-pages/shared";
import CardCarousel from "@/components/sections/solutions/CardCarousel";
import { SOLUTION_PADDING } from "@/components/sections/solutions/styles";
import { CARD_IMAGE_ZOOM } from "@/lib/motion/interactions";
import { cascade, stagger } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

function Card({ item, wide, pair = false }: { item: MessageTree; wide: boolean; pair?: boolean }) {
  return (
    <div className="group flex h-full flex-col gap-16 md:gap-20">
      <div className={cn("relative w-full overflow-hidden rounded-16 bg-neutral-10", pair ? "aspect-[648/458]" : wide ? "aspect-[424/300]" : "aspect-[312/221]")}>
        <Image
          src={str(item, "image")}
          alt={str(item, "imageAlt")}
          fill
          draggable={false}
          sizes={pair ? "(min-width: 1280px) 648px, (min-width: 768px) 46vw, 90vw" : wide ? "(min-width: 1280px) 424px, (min-width: 768px) 46vw, 90vw" : "(min-width: 1280px) 312px, (min-width: 768px) 46vw, 90vw"}
          className={cn("object-cover", CARD_IMAGE_ZOOM)}
        />
      </div>
      <div className="flex flex-1 flex-col gap-8 md:gap-12">
        <h3
          className={cn(
            "font-semibold text-pretty text-neutral-1",
            wide ? "text-[20px] leading-[28px] tracking-[-0.8px] md:text-[24px] md:leading-[32px] md:tracking-[-1.3px]" : "text-[20px] leading-[28px] tracking-[-0.8px]"
          )}
        >
          {str(item, "title")}
        </h3>
        <RichText text={str(item, "description")} className={wide ? undefined : "text-[14px] leading-[22px]"} />
        {str(item, "linkLabel") ? (
          <div className="mt-auto pt-8">
            <ArrowLink href={str(item, "href")} label={str(item, "linkLabel")} fallbackHref={str(item, "fallbackHref") || undefined} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Photo cards with title and copy (Figma 08 overviews, project types,
 * off-grid applications). Two cards share the row, three sit in a row on
 * desktop, four smaller ones from 1440; more than four scroll with arrows.
 */
export default function ImageCards({ data, tone }: BlockProps) {
  const items = entries(data.items).filter(([, item]) => str(item, "title"));
  const heading = str(data, "heading");
  const carousel = items.length > 4;
  const four = items.length === 4;
  const pair = items.length === 2;

  return (
    <section aria-label={heading} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("flex flex-col gap-32 md:gap-40 xl:gap-48", SOLUTION_PADDING)}>
        <SectionHeader eyebrow={str(data, "eyebrow")} heading={heading} intro={str(data, "intro")} centered introClassName="max-w-760" />
        {carousel ? (
          <CardCarousel label={heading}>
            {items.map(([id, item], index) => (
              <Reveal
                key={id}
                as="article"
                delay={stagger(index, cascade(1))}
                className="w-full shrink-0 snap-start md:w-[calc((100%-16px)/2)] lg:w-[calc((100%-20px)/2)] xl:w-[calc((100%-48px)/3)]"
              >
                <Card item={item} wide />
              </Reveal>
            ))}
          </CardCarousel>
        ) : (
          <ul className={cn("grid gap-x-16 gap-y-40 md:grid-cols-2 lg:gap-x-20 xl:gap-x-24", four ? "min-[90rem]:grid-cols-4" : !pair && "xl:grid-cols-3")}>
            {items.map(([id, item], index) => (
              <Reveal key={id} as="li" delay={stagger(index, cascade(1))}>
                <Card item={item} wide={!four} pair={pair} />
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
