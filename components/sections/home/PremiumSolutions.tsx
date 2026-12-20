import { Fragment } from "react";
import { getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import { ArrowRight } from "@/components/icons/ArrowRight";
import ResponsiveLineBreak from "@/components/sections/home/energy-ecosystem/ResponsiveLineBreak";
import BrandTabs from "@/components/sections/home/premium-solutions/BrandTabs";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";

export default async function PremiumSolutions() {
  const t = await getTranslations("home.premiumSolutions");
  const heading = t("heading");
  const headingLines = heading.split("\n");

  // Brands and each brand's products are editable lists
  // (Dashboard → Pages → Homepage → Tier 1 brand products).
  const brands = entries(t.raw("brands" as never)).map(([brandId, brand]) => ({
    id: brandId,
    label: str(brand, "label"),
    title: str(brand, "title"),
    products: entries(brand.products).map(([productId, product]) => ({
      key: productId,
      title: str(product, "title"),
      image: str(product, "image"),
      href: str(product, "href") || "#",
    })),
  }));

  return (
    <section aria-label={heading.replace(/\n/g, " ")} className="w-full bg-neutral-1">
      {/* Figma Section / Tier 1 brands: 64 top / 80 bottom on phones and
          tablets, 64 / 96 at 1024, 80 / 120 from 1280. */}
      <Container className="flex flex-col pt-64 pb-80 lg:pb-96 xl:pt-80 xl:pb-120">
        {/* Title left, "View all" right (bottom-aligned, 40px apart) from 1024;
            stacked 24px apart below. The button always hugs its label. */}
        <div className="flex w-full flex-col items-start gap-24 lg:flex-row lg:items-end lg:justify-between lg:gap-40">
          <div className="flex max-w-754 flex-col items-start gap-8">
            <Reveal as="div" delay={cascade(0)}>
              <SectionEyebrow label={t("eyebrow")} tone="dark" />
            </Reveal>
            <TextReveal delay={cascade(1)}>
              {/* Breaks after "Solutions" from 768px (Figma); phones wrap naturally. */}
              <Heading level={2} size="h2" className="text-left text-white">
                {headingLines.map((line, index) => (
                  <Fragment key={index}>
                    {index > 0 ? <ResponsiveLineBreak /> : null}
                    {line}
                  </Fragment>
                ))}
              </Heading>
            </TextReveal>
          </div>
          <Reveal as="div" delay={cascade(1)} className="shrink-0">
            <Button href={t("viewAllHref")} size="lg">
              {t("viewAll")}
              <ArrowRight size={BUTTON_ICON_SIZE} />
            </Button>
          </Reveal>
        </div>

        <div className="w-full pt-48">
          <BrandTabs brands={brands} railAriaLabel={t("railAriaLabel")} />
        </div>
      </Container>
    </section>
  );
}
