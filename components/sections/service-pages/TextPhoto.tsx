import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ArrowLink from "@/components/ui/ArrowLink";
import RichText, { CAPTION_TEXT } from "@/components/ui/RichText";
import SectionHeader, { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import type { BlockProps } from "@/components/sections/blocks/ContentBlocks";
import { sectionBg, SectionButton } from "@/components/sections/service-pages/shared";
import { cascade } from "@/lib/motion/timing";
import { str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/** Copy with a button, or a source link and caption, beside a 4:3 photo (Figma Template C, ODM). */
export default function TextPhoto({ data, tone }: BlockProps) {
  const image = str(data, "image");
  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("grid gap-32 md:gap-40 lg:grid-cols-2 lg:items-center lg:gap-48 xl:gap-64 min-[90rem]:gap-80", SECTION_PADDING)}>
        <div className="flex flex-col gap-20">
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} />
          <Reveal as="div" delay={cascade(2)} className="flex flex-col gap-16">
            <RichText text={str(data, "body")} />
            {str(data, "ctaLabel") ? (
              <div className="pt-24">
                <SectionButton data={data} />
              </div>
            ) : null}
            <ArrowLink href={str(data, "linkHref")} label={str(data, "linkLabel")} className="lg:mt-24" />
            {str(data, "caption") ? <p className={cn(CAPTION_TEXT, "text-neutral-4")}>{str(data, "caption")}</p> : null}
          </Reveal>
        </div>
        {image ? (
          <Reveal variant="scale" delay={cascade(2)} className="relative aspect-[4/3] w-full overflow-hidden rounded-16 bg-surface-2">
            <Image src={image} alt={str(data, "imageAlt")} fill sizes="(min-width: 1280px) 830px, (min-width: 1024px) 56vw, 120vw" className="object-cover" />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
