import { getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "@/components/icons/ArrowRight";
import WhyChooseShowcaseExplorer from "@/components/sections/home/why-choose-cnx/WhyChooseShowcaseExplorer";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";

/**
 * Homepage → Why choose us (owner request 31 Oct).
 *
 * Row 1: eyebrow + heading on the left, intro + "Learn more" on the right.
 * Row 2: a photo that follows the selected reason, left of the list from
 * 1024px and above it on phones and tablets (Figma 419:966 … 476:6768).
 * Same content as before: Pages → Homepage → Why choose us.
 */
export default async function WhyChooseShowcase() {
  const t = await getTranslations("home.whyChoose");

  const reasons = entries(t.raw("items" as never)).map(([id, item]) => ({
    key: id,
    icon: str(item, "iconImage"),
    title: str(item, "title"),
    body: str(item, "body"),
    image: str(item, "image"),
  }));

  // Figma sets the heading on two lines: the last two words sit on line 2
  // ("Energy confidently"), everything before them on line 1.
  const headingWords = t("heading").split(" ");
  const headingTail = headingWords.length > 2 ? headingWords.slice(-2).join(" ") : "";
  const headingHead = headingTail ? headingWords.slice(0, -2).join(" ") : t("heading");

  return (
    <section aria-label={t("heading")} className="w-full bg-neutral-1">
      <Container className="flex flex-col gap-48 py-80 lg:py-96 xl:py-120">
        {/* Row 1: same two columns as row 2 from 1024px (gaps 48 / 80 / 120). */}
        <div className="grid gap-24 lg:grid-cols-2 lg:items-end lg:gap-48 xl:gap-80 min-[1440px]:gap-120">
          <div className="flex flex-col gap-8">
            <Reveal as="div" delay={cascade(0)}>
              <SectionEyebrow label={t("eyebrow")} tone="dark" />
            </Reveal>
            <TextReveal delay={cascade(1)}>
              <Heading level={2} size="h2" className="text-[28px] leading-[36px] text-white md:text-h2">
                {headingHead}
                {headingTail && (
                  <>
                    <br />
                    {headingTail}
                  </>
                )}
              </Heading>
            </TextReveal>
          </div>
          <Reveal as="div" delay={cascade(2)} className="flex flex-col items-start gap-24">
            <Text size="p3" className="max-w-[600px] text-neutral-9">
              {t("paragraph")}
            </Text>
            {t("cta") && (
              <div className="pt-16">
                <Link
                  href={t("ctaHref")}
                  className="group inline-flex items-center gap-8 rounded-4 p-4 text-p3 font-semibold text-white underline decoration-secondary decoration-2 underline-offset-8 transition-colors duration-150 hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                >
                  {t("cta")}
                  <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-2 motion-reduce:transition-none" />
                </Link>
              </div>
            )}
          </Reveal>
        </div>

        {/* Row 2 */}
        <Reveal as="div" delay={cascade(3)}>
          <WhyChooseShowcaseExplorer reasons={reasons} fallbackImage={t("image")} imageAlt={t("imageAlt")} />
        </Reveal>
      </Container>
    </section>
  );
}
