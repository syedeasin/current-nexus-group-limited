import { createElement } from "react";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import RichText, { CAPTION_TEXT } from "@/components/ui/RichText";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import type { BlockProps } from "@/components/sections/blocks/ContentBlocks";
import { cardBg, sectionBg } from "@/components/sections/service-pages/shared";
import { cascade, stagger } from "@/lib/motion/timing";
import { pageIcon } from "@/lib/page-content/icons";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

function IconTile({ icon, className }: { icon: string; className: string }) {
  return (
    <span aria-hidden="true" className={cn("flex size-44 shrink-0 items-center justify-center rounded-12", className)}>
      {createElement(pageIcon(icon), { size: 22, strokeWidth: 1.75 })}
    </span>
  );
}

/** The first card: navy, with the module photo. Beside the others from 1280, across the top below that. */
function FeatureCard({ card, image, imageAlt }: { card: MessageTree; image: string; imageAlt: string }) {
  return (
    <div className="flex h-full flex-col gap-24 rounded-16 bg-neutral-1 p-20 md:flex-row md:items-center md:gap-32 md:p-24 xl:flex-col xl:items-stretch xl:gap-24 xl:p-32">
      {image ? (
        <div className="relative h-250 w-full shrink-0 overflow-hidden rounded-12 md:h-240 md:w-300 xl:h-auto xl:min-h-320 xl:w-full xl:flex-1">
          {/* The square cut-out has wide empty margins; they run past the frame. */}
          <Image src={image} alt={imageAlt} fill sizes="(min-width: 1280px) 520px, 320px" className="object-cover xl:scale-[1.35] xl:object-contain" />
        </div>
      ) : null}
      <div className="flex min-w-0 flex-col gap-12">
        <IconTile icon={str(card, "icon")} className="bg-neutral-2 text-white" />
        <h3 className="text-h5 font-semibold text-white">{str(card, "title")}</h3>
        <RichText text={str(card, "description")} className="text-neutral-8" />
      </div>
    </div>
  );
}

/** What can be customized (Figma Template C, ODM): a navy photo card and four icon cards, with a note under a rule. */
export default function Customization({ data, tone }: BlockProps) {
  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("flex flex-col", SECTION_GAP, SECTION_PADDING)}>
        <div className="flex flex-col items-center gap-16">
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} centered introClassName="max-w-800" />
          {str(data, "caption") ? (
            <Reveal as="div" delay={cascade(3)}>
              <p className={cn(CAPTION_TEXT, "text-center text-neutral-4")}>{str(data, "caption")}</p>
            </Reveal>
          ) : null}
        </div>
        {/* Icon, title and text sit on shared rows, so texts line up when one title wraps. */}
        <ul className="grid gap-16 md:grid-cols-2 lg:gap-20 xl:grid-cols-[minmax(0,440fr)_minmax(0,296fr)_minmax(0,296fr)] xl:gap-24 min-[90rem]:grid-cols-[minmax(0,620fr)_minmax(0,266fr)_minmax(0,266fr)] min-[100rem]:grid-cols-[minmax(0,680fr)_minmax(0,296fr)_minmax(0,296fr)]">
          {entries(data.cards).map(([id, card], index) =>
            index === 0 ? (
              <Reveal key={id} as="li" delay={cascade(1)} className="md:col-span-2 xl:col-span-1 xl:row-span-6">
                <FeatureCard card={card} image={str(data, "image")} imageAlt={str(data, "imageAlt")} />
              </Reveal>
            ) : (
              <Reveal
                key={id}
                as="li"
                delay={stagger(index, cascade(1))}
                className={cn("row-span-3 grid grid-rows-subgrid content-start gap-12 rounded-16 p-20 md:p-24 xl:p-32", cardBg(tone))}
              >
                <IconTile icon={str(card, "icon")} className={cn("text-neutral-1", sectionBg(tone))} />
                <h3 className="text-h5 font-semibold text-neutral-1">{str(card, "title")}</h3>
                <RichText text={str(card, "description")} />
              </Reveal>
            )
          )}
        </ul>
        {str(data, "note") ? (
          <Reveal as="div" delay={cascade(1)} className="border-t border-neutral-9 pt-32">
            <RichText text={str(data, "note")} className={cn(CAPTION_TEXT, "max-w-800 text-neutral-4")} />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
