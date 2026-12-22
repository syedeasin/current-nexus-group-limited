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
 * Banner of the ODM and Revamping pages (Figma Template C): the H1 across the
 * top, lead and copy in two columns from 1024, then a wide rounded photo
 * (`tall` on Revamping). The header stays white here, so it starts under it.
 */
export default function ServiceHero({ data, tall = false }: { data: MessageTree; tall?: boolean }) {
  const heading = str(data, "heading");
  const image = str(data, "image");

  return (
    <section aria-label={heading} className="w-full bg-white">
      <Container className="flex flex-col gap-28 pt-32 pb-56 md:gap-40 md:pt-48 md:pb-80 lg:pt-56 min-[90rem]:pt-64">
        <div className="flex flex-col gap-8">
          {str(data, "eyebrow") ? (
            <Reveal as="div" delay={0}>
              <p className={cn(CAPTION_TEXT, "text-neutral-3")}>{str(data, "eyebrow")}</p>
            </Reveal>
          ) : null}
          <TextReveal delay={HERO_HEADING_DELAY_MS}>
            <Heading
              level={1}
              size="h2"
              className="text-pretty text-neutral-1 xl:whitespace-pre-line min-[90rem]:text-[56px] min-[90rem]:leading-[64px] min-[90rem]:tracking-[-3px] min-[100rem]:text-[64px] min-[100rem]:leading-[72px]"
            >
              {heading}
            </Heading>
          </TextReveal>
        </div>
        <div className="grid gap-20 md:gap-24 lg:grid-cols-[minmax(0,400fr)_minmax(0,448fr)] lg:gap-48 xl:grid-cols-[minmax(0,440fr)_minmax(0,576fr)] xl:gap-64 min-[90rem]:grid-cols-[minmax(0,500fr)_minmax(0,620fr)] min-[90rem]:gap-80 min-[100rem]:grid-cols-[minmax(0,560fr)_minmax(0,680fr)]">
          <Reveal as="div" delay={HERO_BODY_DELAY_MS}>
            <p className="text-pretty text-[18px] font-semibold leading-[26px] tracking-[-0.3px] text-neutral-1 md:leading-[28px] xl:text-[20px] xl:leading-[30px]">
              {str(data, "lead")}
            </p>
          </Reveal>
          <div className="flex flex-col gap-24">
            <Reveal as="div" delay={HERO_BODY_DELAY_MS}>
              <RichText text={str(data, "description")} />
            </Reveal>
            <Reveal as="div" delay={HERO_CTA_DELAY_MS} className="flex flex-col gap-12 pt-16 min-[481px]:flex-row min-[481px]:flex-wrap lg:pt-32">
              {str(data, "primaryLabel") && str(data, "primaryHref") ? (
                <Button href={str(data, "primaryHref")}>
                  {str(data, "primaryLabel")}
                  <ArrowRight size={BUTTON_ICON_SIZE} />
                </Button>
              ) : null}
              {str(data, "secondaryLabel") && str(data, "secondaryHref") ? (
                <Button href={str(data, "secondaryHref")} variant="light" className="border-[1.5px]">
                  {str(data, "secondaryLabel")}
                </Button>
              ) : null}
            </Reveal>
          </div>
        </div>
        {image ? (
          <Reveal
            variant="scale"
            delay={HERO_BODY_DELAY_MS}
            className={cn(
              "relative w-full overflow-hidden rounded-16 bg-surface-2 md:rounded-24",
              tall ? "h-260 md:h-400 xl:h-460 min-[90rem]:h-510 min-[100rem]:h-560" : "h-220 md:h-300 lg:h-240 xl:h-280 min-[90rem]:h-310 min-[100rem]:h-340"
            )}
          >
            <Image src={image} alt={str(data, "imageAlt")} fill priority sizes="(min-width: 1600px) 1320px, 92vw" className="object-cover" />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
