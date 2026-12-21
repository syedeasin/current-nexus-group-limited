import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { BODY_TEXT } from "@/components/ui/RichText";
import { HERO_HEADER_OFFSET } from "@/src/layout/headerOffset";
import { HERO_BODY_DELAY_MS, HERO_CTA_DELAY_MS, HERO_HEADING_DELAY_MS } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

interface BrandHeroProps {
  eyebrow: string;
  heading: string;
  body: string;
  backgroundImage: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Desktop: the photo starts below a dark header band (brands collection page). */
  headerBand?: boolean;
}

/**
 * Banner of the Tier 1 brand pages and the brands collection page (Figma part
 * 05): 700px on phones, 600 / 560 / 640 / 660 / 680 upwards, header included,
 * with the copy pinned to the bottom.
 */
export default function BrandHero({ eyebrow, heading, body, backgroundImage, primary, secondary, headerBand = false }: BrandHeroProps) {
  return (
    <section
      aria-label={heading}
      data-hero-sentinel
      className={cn(
        "relative flex min-h-700 w-full flex-col justify-end overflow-hidden bg-neutral-1 md:min-h-600 lg:min-h-560 xl:min-h-640 min-[90rem]:min-h-660 min-[100rem]:min-h-680",
        HERO_HEADER_OFFSET
      )}
    >
      {backgroundImage ? (
        <Image
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className={cn("object-cover object-[83%_center] md:object-[76%_center] lg:object-center", headerBand && "xl:translate-y-72")}
        />
      ) : null}
      {/* Phones and tablets: one fade down the photo. Desktop: dark from the bottom left, plus a header fade. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,13,27,0.35)_0%,rgba(10,13,27,0.3)_20%,rgba(10,13,27,0.86)_45%,rgba(10,13,27,0.96)_100%)] md:bg-[linear-gradient(180deg,rgba(10,13,27,0.35)_0%,rgba(10,13,27,0.25)_30%,rgba(10,13,27,0.88)_62%,rgba(10,13,27,0.96)_100%)] lg:bg-[linear-gradient(71deg,rgba(10,13,27,0.98)_0%,rgba(10,13,27,0.95)_15%,rgba(10,13,27,0.88)_30%,rgba(10,13,27,0.78)_42%,rgba(10,13,27,0.64)_52%,rgba(10,13,27,0.46)_62%,rgba(10,13,27,0.28)_72%,rgba(10,13,27,0.14)_82%,rgba(10,13,27,0.05)_92%,rgba(10,13,27,0)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(10,13,27,0.72)_0%,rgba(10,13,27,0.5)_12%,rgba(10,13,27,0.22)_25%,rgba(10,13,27,0)_38%)] lg:block"
      />

      {headerBand ? (
        <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(180deg,#0a0d1b_10%,rgba(10,13,27,0)_32%)] lg:block" />
      ) : null}

      <Container className="relative z-10 pt-120 pb-64 xl:pt-168 xl:pb-80">
        <div className="flex flex-col gap-20">
          <Reveal as="div" delay={0}>
            <SectionEyebrow label={eyebrow} tone="dark" />
          </Reveal>
          <TextReveal delay={HERO_HEADING_DELAY_MS}>
            <Heading level={1} size="h2" className="max-w-640 text-pretty text-white lg:max-w-680 xl:max-w-820">
              {heading}
            </Heading>
          </TextReveal>
          {body ? (
            <Reveal as="div" delay={HERO_BODY_DELAY_MS}>
              <p className={cn(BODY_TEXT, "max-w-520 text-pretty text-white/90 md:text-[18px] md:leading-[28px] lg:max-w-460 xl:max-w-640")}>{body}</p>
            </Reveal>
          ) : null}
          <Reveal as="div" delay={HERO_CTA_DELAY_MS} className="flex flex-col gap-12 pt-20 min-[481px]:flex-row min-[481px]:flex-wrap">
            <Button href={primary.href} className="px-20 whitespace-nowrap min-[481px]:px-24">
              {primary.label}
              <ArrowRight size={BUTTON_ICON_SIZE} />
            </Button>
            {secondary?.label ? (
              <Button href={secondary.href} variant="outline" className="px-20 whitespace-nowrap min-[481px]:px-24">
                {secondary.label}
              </Button>
            ) : null}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
