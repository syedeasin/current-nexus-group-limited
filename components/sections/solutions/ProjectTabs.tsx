import { getLocale } from "next-intl/server";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ArrowLink from "@/components/ui/ArrowLink";
import RichText from "@/components/ui/RichText";
import SectionHeader from "@/components/sections/shared/SectionHeader";
import type { BlockProps } from "@/components/sections/blocks/types";
import { sectionBg } from "@/components/sections/service-pages/shared";
import TabsPanel, { type TabEntry } from "@/components/sections/solutions/TabsPanel";
import { caseRequirements, sectionCases } from "@/components/sections/solutions/caseStudies";
import { SOLUTION_PADDING } from "@/components/sections/solutions/styles";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/**
 * Heading left, intro right, then pill tabs over a photo panel (Figma 08).
 * With `items` (VPP scenarios) the tabs are the page's own copy; without,
 * they are the newest published Case Studies posts (C&I, Utilities), so
 * nothing here invents a project.
 */
export default async function ProjectTabs({ data, tone }: BlockProps) {
  const own = entries(data.items).filter(([, item]) => str(item, "title"));
  let tabs: TabEntry[];
  if (own.length > 0) {
    tabs = own.map(([id, item]) => ({
      id,
      tab: str(item, "tab") || str(item, "title"),
      title: str(item, "title"),
      image: str(item, "image"),
      imageAlt: str(item, "imageAlt"),
      specs: str(item, "description") ? [{ label: str(data, "specLabel"), value: str(item, "description") }] : [],
      buttonLabel: str(data, "buttonLabel"),
      buttonHref: str(data, "buttonHref"),
    }));
  } else {
    const cases = await sectionCases(await getLocale(), data);
    tabs = cases.map((item) => ({
      id: item.href,
      tab: item.details.location || item.title,
      title: item.title,
      image: item.coverImage,
      imageAlt: "",
      specs: [
        { label: str(data, "requirementsLabel"), value: caseRequirements(item) },
        { label: str(data, "scopeLabel"), value: item.details.products },
      ].filter((spec) => spec.label && spec.value),
      buttonLabel: str(data, "cardLinkLabel"),
      buttonHref: item.href,
    }));
  }
  if (tabs.length === 0) return null;
  const heading = str(data, "heading");

  return (
    <section aria-label={heading} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("flex flex-col gap-32 md:gap-40 lg:gap-56", SOLUTION_PADDING)}>
        <div className="grid gap-20 lg:grid-cols-2 lg:items-end lg:gap-48 xl:gap-80">
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={heading} />
          {str(data, "intro") ? (
            <Reveal as="div" delay={cascade(2)}>
              <RichText text={str(data, "intro")} className="text-[16px] leading-[26px]" />
            </Reveal>
          ) : null}
        </div>
        <Reveal as="div" delay={cascade(3)}>
          <TabsPanel entries={tabs} label={heading} muted={tone === "muted"} />
        </Reveal>
        <ArrowLink href={str(data, "linkHref")} label={str(data, "linkLabel")} />
      </Container>
    </section>
  );
}
