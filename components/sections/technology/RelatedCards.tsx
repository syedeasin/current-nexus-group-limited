import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ArrowLink from "@/components/ui/ArrowLink";
import RichText, { CAPTION_TEXT } from "@/components/ui/RichText";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { cascade, stagger } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

/** Related products: large product cards side by side (Figma Template B). */
export default function RelatedCards({ data }: { data: MessageTree }) {
  return (
    <section aria-label={str(data, "heading")} className="w-full bg-surface-2">
      <Container className={cn("flex flex-col", SECTION_GAP, SECTION_PADDING)}>
        <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} centered />
        <ul className="grid gap-x-16 gap-y-40 md:grid-cols-2 lg:gap-x-20 xl:gap-x-24">
          {entries(data.cards).map(([id, card], index) => (
            <Reveal key={id} as="li" delay={stagger(index, cascade(1))} className="flex flex-col gap-16">
              <div className="relative aspect-[335/318] w-full overflow-hidden rounded-16 bg-white md:aspect-square lg:aspect-[438/308] xl:aspect-[648/421]">
                <Image
                  src={str(card, "image")}
                  alt={str(card, "imageAlt")}
                  fill
                  sizes="(min-width: 1280px) 648px, (min-width: 768px) 46vw, 90vw"
                  className="object-contain p-12"
                />
              </div>
              <div className="flex flex-col gap-8">
                {str(card, "specs") ? <p className={cn(CAPTION_TEXT, "text-neutral-4")}>{str(card, "specs")}</p> : null}
                <h3 className="text-h5 font-semibold text-neutral-1">{str(card, "title")}</h3>
              </div>
              <RichText text={str(card, "description")} />
              <div className="mt-auto pt-8">
                <ArrowLink href={str(card, "href")} label={str(card, "linkLabel")} fallbackHref={str(card, "fallbackHref") || undefined} />
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
