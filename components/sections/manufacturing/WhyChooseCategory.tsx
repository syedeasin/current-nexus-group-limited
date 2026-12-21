import Image from "@/components/ui/Picture";
import { getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import RichText from "@/components/ui/RichText";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { ArrowRight } from "@/components/icons/ArrowRight";
import type { ProductCategory } from "@/lib/data/manufacturing";
import { cascade, stagger } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/**
 * "Why choose CNX?" on the collection pages (Figma Template A): copy and
 * buttons beside a photo, then the numbered feature cards two by two. "Show on
 * the website" switches it off; the BESS one ships hidden.
 */
export default async function WhyChooseCategory({ category }: { category: ProductCategory }) {
  const t = await getTranslations(`${category.namespace}.whyChoose`);
  if (t("show") !== "true") return null;
  const features = entries(t.raw("features" as never));
  const image = t("image");

  return (
    <section aria-label={t("heading")} className="w-full bg-surface-2">
      <Container className={cn("flex flex-col", SECTION_GAP, SECTION_PADDING)}>
        <div className="flex flex-col gap-32 md:gap-40 lg:flex-row lg:justify-between lg:gap-48 xl:gap-80">
          <div className="flex min-w-0 flex-1 flex-col gap-24">
            <SectionHeader eyebrow={t("eyebrow")} heading={t("heading")} intro={t("intro")} />
            <Reveal as="div" delay={cascade(3)} className="flex flex-col gap-12 pt-16 min-[481px]:flex-row min-[481px]:flex-wrap">
              {t("primaryCta") ? (
                <Button href={t("primaryCtaHref")}>
                  {t("primaryCta")}
                  <ArrowRight size={BUTTON_ICON_SIZE} />
                </Button>
              ) : null}
              {t("secondaryCta") ? (
                <Button href={t("secondaryCtaHref")} variant="light">
                  {t("secondaryCta")}
                  <ArrowRight size={BUTTON_ICON_SIZE} />
                </Button>
              ) : null}
            </Reveal>
          </div>
          {image ? (
            <Reveal
              variant="scale"
              delay={cascade(2)}
              className="relative aspect-[335/302] w-full shrink-0 self-start overflow-hidden rounded-16 lg:w-[28%] xl:w-[32.2%]"
            >
              <Image src={image} alt="" aria-hidden="true" fill sizes="(min-width: 1280px) 424px, (min-width: 1024px) 256px, 90vw" className="object-cover" />
            </Reveal>
          ) : null}
        </div>

        <ul className="grid gap-16 md:grid-cols-2 lg:gap-20 xl:gap-24">
          {features.map(([id, feature], index) => (
            <Reveal key={id} as="li" delay={stagger(index, cascade(1))} className="flex flex-col gap-12 rounded-16 bg-white p-24 lg:p-32">
              <div className="flex flex-col gap-8">
                <span aria-hidden="true" className="text-h4 font-semibold tabular-nums text-neutral-4">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-h4 font-semibold text-neutral-1">{str(feature, "title")}</h3>
              </div>
              <RichText text={str(feature, "description")} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
