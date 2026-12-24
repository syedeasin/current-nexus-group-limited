/**
 * Header + mega menu data model (docs/HEADER-MEGAMENU-SPEC.md §2).
 *
 * Hrefs and labelKeys reuse `site.config.ts`'s existing `mainNav` routes
 * wherever the meaning already matches — those are the site's real routes.
 * New labelKeys were only added where the mega menu needs Figma-exact text
 * that no existing key carries (product-card labels, expanded labels).
 * See messages/en.json → "nav" for the new keys.
 *
 * Panel shapes follow the client's nav structure table (revision doc, §1-6):
 *  - "flat"   — one list of second-level links, laid out in a horizontal row.
 *               Vertical stacks left the panel mostly empty ("非常空白").
 *  - "brands" — the Tier 1 partners, shown as their logos in a horizontal row.
 *  - "groups" — second-level entries that each own a third level. Hovering a
 *               group swaps the third-level content beside it, so Solutions and
 *               Renewable Projects (and Solar Panels / BESS) no longer share
 *               one undifferentiated list.
 *
 * Product `image`s reuse the manufacturing product photos in
 * /public/images/manufacturing (726x836, matching the 140x160 nav card box).
 * uranusPro/venusPro now use their real G12-0BB Uranus/Venus Pro shots
 * (added alongside the BC product detail page) — no `/products/*` detail
 * routes exist yet though, so those two hrefs remain placeholders.
 *
 * Brand logos reuse /public/images/trustedLogos (the home-page logo ticker
 * assets). `logoWidth` is the native width at `NAV_BRAND_LOGO_HEIGHT`, so the
 * aspect ratio never distorts — same convention as the homepage logo ticker (messages home.trustedLogos.logos).
 */

import type { SolutionMenuGroup, ManufacturingCategory } from "@prisma/client";
import type messages from "@/messages/en.json";
import type { SolutionMenuEntry } from "@/lib/solutions-projects/types";
import type { ManufacturingMenuEntry } from "@/lib/manufacturing/types";
import { isHiddenPath } from "@/config/page-visibility";

export type NavLabelKey = keyof typeof messages.nav;

/** Rendered height of a brand logo in the Tier 1 Brands panel. */
export const NAV_BRAND_LOGO_HEIGHT = 24;

export type NavLink = {
  /** i18n key for static links. Dynamic (DB) links carry a raw `label` instead. */
  labelKey?: NavLabelKey;
  /** Raw, already-localised label — used by DB-driven links that have no i18n key. */
  label?: string;
  href: string;
  /** 72x54 thumbnail shown beside the label in a "groups" panel. */
  image?: string;
};

export type NavProduct = {
  labelKey: NavLabelKey;
  href: string;
  image: string;
};

export type NavBrand = {
  labelKey?: NavLabelKey;
  /** Brand name from Dashboard → Tier 1 Brands. */
  label?: string;
  href: string;
  /** Empty when the brand has no logo yet — the panel shows the name instead. */
  logo: string;
  /** Native width at NAV_BRAND_LOGO_HEIGHT px tall; unknown for uploaded logos (rendered at auto width). */
  logoWidth?: number;
};

/** A second-level entry that owns a third level. */
export type NavGroup = {
  labelKey: NavLabelKey;
  href: string;
  /** Third-level links, revealed when this group is hovered or focused. */
  links?: NavLink[];
  /** Third-level product cards, revealed alongside `links`. */
  products?: NavProduct[];
};

export type NavPanel =
  | { kind: "flat"; items: NavLink[] }
  | { kind: "brands"; items: NavBrand[]; viewAll?: NavLink }
  | { kind: "groups"; groups: NavGroup[] };

export type NavItem = {
  labelKey: NavLabelKey;
  href: string;
  panel: NavPanel;
};

export const NAV_ITEMS: NavItem[] = [
  {
    labelKey: "aboutUs",
    href: "/about/why-choose-cnx",
    panel: {
      kind: "flat",
      items: [
        { labelKey: "technology", href: "/about/technology" },
        { labelKey: "whyChooseCnx", href: "/about/why-choose-cnx" },
        { labelKey: "pvBessBrands", href: "/about/pv-bess-brands" },
      ],
    },
  },
  {
    labelKey: "manufacturing",
    href: "/manufacturing/solar-panels",
    panel: {
      kind: "groups",
      groups: [
        {
          labelKey: "solarPanels",
          href: "/manufacturing/solar-panels",
          links: [
            { labelKey: "backContact", href: "/manufacturing/solar-panels/bc" },
            { labelKey: "hjt", href: "/manufacturing/solar-panels/hjt" },
            { labelKey: "topcon", href: "/manufacturing/solar-panels/topcon" },
            { labelKey: "odmVerticalSolarModules", href: "/manufacturing/solar-panels/odm" },
            { labelKey: "revamping", href: "/manufacturing/solar-panels/revamping" },
          ],
        },
        {
          labelKey: "bess",
          href: "/manufacturing/bess",
          links: [
            { labelKey: "residentialBess", href: "/manufacturing/bess/residential" },
            { labelKey: "bess112", href: "/manufacturing/bess/112kwh" },
            { labelKey: "bess261", href: "/manufacturing/bess/261kwh" },
            { labelKey: "bess488", href: "/manufacturing/bess/488kwh" },
          ],
        },
      ],
    },
  },
  {
    labelKey: "tier1Brands",
    href: "/tier-1-brands",
    // The brand logos are the published pages in Dashboard → Tier 1 Brands,
    // filled in per request by buildNavItems.
    panel: { kind: "brands", items: [], viewAll: { labelKey: "allBrands", href: "/tier-1-brands" } },
  },
  {
    labelKey: "solutionsProjects",
    href: "/solutions-projects/solutions",
    panel: {
      kind: "groups",
      groups: [
        {
          labelKey: "solutions",
          href: "/solutions-projects/solutions",
          links: [
            { labelKey: "residential", href: "/solutions-projects/solutions/residential" },
            { labelKey: "ci", href: "/solutions-projects/solutions/commercial-industrial" },
            { labelKey: "utilities", href: "/solutions-projects/solutions/utilities" },
            { labelKey: "virtualPowerPlant", href: "/solutions-projects/solutions/virtual-power-plant" },
            { labelKey: "supplyChainFinancing", href: "/solutions-projects/solutions/supply-chain-financing" },
          ],
        },
        {
          labelKey: "renewableProjects",
          href: "/solutions-projects/renewable-projects",
          links: [
            { labelKey: "gridTie", href: "/solutions-projects/renewable-projects/grid-tie" },
            { labelKey: "offgrid", href: "/solutions-projects/renewable-projects/offgrid" },
            { labelKey: "projectFinancing", href: "/solutions-projects/renewable-projects/project-financing" },
          ],
        },
      ],
    },
  },
  {
    labelKey: "service",
    href: "/service/downloads",
    panel: {
      kind: "flat",
      items: [
        { labelKey: "downloads", href: "/service/downloads" },
        { labelKey: "globalDistributor", href: "/service/global-distributor" },
        { labelKey: "warranty", href: "/service/warranty" },
        { labelKey: "stockProducts", href: "/service/stock-products" },
      ],
    },
  },
  {
    labelKey: "newsRoom",
    href: "/news",
    // A plain link in the final mega menu design (Figma "03 · Navigation"):
    // the News Room sections are reached from the tabs on /news.
    panel: { kind: "flat", items: [{ labelKey: "news", href: "/news" }] },
  },
];

/**
 * Whether a top-level nav item owns the current route.
 *
 * Matches on the item's section (the first path segment of its href) rather
 * than an exact list of leaf hrefs: every page under a section — including
 * detail/leaf routes the menu doesn't list, e.g. `/news/<slug>` or
 * `/manufacturing/solar-panels/hjt` — highlights that section's top item. Each
 * top item owns a distinct first segment, so exactly one item can ever match.
 */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  const base = `/${item.href.split("/")[1]}`;
  return pathname === base || pathname.startsWith(`${base}/`);
}

/** Route base for a Solutions page, by its mega-menu group. */
export function solutionEntryHref(group: SolutionMenuGroup, slug: string): string {
  const base =
    group === "RENEWABLE_PROJECTS"
      ? "/solutions-projects/renewable-projects"
      : "/solutions-projects/solutions";
  return `${base}/${slug}`;
}

/** Which static group in the Solutions panel a DB group maps onto. */
const SOLUTION_GROUP_LABEL_KEY: Record<SolutionMenuGroup, NavLabelKey> = {
  SOLUTIONS: "solutions",
  RENEWABLE_PROJECTS: "renewableProjects",
};

/** Which static group in the Manufacturing panel a DB category maps onto. */
const MANUFACTURING_GROUP_LABEL_KEY: Record<ManufacturingCategory, NavLabelKey> = {
  SOLAR_PANELS: "solarPanels",
  BESS: "bess",
};

/** Public path of a Tier 1 brand page. */
export function brandEntryHref(slug: string): string {
  return `/tier-1-brands/${slug}`;
}

/**
 * Native widths of the brand logos shipped in /public/images/trustedLogos at
 * NAV_BRAND_LOGO_HEIGHT, so they never distort. Uploaded logos have no entry
 * and render at their natural aspect ratio instead.
 */
const KNOWN_LOGO_WIDTHS: Record<string, number> = {
  "/images/trustedLogos/jaSolarLogo.svg": 122,
  "/images/trustedLogos/twSolarLogo.svg": 140,
  "/images/trustedLogos/hthium%20Logo.svg": 101,
  "/images/trustedLogos/growatt%20Logo.svg": 143,
  "/images/trustedLogos/deye%20Logo.svg": 53,
  "/images/trustedLogos/solisLogo.svg": 65,
  "/images/trustedLogos/goodweLogo.svg": 132,
};

export function knownLogoWidth(logo: string): number | undefined {
  return KNOWN_LOGO_WIDTHS[logo.replace(/ /g, "%20")];
}

/**
 * Menu thumbnails from the final mega menu design, by the first word of the
 * page slug, so dashboard slugs like "residential-solar-solutions" or
 * "commercial-and-industrial" still find theirs.
 */
const NAV_THUMBNAILS: Record<string, string> = {
  bc: "/images/nav/bc.webp",
  hjt: "/images/nav/hjt.webp",
  topcon: "/images/nav/topcon.webp",
  odm: "/images/nav/odm.webp",
  revamping: "/images/nav/revamping.webp",
  residential: "/images/nav/residential.webp",
  commercial: "/images/nav/commercial.webp",
  utilities: "/images/nav/utilities.webp",
  virtual: "/images/nav/virtual.webp",
  supply: "/images/nav/supply.webp",
  grid: "/images/nav/utilities.webp",
  offgrid: "/images/nav/offgrid.webp",
  project: "/images/nav/project.webp",
};

function withThumbnail(link: NavLink): NavLink {
  if (link.image) return link;
  const image = NAV_THUMBNAILS[firstSlugWord(link.href)];
  return image ? { ...link, image } : link;
}

function firstSlugWord(href: string): string {
  return (href.split("/").pop() ?? "").split("-")[0];
}

/** The planned Solutions & Projects pages (static NAV_ITEMS), merged with the published ones. */
export function solutionsMenuLinks(solutions: SolutionMenuEntry[], hidden: ReadonlySet<string> = new Set()): NavLink[] {
  const item = buildNavItems({ solutions, hidden }).find((entry) => entry.labelKey === "solutionsProjects");
  if (!item || item.panel.kind !== "groups") return [];
  return item.panel.groups.flatMap((group) => group.links ?? []);
}

/** Route base for a manufacturing page, by category. */
export function manufacturingEntryHref(category: ManufacturingCategory, slug: string): string {
  const base = category === "BESS" ? "/manufacturing/bess" : "/manufacturing/solar-panels";
  return `${base}/${slug}`;
}

/** A published brand page as the mega menu needs it. */
export interface BrandMenuEntry {
  name: string;
  slug: string;
  logo: string;
}

export interface DynamicMenu {
  solutions?: SolutionMenuEntry[];
  manufacturing?: ManufacturingMenuEntry[];
  brands?: BrandMenuEntry[];
  /** Paths switched off in Dashboard → Settings → Page visibility. */
  hidden?: ReadonlySet<string>;
}

/**
 * NAV_ITEMS with the Solutions & Projects and Manufacturing panels' child links
 * replaced by the live, published pages. Group headers and product cards stay;
 * only the page links become data-driven, so a draft or deleted page is absent
 * and a newly published one appears. Called per request in the marketing layout.
 */
export function buildNavItems({ solutions = [], manufacturing = [], brands = [], hidden = new Set() }: DynamicMenu): NavItem[] {
  const solutionLinks = new Map<NavLabelKey, NavLink[]>();
  for (const e of solutions) {
    const key = SOLUTION_GROUP_LABEL_KEY[e.menuGroup];
    const links = solutionLinks.get(key) ?? [];
    links.push({ label: e.menuLabel, href: solutionEntryHref(e.menuGroup, e.slug) });
    solutionLinks.set(key, links);
  }

  const manufacturingLinks = new Map<NavLabelKey, NavLink[]>();
  for (const e of manufacturing) {
    const key = MANUFACTURING_GROUP_LABEL_KEY[e.category];
    const links = manufacturingLinks.get(key) ?? [];
    links.push({ label: e.menuLabel, href: manufacturingEntryHref(e.category, e.slug) });
    manufacturingLinks.set(key, links);
  }

  // Solutions & Projects always lists the client's full page set (revision
  // 1022): published pages link and use their dashboard label, the rest show
  // as plain text until they are published (SafeLink), and any extra
  // published page is appended.
  function withFullSolutionGroups(item: NavItem): NavItem {
    if (item.panel.kind !== "groups") return item;
    return {
      ...item,
      panel: {
        ...item.panel,
        groups: item.panel.groups.map((group) => {
          const live = solutionLinks.get(group.labelKey) ?? [];
          const used = new Set<string>();
          // Dashboard slugs vary ("commercial-and-industrial", "residential-solar-solutions"),
          // so a planned entry matches the published page sharing its first slug word.
          const planned = (group.links ?? []).map((link) => {
            const match = live.find((l) => !used.has(l.href) && firstSlugWord(l.href) === firstSlugWord(link.href));
            if (!match) return link;
            used.add(match.href);
            return match;
          });
          return { ...group, links: [...planned, ...live.filter((l) => !used.has(l.href))] };
        }),
      },
    };
  }

  // Solar Panels always lists its five product pages (client revision 1201:
  // Back-Contact, HJT, TOPCon, ODM & Private Label, Revamping), which are
  // code-built pages; any other published Solar Panels page from Dashboard →
  // Manufacturing is appended unless it shares a planned page's first slug
  // word (an older "bc-solar-panels" page is superseded by /bc). BESS stays
  // fully data-driven.
  function withManufacturingGroups(item: NavItem): NavItem {
    if (item.panel.kind !== "groups") return item;
    return {
      ...item,
      panel: {
        ...item.panel,
        groups: item.panel.groups.map((group) => {
          const live = manufacturingLinks.get(group.labelKey) ?? [];
          if (group.labelKey !== "solarPanels") return { ...group, links: live };
          const planned = group.links ?? [];
          const plannedWords = new Set(planned.map((link) => firstSlugWord(link.href)));
          return { ...group, links: [...planned, ...live.filter((link) => !plannedWords.has(firstSlugWord(link.href)))] };
        }),
      },
    };
  }

  const items = NAV_ITEMS.map((item) => {
    if (item.labelKey === "solutionsProjects") return withFullSolutionGroups(item);
    if (item.labelKey === "manufacturing") return withManufacturingGroups(item);
    if (item.labelKey === "tier1Brands" && item.panel.kind === "brands") {
      const items = brands.map((brand) => ({
        label: brand.name,
        href: brandEntryHref(brand.slug),
        logo: brand.logo,
        logoWidth: knownLogoWidth(brand.logo),
      }));
      return { ...item, panel: { ...item.panel, items } };
    }
    return item;
  });
  const withThumbnails = items.map((item) =>
    item.panel.kind === "groups"
      ? {
          ...item,
          panel: {
            ...item.panel,
            groups: item.panel.groups.map((group) => ({ ...group, links: (group.links ?? []).map(withThumbnail) })),
          },
        }
      : item
  );
  return withoutHidden(withThumbnails, hidden);
}

/**
 * Drops hidden pages from the menu. A group whose own page is hidden but still
 * has visible children keeps its header and points at its first visible child;
 * a group or top-level item left with nothing visible is removed entirely.
 */
function withoutHidden(items: NavItem[], hidden: ReadonlySet<string>): NavItem[] {
  if (hidden.size === 0) return items;
  const visible = (href: string) => !isHiddenPath(href, hidden);

  return items.flatMap((item): NavItem[] => {
    const panel = item.panel;
    let next: NavPanel;
    if (panel.kind === "groups") {
      const groups = panel.groups.flatMap((group): NavGroup[] => {
        const links = (group.links ?? []).filter((link) => visible(link.href));
        const products = (group.products ?? []).filter((product) => visible(product.href));
        if (visible(group.href)) return [{ ...group, links, products }];
        const fallback = links[0]?.href;
        return fallback ? [{ ...group, href: fallback, links, products }] : [];
      });
      next = { ...panel, groups };
    } else if (panel.kind === "brands") {
      next = {
        ...panel,
        items: panel.items.filter((brand) => visible(brand.href)),
        viewAll: panel.viewAll && visible(panel.viewAll.href) ? panel.viewAll : undefined,
      };
    } else {
      next = { ...panel, items: panel.items.filter((link) => visible(link.href)) };
    }

    const reachable = navItemHrefs({ ...item, panel: next });
    if (reachable.length === 0) return [];
    return [{ ...item, href: visible(item.href) ? item.href : reachable[0], panel: next }];
  });
}

/**
 * A top item whose flat panel has at most one visible page is a plain link, not
 * a dropdown (client revision 1022: "About Us" opens Why Choose CNX directly
 * while Technology and PV & BESS Brands are hidden). Null when it has a panel.
 */
export function directLinkHref(item: NavItem): string | null {
  if (item.panel.kind !== "flat" || item.panel.items.length > 1) return null;
  return item.panel.items[0]?.href ?? item.href;
}

/** Every href a panel can reach — used for active-route matching. */
export function navItemHrefs(item: NavItem): string[] {
  const panel = item.panel;
  if (panel.kind === "groups") {
    return panel.groups.flatMap((group) => [
      group.href,
      ...(group.links ?? []).map((link) => link.href),
      ...(group.products ?? []).map((product) => product.href),
    ]);
  }
  if (panel.kind === "brands") {
    return [...panel.items.map((entry) => entry.href), ...(panel.viewAll ? [panel.viewAll.href] : [])];
  }
  return panel.items.map((entry) => entry.href);
}
