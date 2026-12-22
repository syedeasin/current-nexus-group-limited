import { Fragment } from "react";
import { getMessages } from "next-intl/server";
import CtaBand from "@/components/sections/shared/CtaBand";
import BlockInquiryForm from "@/components/sections/blocks/BlockInquiryForm";
import type { BlockProps, BlockTone } from "@/components/sections/blocks/types";
import SectionNav from "@/components/sections/blocks/SectionNav";
import CheckCards from "@/components/sections/service-pages/CheckCards";
import Customization from "@/components/sections/service-pages/Customization";
import Markets from "@/components/sections/service-pages/Markets";
import OptionsAccordion from "@/components/sections/service-pages/OptionsAccordion";
import ProcessTabs from "@/components/sections/service-pages/ProcessTabs";
import ServiceHero from "@/components/sections/service-pages/ServiceHero";
import TextPhoto from "@/components/sections/service-pages/TextPhoto";
import Timeline from "@/components/sections/service-pages/Timeline";
import CardTimeline from "@/components/sections/solutions/CardTimeline";
import { ChecklistCard, IconListSplit, PhotoCardsBand } from "@/components/sections/solutions/FinancingBlocks";
import ImageCards from "@/components/sections/solutions/ImageCards";
import NumberCards from "@/components/sections/solutions/NumberCards";
import PhotoCards from "@/components/sections/solutions/PhotoCards";
import ProductCards from "@/components/sections/solutions/ProductCards";
import ProjectRows from "@/components/sections/solutions/ProjectRows";
import ProjectTabs from "@/components/sections/solutions/ProjectTabs";
import SideFaq from "@/components/sections/solutions/SideFaq";
import SplitHero from "@/components/sections/solutions/SplitHero";
import WhyDark from "@/components/sections/solutions/WhyDark";
import ApplicationCarousel from "@/components/sections/technology/ApplicationCarousel";
import ApplicationList from "@/components/sections/technology/ApplicationList";
import ApplicationRows from "@/components/sections/technology/ApplicationRows";
import CenteredFaq from "@/components/sections/technology/CenteredFaq";
import Documents from "@/components/sections/technology/Documents";
import Formats from "@/components/sections/technology/Formats";
import ProductHero from "@/components/sections/technology/ProductHero";
import RelatedCards from "@/components/sections/technology/RelatedCards";
import { TechnologyPhotos, TechnologySplit } from "@/components/sections/technology/Technology";
import { BLOCK_PAGES_NAMESPACE, getBlockPage, type BlockKind, type BlockSectionDef } from "@/lib/block-pages/config";
import { bool, entries, str } from "@/lib/page-content/read";
import { getAt, isTree, type MessageTree } from "@/lib/page-content/tree";

const TONED: Partial<Record<BlockKind, (props: BlockProps) => React.ReactNode | Promise<React.ReactNode>>> = {
  // ODM and Revamping pages (Figma Template C)
  options: OptionsAccordion,
  optionsRuled: (props) => <OptionsAccordion {...props} ruledButton />,
  customization: Customization,
  timeline: Timeline,
  textPhoto: TextPhoto,
  checkCards: CheckCards,
  processTabs: ProcessTabs,
  markets: Markets,
  // Solutions & Projects pages (Figma 08)
  imageCards: ImageCards,
  productsOpen: (props) => <ProductCards {...props} variant="open" />,
  productsBoxed: (props) => <ProductCards {...props} variant="boxed" />,
  productsBoxedSplit: (props) => <ProductCards {...props} variant="boxed" split />,
  cardTimeline: CardTimeline,
  photoCards: PhotoCards,
  projectTabs: ProjectTabs,
  projectRows: ProjectRows,
  numberCards: NumberCards,
  numberCardsLeft: (props) => <NumberCards {...props} left />,
  iconListSplit: IconListSplit,
  checklistCard: ChecklistCard,
};

/** Sections of the solar panel product pages (Figma Templates B and C) that draw their own background. */
const TECHNOLOGY: Partial<Record<BlockKind, (data: MessageTree) => React.ReactNode>> = {
  productHero: (data) => <ProductHero data={data} />,
  serviceHero: (data) => <ServiceHero data={data} />,
  serviceHeroTall: (data) => <ServiceHero data={data} tall />,
  formats: (data) => <Formats data={data} />,
  technologyDark: (data) => <TechnologySplit data={data} dark />,
  technologyLight: (data) => <TechnologySplit data={data} dark={false} />,
  technologyPhotos: (data) => <TechnologyPhotos data={data} />,
  applicationCarousel: (data) => <ApplicationCarousel data={data} />,
  applicationList: (data) => <ApplicationList data={data} />,
  applicationRows: (data) => <ApplicationRows data={data} />,
  documents: (data) => <Documents data={data} />,
  documentsTall: (data) => <Documents data={data} tall />,
  centeredFaq: (data) => <CenteredFaq data={data} />,
  relatedCards: (data) => <RelatedCards data={data} />,
  relatedCardsTight: (data) => <RelatedCards data={data} tightTop />,
  productGrid: (data) => <RelatedCards data={data} />,
  // Solutions & Projects pages (Figma 08)
  splitHeroDark: (data) => <SplitHero data={data} variant="dark" />,
  splitHeroGlass: (data) => <SplitHero data={data} variant="glass" />,
  photoHero: (data) => <SplitHero data={data} variant="photo" />,
  whyDark: (data) => <WhyDark data={data} />,
  photoCardsDark: (data) => <PhotoCards data={data} tone="dark" />,
  photoCardsBand: (data) => <PhotoCardsBand data={data} />,
  sideFaq: (data) => <SideFaq data={data} />,
  sideFaqDetailed: (data) => <SideFaq data={data} detailed />,
};

/** Kinds that need no anchor wrapper: the banner, the sticky menu (a wrapper would end its sticky run) and the form (sets its own id). */
const ANCHORLESS = new Set<BlockKind>(["productHero", "serviceHero", "serviceHeroTall", "splitHeroDark", "splitHeroGlass", "photoHero", "sectionNav", "inquiry", "projectInquiry"]);

/** Kinds that draw their own fixed background, so the white / grey rhythm skips them. */
const OWN_BACKGROUND = new Set<BlockKind>(["cta", "sectionNav", ...(Object.keys(TECHNOLOGY) as BlockKind[])]);

/** The in-page menu under the banner (`links`: label + #anchor). */
function SectionMenu({ data }: { data: MessageTree }) {
  const links = entries(data.links)
    .map(([id, link]) => ({ id, label: str(link, "label"), href: str(link, "href") }))
    .filter((link) => link.label && link.href);
  if (links.length === 0) return null;
  return <SectionNav label={str(data, "label") || "On this page"} links={links} />;
}

function renderSection(pageKey: string, section: BlockSectionDef, data: MessageTree, tone: BlockTone) {
  switch (section.kind) {
    case "sectionNav":
      return <SectionMenu data={data} />;
    case "inquiry":
    case "projectInquiry":
      return (
        <BlockInquiryForm
          pageKey={pageKey}
          sectionId={section.id}
          data={data}
          tone={tone === "white" ? "white" : "muted"}
          layout={section.kind === "projectInquiry" ? "project" : "split"}
        />
      );
    case "cta": {
      const secondaryLabel = str(data, "secondaryLabel");
      const secondaryHref = str(data, "secondaryHref");
      return (
        <CtaBand
          heading={str(data, "heading")}
          subtext={str(data, "subtext") || undefined}
          primaryCta={{ label: str(data, "primaryLabel"), href: str(data, "primaryHref") }}
          secondaryCta={secondaryLabel && secondaryHref ? { label: secondaryLabel, href: secondaryHref } : null}
          image={str(data, "image") ? { src: str(data, "image"), alt: "" } : undefined}
        />
      );
    }
    default: {
      const technology = TECHNOLOGY[section.kind];
      if (technology) return technology(data);
      const Block = TONED[section.kind];
      return Block ? <Block data={data} tone={tone} /> : null;
    }
  }
}

/**
 * Draws a content-block page (lib/block-pages/config.ts) from its copy in
 * the merged messages (Dashboard → Pages). Light sections (the form too)
 * alternate white and grey unless the section fixes its tone (Figma 08);
 * banners, dark bands and the bottom CTA draw their own. A section with
 * "hideSection" on is skipped.
 */
export default async function BlockPage({ pageKey }: { pageKey: string }) {
  const page = getBlockPage(pageKey);
  if (!page) return null;
  const tree = getAt(await getMessages(), `${BLOCK_PAGES_NAMESPACE}.${page.key}`);
  if (!isTree(tree)) return null;

  const visible: { section: BlockSectionDef; data: MessageTree; tone: BlockTone }[] = [];
  let previous: BlockTone | "none" = "none";
  for (const section of page.sections) {
    const data = tree[section.id];
    if (!isTree(data) || bool(data, "hideSection")) continue;
    let tone: BlockTone = "white";
    if (OWN_BACKGROUND.has(section.kind)) {
      previous = "none";
    } else {
      tone = section.tone ?? (previous === "white" ? "muted" : "white");
      previous = tone;
    }
    visible.push({ section, data, tone });
  }

  return (
    <>
      {/* Each section answers to its id as an anchor (#formats, #faq …) for the
          banner buttons and the in-page menu; the form sets its own. */}
      {visible.map(({ section, data, tone }) =>
        ANCHORLESS.has(section.kind) ? (
          <Fragment key={section.id}>{renderSection(page.key, section, data, tone)}</Fragment>
        ) : (
          <div key={section.id} id={section.id} className="scroll-mt-[72px] focus:outline-none">
            {renderSection(page.key, section, data, tone)}
          </div>
        )
      )}
    </>
  );
}
