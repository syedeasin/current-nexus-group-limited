import { getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import AboutHeader, { ABOUT_COLUMN } from "@/components/sections/about/why-choose-cnx/AboutHeader";
import AdvantageExplorer from "@/components/sections/about/why-choose-cnx/AdvantageExplorer";
import { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/** About Us → "Why choose us": the client's six advantages beside a photo. */
export default async function CompetitiveAdvantage() {
  const t = await getTranslations("about.whyChooseCnx.competitiveAdvantage");
  const items = entries(t.raw("items" as never)).map(([id, item]) => ({
    id,
    icon: str(item, "icon"),
    title: str(item, "title"),
    body: str(item, "body"),
    cta: str(item, "cta"),
    ctaHref: str(item, "ctaHref"),
    image: str(item, "image"),
    imageAlt: str(item, "imageAlt"),
    badge: str(item, "badge"),
  }));

  return (
    <section aria-label={t("heading").replace(/\n/g, " ")} className="w-full bg-white">
      <Container className={SECTION_PADDING}>
        <div className={cn("flex flex-col gap-40 md:gap-56 xl:gap-64", ABOUT_COLUMN)}>
          <AboutHeader eyebrow={t("eyebrow")} heading={t("heading")} centered />
          <AdvantageExplorer items={items} />
        </div>
      </Container>
    </section>
  );
}
