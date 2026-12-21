import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import RichText, { CAPTION_TEXT } from "@/components/ui/RichText";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { HERO_BODY_DELAY_MS, HERO_CTA_DELAY_MS, HERO_HEADING_DELAY_MS } from "@/lib/motion/timing";
import { str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

/**
 * Banner of the BC / HJT / TOPCon pages (Figma Template B): copy on navy, the
 * module on light grey beside it from 1024 and below it on smaller screens.
 * The header stays white here, so the banner starts under it.
 */
export default function ProductHero({ data }: { data: MessageTree }) {
  const heading = str(data, "heading");
  const image = str(data, "image");

  return (
    <section aria-label={heading} className="relative w-full overflow-hidden bg-neutral-1">
      <Container className="relative pt-48 pb-40 md:pt-64 md:pb-56 lg:pt-72 lg:pb-96 min-[90rem]:pt-80">
        <div className="flex max-w-640 flex-col gap-20 lg:w-[50.9%] xl:w-[48.4%]">
          <div className="flex flex-col gap-8">
            {str(data, "eyebrow") ? (
              <Reveal as="div" delay={0}>
                <p className={cn(CAPTION_TEXT, "text-neutral-8")}>{str(data, "eyebrow")}</p>
              </Reveal>
            ) : null}
            <TextReveal delay={HERO_HEADING_DELAY_MS}>
              <Heading level={1} size="h2" className="text-pretty text-white">
                {heading}
              </Heading>
            </TextReveal>
          </div>
          <Reveal as="div" delay={HERO_BODY_DELAY_MS}>
            <RichText text={str(data, "description")} className="text-neutral-8" />
          </Reveal>
          <Reveal as="div" delay={HERO_CTA_DELAY_MS} className="flex flex-col gap-12 pt-20 min-[481px]:flex-row min-[481px]:flex-wrap">
            {str(data, "primaryLabel") && str(data, "primaryHref") ? (
              <Button href={str(data, "primaryHref")}>
                {str(data, "primaryLabel")}
                <ArrowRight size={BUTTON_ICON_SIZE} />
              </Button>
            ) : null}
            {str(data, "secondaryLabel") && str(data, "secondaryHref") ? (
              <Button href={str(data, "secondaryHref")} variant="outline">
                {str(data, "secondaryLabel")}
              </Button>
            ) : null}
          </Reveal>
        </div>
      </Container>
      {image ? (
        <div className="relative h-400 w-full overflow-hidden bg-surface-2 p-24 md:h-420 md:p-32 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[46.25%] lg:px-40 lg:py-24">
          <Reveal variant="scale" delay={HERO_BODY_DELAY_MS} className="relative size-full">
            {/* Sized by height: the cut-outs have wide empty margins, which may run past the panel. */}
            <div className="absolute inset-y-0 left-1/2 aspect-[3/2] -translate-x-1/2">
              <Image src={image} alt={str(data, "imageAlt")} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
            </div>
          </Reveal>
        </div>
      ) : null}
    </section>
  );
}
