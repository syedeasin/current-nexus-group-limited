import { Fragment } from "react";
import Image from "@/components/ui/Picture";
import { getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Parallax from "@/components/motion/Parallax";
import Heading from "@/components/ui/Heading";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import ProductTabs from "@/components/sections/home/energy-ecosystem/ProductTabs";
import ResponsiveLineBreak from "@/components/sections/home/energy-ecosystem/ResponsiveLineBreak";
import { cascade, PARALLAX_DISTANCE_PX } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";

export default async function EnergyEcosystem() {
  const t = await getTranslations("home.ecosystem");
  const heading = t("heading");
  const headingLines = heading.split("\n");

  // Tabs are fixed (Solar Panels / BESS); each tab's products are an editable
  // list (Dashboard → Pages → Homepage → Manufacturing products).
  const tabs = entries(t.raw("tabs" as never)).map(([tabId, tab]) => ({
    id: tabId,
    label: str(tab, "label"),
    products: entries(tab.products).map(([productId, product]) => ({
      key: productId,
      title: str(product, "title"),
      image: str(product, "image"),
      href: str(product, "href") || "#",
    })),
  }));

  return (
    <section aria-label={heading.replace(/\n/g, " ")} className="relative w-full overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        {/* The backdrop drifts against the page as the section passes, which is
            what separates it from the copy sitting on top. The photo is scaled
            past its frame so the drift can never expose an edge, and the
            section's own overflow-hidden clips the overhang. Desktop pointer
            only — Parallax opts itself out below lg and under reduced motion. */}
        <Parallax distance={PARALLAX_DISTANCE_PX} className="absolute inset-0 scale-[1.08]">
          <Image
            src={t("backgroundImage")}
            alt=""
            fill
            sizes="1600px"
            className="object-cover"
          />
        </Parallax>
        <div className="energy-ecosystem-overlay absolute inset-0" />
      </div>

      {/* Figma Section / Products: 64px top/bottom to 1279px, 80px from 1280. */}
      <Container className="relative flex flex-col items-center py-64 xl:py-80">
        <div className="flex w-full max-w-790 flex-col items-center gap-8">
          <Reveal as="div" delay={cascade(0)}>
            <SectionEyebrow label={t("eyebrow")} tone="light" />
          </Reveal>
          <TextReveal delay={cascade(1)}>
            {/* The heading breaks after "Integrated" from 768px (Figma 768/1024/
                1280+); phones wrap naturally. */}
            <Heading level={2} size="h2" className="text-center text-text-heading">
              {headingLines.map((line, index) => (
                <Fragment key={index}>
                  {index > 0 ? <ResponsiveLineBreak /> : null}
                  {line}
                </Fragment>
              ))}
            </Heading>
          </TextReveal>
        </div>

        <div className="mt-48 w-full">
          <ProductTabs
            tabs={tabs}
            ariaLabel={t("tabsAriaLabel")}
          />
        </div>
      </Container>
    </section>
  );
}
