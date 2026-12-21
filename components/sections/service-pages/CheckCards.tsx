import { CircleCheck } from "lucide-react";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import { BODY_TEXT, toParagraphs } from "@/components/ui/RichText";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import type { BlockProps } from "@/components/sections/blocks/ContentBlocks";
import { cardBg, sectionBg } from "@/components/sections/service-pages/shared";
import { cascade, stagger } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/** Column spans on a 6-column grid: rows of three, and a short last row that fills the width. */
function cardSpan(index: number, count: number): string {
  const rest = count % 3;
  const last = index >= count - rest;
  const desktop = last && rest === 2 ? "xl:col-span-3" : last && rest === 1 ? "xl:col-span-6" : "xl:col-span-2";
  return cn(count % 2 === 1 && index === count - 1 ? "md:col-span-6" : "md:col-span-3", desktop);
}

/** Compatibility checks (Figma Template C, Revamping): photo cards, each with a short check list. */
export default function CheckCards({ data, tone }: BlockProps) {
  const cards = entries(data.cards);
  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("flex flex-col", SECTION_GAP, SECTION_PADDING)}>
        <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} centered introClassName="max-w-640" />
        <ul className="grid gap-24 md:grid-cols-6">
          {cards.map(([id, card], index) => (
            <Reveal
              key={id}
              as="li"
              delay={stagger(index, cascade(1))}
              className={cn("flex flex-col gap-20 rounded-16 px-12 pt-12 pb-28", cardBg(tone), cardSpan(index, cards.length))}
            >
              {str(card, "image") ? (
                <div className="relative h-180 w-full overflow-hidden rounded-[10px] bg-surface-2 xl:h-220">
                  <Image
                    src={str(card, "image")}
                    alt={str(card, "imageAlt")}
                    fill
                    sizes="(min-width: 1280px) 624px, (min-width: 768px) 616px, 90vw"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <div className="flex flex-col gap-16 px-12">
                <h3 className="text-h5 font-semibold text-neutral-1">{str(card, "title")}</h3>
                <ul className="flex flex-col gap-10">
                  {toParagraphs(str(card, "list")).map((line) => (
                    <li key={line} className={cn(BODY_TEXT, "flex items-start gap-10 text-neutral-3")}>
                      <CircleCheck size={18} strokeWidth={1.75} aria-hidden="true" className="mt-3 shrink-0 text-secondary" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
