import { Fragment } from "react";
import { getMessages } from "next-intl/server";
import CtaBand from "@/components/sections/shared/CtaBand";
import BlockHero from "@/components/sections/blocks/BlockHero";
import BlockFaq from "@/components/sections/blocks/BlockFaq";
import BlockInquiryForm from "@/components/sections/blocks/BlockInquiryForm";
import ProjectCases from "@/components/sections/blocks/ProjectCases";
import {
  Checklist,
  FeatureCards,
  ImageCards,
  ImageRows,
  NumberedList,
  ProductCards,
  Steps,
  type BlockProps,
  type BlockTone,
} from "@/components/sections/blocks/ContentBlocks";
import { Buyers, CaseExample, Comparison, Routes, TrustStrip } from "@/components/sections/blocks/RevampingBlocks";
import SectionNav from "@/components/sections/blocks/SectionNav";
import CheckCards from "@/components/sections/service-pages/CheckCards";
import Customization from "@/components/sections/service-pages/Customization";
import Markets from "@/components/sections/service-pages/Markets";
import OptionsAccordion from "@/components/sections/service-pages/OptionsAccordion";
import ProcessTabs from "@/components/sections/service-pages/ProcessTabs";
import ServiceHero from "@/components/sections/service-pages/ServiceHero";
import TextPhoto from "@/components/sections/service-pages/TextPhoto";
import Timeline from "@/components/sections/service-pages/Timeline";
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
  rows: ImageRows,
  imageCards: ImageCards,
  products: ProductCards,
  list: NumberedList,
  steps: Steps,
  checklist: Checklist,
  cases: ProjectCases,
  faq: BlockFaq,
  routes: Routes,
  comparison: Comparison,
  buyers: Buyers,
  caseExample: CaseExample,
  trust: TrustStrip,
  // ODM and Revamping pages (Figma Template C)
  options: OptionsAccordion,
  optionsRuled: (props) => <OptionsAccordion {...props} ruledButton />,
  customization: Customization,
  timeline: Timeline,
  textPhoto: TextPhoto,
  checkCards: CheckCards,
  processTabs: ProcessTabs,
  markets: Markets,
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
};

/** Kinds that need no anchor wrapper: the banner, the sticky menu (a wrapper would end its sticky run) and the form (sets its own id). */
const ANCHORLESS = new Set<BlockKind>(["hero", "productHero", "serviceHero", "serviceHeroTall", "sectionNav", "inquiry"]);

/** Kinds that draw their own fixed background, so the white / grey rhythm skips them. */
const OWN_BACKGROUND = new Set<BlockKind>(["hero", "cta", "features", "sectionNav", ...(Object.keys(TECHNOLOGY) as BlockKind[])]);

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
    case "hero":
      return <BlockHero data={data} />;
    case "sectionNav":
      return <SectionMenu data={data} />;
    case "features":
      return <FeatureCards data={data} tone="dark" />;
    case "inquiry":
      return <BlockInquiryForm pageKey={pageKey} sectionId={section.id} data={data} tone={tone === "white" ? "white" : "muted"} />;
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
 * alternate white and grey; "Why choose" bands are always dark, and the
 * banner and bottom CTA keep their photos. A section with "hideSection" on is
 * skipped.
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
      previous = section.kind === "features" ? "dark" : "none";
    } else {
      tone = previous === "white" ? "muted" : "white";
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
