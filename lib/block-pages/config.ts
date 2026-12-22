/**
 * Pages built from content blocks (client revisions of 4 Nov 2026: Solar Panel
 * Revamping, the Solutions and Renewable Projects overview pages, and the
 * eight Solutions & Projects detail pages). Client-safe plain data: the page
 * renderer, the Dashboard → Pages editor (lib/page-content/registry.ts) and
 * the inquiry action all read it.
 *
 * Copy lives in messages/<locale>.json under `blockPages.<key>.<section id>`,
 * so every word, link and photo is editable in Dashboard → Pages. Each
 * section's `kind` picks the component that draws it.
 */

/** Solutions & Projects menu group (Prisma SolutionMenuGroup) — a plain string so this file stays client-safe. */
export type DetailGroup = "SOLUTIONS" | "RENEWABLE_PROJECTS";

export type BlockKind =
  | "cta"
  | "inquiry"
  | "sectionNav"
  // BC / HJT / TOPCon pages (Figma Template B)
  | "productHero"
  | "formats"
  | "technologyDark"
  | "technologyLight"
  | "technologyPhotos"
  | "applicationCarousel"
  | "applicationList"
  | "applicationRows"
  | "documents"
  | "documentsTall"
  | "centeredFaq"
  | "relatedCards"
  | "relatedCardsTight"
  // ODM / Revamping pages (Figma Template C)
  | "serviceHero"
  | "serviceHeroTall"
  | "options"
  | "optionsRuled"
  | "customization"
  | "timeline"
  | "textPhoto"
  | "checkCards"
  | "processTabs"
  | "markets"
  // Solutions & Projects pages (Figma 08)
  | "splitHeroDark"
  | "splitHeroGlass"
  | "photoHero"
  | "imageCards"
  | "productGrid"
  | "productsOpen"
  | "productsBoxed"
  | "productsBoxedSplit"
  | "cardTimeline"
  | "whyDark"
  | "photoCards"
  | "photoCardsDark"
  | "projectTabs"
  | "projectRows"
  | "projectInquiry"
  | "numberCards"
  | "numberCardsLeft"
  | "iconListSplit"
  | "photoCardsBand"
  | "checklistCard"
  | "sideFaq"
  | "sideFaqDetailed";

export interface BlockSectionDef {
  /** Message key under the page, also the section's anchor id (#inquiry). */
  id: string;
  kind: BlockKind;
  /** Name in the dashboard editor. */
  label: string;
  description?: string;
  /** Fixed background (Figma 08 sets each section's); otherwise white and grey alternate. */
  tone?: "white" | "muted";
}

export interface BlockPageDef {
  key: string;
  label: string;
  /** Dashboard → Pages group. */
  group: string;
  /** Public route of the page (detail pages: the menu link). */
  href: string;
  description: string;
  /**
   * Detail pages under a Solutions & Projects menu group. Their URL is the
   * published page's slug (Dashboard → Solutions & Projects keeps Draft /
   * Published, menu label and order); the slug's first word picks the
   * content, so "residential-solar-solutions" and "residential" both read
   * `blockPages.residential`.
   */
  detail?: { group: DetailGroup; slugWords: string[] };
  sections: BlockSectionDef[];
}

const CTA: BlockSectionDef = { id: "cta", kind: "cta", label: "Bottom call to action" };

/* Solar Panels product pages (client revision 1201, "products pages - solar
   panel"): banner, in-page menu, formats or programme options, technology,
   applications, documents, FAQ, related products and a project inquiry form. */
const SECTION_NAV: BlockSectionDef = {
  id: "nav",
  kind: "sectionNav",
  label: "In-page menu",
  description: "Links to the sections below; each Link points at a section id (#formats, #faq, #inquiry …).",
};
const BOLD_HELP = "Words between **two stars** are shown bold, here and in the other texts of this page.";
const PRODUCT_HERO: BlockSectionDef = { id: "hero", kind: "productHero", label: "Banner", description: BOLD_HELP };
const FORMATS_HELP =
  "“Module drawing” is the small drawing of the format: width x height x cell rows, for example 87x167x22. Leave it empty for no drawing.";
const CENTERED_FAQ: BlockSectionDef = {
  id: "faq",
  kind: "centeredFaq",
  label: "FAQ",
  description: "The intro, the three check points and the inquiry card come from Homepage → FAQ.",
};
const RELATED_CARDS: BlockSectionDef = { id: "related", kind: "relatedCards", label: "Related products and services" };
const productInquiry = (label: string): BlockSectionDef => ({
  id: "inquiry",
  kind: "inquiry",
  label,
  description: "Add, remove, reorder or hide fields. The Email field is always shown and required. Requests arrive in Dashboard → Inquiries.",
});

const SOLAR_PANEL_PAGES: BlockPageDef[] = [
  {
    key: "backContact",
    label: "Back-Contact Solar Modules",
    group: "Manufacturing",
    href: "/manufacturing/solar-panels/bc",
    description: "Manufacturing → Solar Panels → Back-Contact. Sample and quote requests arrive in Dashboard → Inquiries.",
    sections: [
      PRODUCT_HERO,
      SECTION_NAV,
      { id: "formats", kind: "formats", label: "Module formats", description: FORMATS_HELP },
      { id: "technology", kind: "technologyDark", label: "How back-contact cells affect module design" },
      { id: "applications", kind: "applicationCarousel", label: "Applications in Japan and Europe" },
      { id: "documents", kind: "documents", label: "Technical documents and samples" },
      CENTERED_FAQ,
      RELATED_CARDS,
      productInquiry("Sample / project quote form"),
      CTA,
    ],
  },
  {
    key: "hjt",
    label: "HJT Solar Modules",
    group: "Manufacturing",
    href: "/manufacturing/solar-panels/hjt",
    description: "Manufacturing → Solar Panels → HJT. Project review requests arrive in Dashboard → Inquiries.",
    sections: [
      PRODUCT_HERO,
      SECTION_NAV,
      { id: "formats", kind: "formats", label: "Half-cell and multi-cut formats", description: FORMATS_HELP },
      { id: "technology", kind: "technologyLight", label: "How HJT performance fits the site" },
      { id: "applications", kind: "applicationList", label: "Applications in Europe, Japan and Australia" },
      { id: "documents", kind: "documentsTall", label: "Technical documents and quality records" },
      CENTERED_FAQ,
      RELATED_CARDS,
      productInquiry("HJT project review form"),
      CTA,
    ],
  },
  {
    key: "topcon",
    label: "N-Type TOPCon Solar Modules",
    group: "Manufacturing",
    href: "/manufacturing/solar-panels/topcon",
    description: "Manufacturing → Solar Panels → TOPCon. Datasheet and quote requests arrive in Dashboard → Inquiries.",
    sections: [
      PRODUCT_HERO,
      SECTION_NAV,
      { id: "formats", kind: "formats", label: "TOPCon module formats", description: FORMATS_HELP },
      { id: "technology", kind: "technologyPhotos", label: "How TOPCon technology works" },
      { id: "applications", kind: "applicationRows", label: "Applications by market" },
      { id: "documents", kind: "documents", label: "Technical documents and project review" },
      CENTERED_FAQ,
      RELATED_CARDS,
      productInquiry("Datasheet and quote form"),
      CTA,
    ],
  },
  {
    key: "odm",
    label: "ODM & Private Label Solar Modules",
    group: "Manufacturing",
    href: "/manufacturing/solar-panels/odm",
    description: "Manufacturing → Solar Panels → ODM & Private Label. ODM briefs arrive in Dashboard → Inquiries.",
    sections: [
      { id: "hero", kind: "serviceHero", label: "Banner", description: BOLD_HELP },
      SECTION_NAV,
      { id: "programs", kind: "optionsRuled", label: "Solar module programs", description: "The photo follows the open item." },
      { id: "customization", kind: "customization", label: "What can be customized", description: "The first card is the large dark one with the photo." },
      { id: "process", kind: "timeline", label: "How a private-label or ODM project proceeds" },
      { id: "launch", kind: "textPhoto", label: "Launch into your destination market" },
      { id: "vertical", kind: "textPhoto", label: "Vertical solar in practice" },
      CENTERED_FAQ,
      { ...RELATED_CARDS, kind: "relatedCardsTight" },
      productInquiry("ODM brief form"),
      CTA,
    ],
  },
  {
    key: "revamping",
    label: "Solar Panel Revamping",
    group: "Manufacturing",
    href: "/manufacturing/solar-panels/revamping",
    description: "Manufacturing → Solar Panels → Revamping. Plant assessment requests arrive in Dashboard → Inquiries.",
    sections: [
      { id: "hero", kind: "serviceHeroTall", label: "Banner", description: BOLD_HELP },
      SECTION_NAV,
      { id: "services", kind: "options", label: "Revamping services for operating PV plants", description: "The photo follows the open item." },
      { id: "compatibility", kind: "checkCards", label: "What we check before a replacement is specified" },
      { id: "process", kind: "processTabs", label: "How a revamping project proceeds", description: "Tabs on desktop, one card per step on phones and tablets." },
      { id: "markets", kind: "markets", label: "Revamping projects in Europe and Japan" },
      CENTERED_FAQ,
      RELATED_CARDS,
      productInquiry("Plant assessment form"),
      CTA,
    ],
  },
];

const HERO_HELP = "Words between **two stars** are shown bold. “Points” is the numbered list on the right of the banner.";
const CASES_HELP = "The tabs are your newest published Case Studies posts (Dashboard → News → Posts); “Match words” puts matching posts first.";
const DARK_HERO = (label = "Banner"): BlockSectionDef => ({ id: "hero", kind: "splitHeroDark", label, description: HERO_HELP });
const WHY_DARK: BlockSectionDef = { id: "whyChoose", kind: "whyDark", label: "Why choose CNX", description: "The first reason is open; the photo stays beside the list." };
const SIDE_FAQ: BlockSectionDef = { id: "faq", kind: "sideFaq", label: "FAQ", description: "The inquiry card beside the questions comes from Homepage → FAQ." };

export const BLOCK_PAGES: BlockPageDef[] = [
  ...SOLAR_PANEL_PAGES,
  {
    key: "solutionsHub",
    label: "Solutions (overview)",
    group: "Solutions & Projects",
    href: "/solutions-projects/solutions",
    description: "The page that opens from Solutions & Projects → Solutions. The project tabs are your published Case Studies posts.",
    sections: [
      { id: "hero", kind: "serviceHero", label: "Banner", description: BOLD_HELP },
      { id: "solutions", kind: "imageCards", label: "Choose your solution", tone: "muted", description: "More than four cards scroll with arrows." },
      { id: "support", kind: "options", label: "Solutions built around your project requirements", tone: "white" },
      { id: "sourcing", kind: "photoCards", label: "From product selection to supply coordination", tone: "muted" },
      { id: "cases", kind: "projectTabs", label: "Project examples", tone: "white", description: CASES_HELP },
      { id: "process", kind: "timeline", label: "Sourcing process", tone: "muted" },
      CENTERED_FAQ,
      CTA,
    ],
  },
  {
    key: "projectsHub",
    label: "Renewable Projects (overview)",
    group: "Solutions & Projects",
    href: "/solutions-projects/renewable-projects",
    description: "The page that opens from Solutions & Projects → Renewable Projects. The project rows are your published Case Studies posts.",
    sections: [
      { id: "hero", kind: "splitHeroGlass", label: "Banner", description: HERO_HELP },
      { id: "types", kind: "imageCards", label: "Explore projects by type", tone: "muted" },
      { id: "considerations", kind: "cardTimeline", label: "Different projects, different requirements", tone: "muted" },
      { id: "support", kind: "photoCards", label: "PV & BESS sourcing for projects", tone: "white" },
      { id: "cases", kind: "projectRows", label: "Selected projects", tone: "muted", description: "Your newest published Case Studies posts (Dashboard → News → Posts)." },
      {
        id: "inquiry",
        kind: "projectInquiry",
        label: "How to start your project inquiry (checklist + form)",
        tone: "muted",
        description: "The checklist card sits beside a short project form. Requests arrive in Dashboard → Inquiries.",
      },
      CENTERED_FAQ,
      CTA,
    ],
  },
  {
    key: "residential",
    label: "Residential Solar Solutions",
    group: "Solutions & Projects",
    href: "/solutions-projects/solutions/residential",
    description: "Solutions → Residential. Draft / Published, menu label and SEO address stay in Dashboard → Solutions & Projects.",
    detail: { group: "SOLUTIONS", slugWords: ["residential"] },
    sections: [
      { id: "hero", kind: "serviceHero", label: "Banner", description: BOLD_HELP },
      { id: "overview", kind: "options", label: "Solar & battery storage for homes", tone: "muted" },
      { id: "products", kind: "productsOpen", label: "Residential solar products", tone: "white" },
      { id: "challenges", kind: "options", label: "Procurement challenges", tone: "white" },
      { id: "whyChoose", kind: "photoCards", label: "Why choose CNX", tone: "muted" },
      CENTERED_FAQ,
      CTA,
    ],
  },
  {
    key: "commercial",
    label: "Commercial & Industrial Solar Solutions",
    group: "Solutions & Projects",
    href: "/solutions-projects/solutions/commercial-industrial",
    description: "Solutions → C&I. Draft / Published, menu label and SEO address stay in Dashboard → Solutions & Projects.",
    detail: { group: "SOLUTIONS", slugWords: ["commercial", "ci", "c-i"] },
    sections: [
      DARK_HERO(),
      { id: "overview", kind: "imageCards", label: "Solar & storage for C&I facilities", tone: "muted" },
      { id: "products", kind: "productGrid", label: "PV & BESS products", description: "“Specs” is the grey line above the title." },
      { id: "challenges", kind: "cardTimeline", label: "Procurement challenges", tone: "white" },
      WHY_DARK,
      { id: "applications", kind: "projectTabs", label: "Project applications", tone: "white", description: CASES_HELP },
      CENTERED_FAQ,
      CTA,
    ],
  },
  {
    key: "utilities",
    label: "Utility-Scale Solar Solutions",
    group: "Solutions & Projects",
    href: "/solutions-projects/solutions/utilities",
    description: "Solutions → Utilities. Draft / Published, menu label and SEO address stay in Dashboard → Solutions & Projects.",
    detail: { group: "SOLUTIONS", slugWords: ["utilities", "utility"] },
    sections: [
      DARK_HERO(),
      { id: "overview", kind: "imageCards", label: "Module sourcing for utility projects", tone: "muted" },
      { id: "products", kind: "productsBoxed", label: "Solar modules and related products", tone: "muted" },
      { id: "requirements", kind: "cardTimeline", label: "Procurement requirements", tone: "muted" },
      WHY_DARK,
      { id: "projects", kind: "projectTabs", label: "Project examples", tone: "white", description: CASES_HELP },
      CENTERED_FAQ,
      CTA,
    ],
  },
  {
    key: "vpp",
    label: "Virtual Power Plant Solutions",
    group: "Solutions & Projects",
    href: "/solutions-projects/solutions/virtual-power-plant",
    description: "Solutions → Virtual Power Plant. Draft / Published, menu label and SEO address stay in Dashboard → Solutions & Projects.",
    detail: { group: "SOLUTIONS", slugWords: ["virtual", "vpp"] },
    sections: [
      DARK_HERO(),
      { id: "overview", kind: "imageCards", label: "Application overview", tone: "muted" },
      { id: "products", kind: "productsBoxedSplit", label: "PV & BESS products", tone: "muted" },
      { id: "scenarios", kind: "projectTabs", label: "Application scenarios", tone: "white", description: "One tab per scenario; the button is shared." },
      { id: "considerations", kind: "cardTimeline", label: "Key considerations", tone: "muted" },
      WHY_DARK,
      { id: "process", kind: "processTabs", label: "Procurement process", tone: "white", description: "Tabs on desktop, one card per step on phones and tablets." },
      CENTERED_FAQ,
      CTA,
    ],
  },
  {
    key: "supplyChain",
    label: "Supply Chain Financing",
    group: "Solutions & Projects",
    href: "/solutions-projects/solutions/supply-chain-financing",
    description: "Solutions → Supply Chain Financing. Draft / Published, menu label and SEO address stay in Dashboard → Solutions & Projects.",
    detail: { group: "SOLUTIONS", slugWords: ["supply"] },
    sections: [
      { id: "hero", kind: "serviceHero", label: "Banner", description: BOLD_HELP },
      { id: "context", kind: "options", label: "Understanding financing needs", tone: "muted" },
      { id: "scope", kind: "imageCards", label: "Procurement requirements", tone: "white" },
      { id: "challenges", kind: "timeline", label: "Commercial challenges", tone: "white" },
      { id: "support", kind: "photoCardsDark", label: "Coordinating procurement with CNX" },
      CENTERED_FAQ,
      CTA,
    ],
  },
  {
    key: "gridTie",
    label: "Grid-tie Projects",
    group: "Solutions & Projects",
    href: "/solutions-projects/renewable-projects/grid-tie",
    description: "Renewable Projects → Grid-tie. Draft / Published, menu label and SEO address stay in Dashboard → Solutions & Projects.",
    detail: { group: "RENEWABLE_PROJECTS", slugWords: ["grid", "gridtie", "grid-tie", "grid-tied"] },
    sections: [
      { id: "hero", kind: "splitHeroGlass", label: "Banner", description: HERO_HELP },
      { id: "equipment", kind: "imageCards", label: "Equipment sourcing", tone: "muted" },
      WHY_DARK,
      { id: "requirements", kind: "photoCards", label: "Built around your project requirements", tone: "muted" },
      { id: "process", kind: "timeline", label: "Procurement process", tone: "muted" },
      SIDE_FAQ,
      CTA,
    ],
  },
  {
    key: "offGrid",
    label: "Off-grid Projects",
    group: "Solutions & Projects",
    href: "/solutions-projects/renewable-projects/offgrid",
    description: "Renewable Projects → Off-grid. Draft / Published, menu label and SEO address stay in Dashboard → Solutions & Projects.",
    detail: { group: "RENEWABLE_PROJECTS", slugWords: ["offgrid", "off"] },
    sections: [
      { id: "hero", kind: "photoHero", label: "Banner", description: BOLD_HELP },
      { id: "applications", kind: "imageCards", label: "Applications", tone: "muted" },
      { ...WHY_DARK, description: "Each reason's icon is picked from the icon list; the photo stays beside the list." },
      { id: "requirements", kind: "numberCards", label: "What determines the right equipment", tone: "white" },
      SIDE_FAQ,
      CTA,
    ],
  },
  {
    key: "projectFinancing",
    label: "Project Financing",
    group: "Solutions & Projects",
    href: "/solutions-projects/renewable-projects/project-financing",
    description: "Renewable Projects → Project Financing. Draft / Published, menu label and SEO address stay in Dashboard → Solutions & Projects.",
    detail: { group: "RENEWABLE_PROJECTS", slugWords: ["project", "financing"] },
    sections: [
      { id: "hero", kind: "photoHero", label: "Banner", description: BOLD_HELP },
      { id: "lifecycle", kind: "iconListSplit", label: "Financing needs across the project lifecycle", tone: "white" },
      { id: "whyChoose", kind: "photoCardsBand", label: "Why work with CNX" },
      { id: "process", kind: "numberCardsLeft", label: "From project scope to procurement planning", tone: "white" },
      { id: "checklist", kind: "checklistCard", label: "What we need to understand your project", tone: "muted" },
      { ...SIDE_FAQ, kind: "sideFaqDetailed" },
      CTA,
    ],
  },
];

/** Message root of every block page. */
export const BLOCK_PAGES_NAMESPACE = "blockPages";

export function getBlockPage(key: string): BlockPageDef | undefined {
  return BLOCK_PAGES.find((page) => page.key === key);
}

/** The detail page whose content a Solutions & Projects slug reads, by the slug's first word. */
export function blockPageForSlug(group: DetailGroup, slug: string): BlockPageDef | undefined {
  const first = slug.toLowerCase().split("-")[0];
  return BLOCK_PAGES.find(
    (page) => page.detail?.group === group && (page.detail.slugWords.includes(first) || page.detail.slugWords.includes(slug.toLowerCase()))
  );
}

/** Block pages with a form section, and that section's id — the only forms the public inquiry action accepts. */
export function inquirySection(key: string): BlockSectionDef | undefined {
  return getBlockPage(key)?.sections.find((section) => section.kind === "inquiry" || section.kind === "projectInquiry");
}
