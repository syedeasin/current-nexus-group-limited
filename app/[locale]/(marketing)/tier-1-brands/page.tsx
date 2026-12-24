import type { Metadata } from "next";
import type { BrandCategory } from "@prisma/client";
import { getTranslations } from "next-intl/server";
import BrandHero from "@/components/brands/BrandHero";
import { BrandMix, BrandPartnership, BrandPortfolio, FeaturedProducts, type FeaturedProduct } from "@/components/brands/HubSections";
import type { PortfolioTab } from "@/components/brands/PortfolioFilter";
import LatestNews from "@/components/sections/home/LatestNews";
import CenteredFaq from "@/components/sections/technology/CenteredFaq";
import CtaBand from "@/components/sections/shared/CtaBand";
import { brandEntryHref } from "@/config/nav.config";
import { getPublishedBrands, type BrandEntry } from "@/lib/data/brands";
import { BRAND_CATEGORY_LABELS } from "@/lib/brands/template";
import { readBrandContent } from "@/lib/brands/content";
import { productTitle } from "@/lib/brands/images";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { assertPageVisible } from "@/lib/page-visibility";
import { launchMetadata, pageTitle } from "@/lib/seo";

/** Brand wall groups, in order. Inverter + storage brands (Deye) sit with the inverters, as in the wireframe. */
const GROUPS: { category: BrandCategory; includes: BrandCategory[] }[] = [
  { category: "MODULES", includes: ["MODULES"] },
  { category: "INVERTERS", includes: ["INVERTERS", "MIXED"] },
  { category: "BESS", includes: ["BESS"] },
];
const FEATURED_COUNT = 4;
const FEATURED_IMAGE_CLASS: Record<BrandCategory, string> = { BESS: "", MODULES: "p-20", INVERTERS: "p-40", MIXED: "p-40" };
const FEATURED_ORDER: BrandCategory[] = ["BESS", "MODULES", "INVERTERS", "MIXED"];
const CNX_LOGO = "/logos/cnx-logo-dark.svg";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "tier1Brands" });
  return launchMetadata({ title: pageTitle(t("meta.title")), description: t("meta.description") }, locale, "/tier-1-brands", t("hero.image"));
}

/**
 * Tier 1 brands collection page (Figma part 05), opened from the Tier 1 Brands
 * menu. Copy: Dashboard → Pages → Tier 1 Brands; brands and products:
 * Dashboard → Tier 1 Brands.
 */
export default async function Tier1BrandsPage({ params }: { params: Promise<{ locale: string }> }) {
  await assertPageVisible("/tier-1-brands");
  const { locale } = await params;
  const t = await getTranslations("tier1Brands");

  let brands: BrandEntry[] = [];
  try {
    brands = await getPublishedBrands(locale);
  } catch (error) {
    console.error("[tier-1-brands] brand query failed", error);
  }

  const own = (category: BrandCategory) =>
    category === "MODULES"
      ? { summary: t("portfolio.ownModulesSummary"), href: t("portfolio.ownModulesHref") }
      : category === "BESS"
        ? { summary: t("portfolio.ownBessSummary"), href: t("portfolio.ownBessHref") }
        : null;

  const groups: PortfolioTab[] = GROUPS.flatMap(({ category, includes }) => {
    const partners = brands
      .filter((brand) => includes.includes(brand.category))
      .map((brand) => ({ key: brand.slug, name: brand.name, logo: brand.logo, summary: brand.summary, href: brandEntryHref(brand.slug) }));
    // A category with only CNX's own card and no partner brand isn't shown.
    if (partners.length === 0) return [];
    const ownCard = own(category);
    // CNX's own products lead their category (wireframe note: "CNX own products listed first").
    const cards = ownCard
      ? [{ key: `cnx-${category}`, name: t("portfolio.ownName"), logo: CNX_LOGO, summary: ownCard.summary, href: ownCard.href }, ...partners]
      : partners;
    const tabLabel = t.has(`portfolio.tabs.${category}` as never) ? t(`portfolio.tabs.${category}` as never) : "";
    return [{ id: category, label: tabLabel || BRAND_CATEGORY_LABELS[category], cards }];
  });

  // Products with a photo, taken in turns from each brand in the order of the
  // design (storage, modules, then inverters), so the row stays full when only
  // a few brands are published.
  const perBrand: FeaturedProduct[][] = FEATURED_ORDER.flatMap((category) => brands.filter((brand) => brand.category === category)).map((brand) =>
    readBrandContent(brand.name, brand.category, brand.content)
      .products.items.filter((item) => item.image)
      .map((product) => ({
        key: `${brand.slug}-${product.id}`,
        brand: brand.name,
        logo: brand.logo,
        title: productTitle(product.series),
        image: product.image,
        imageClass: FEATURED_IMAGE_CLASS[brand.category],
        href: `${brandEntryHref(brand.slug)}#products`,
      }))
  );
  const featured: FeaturedProduct[] = [];
  for (let round = 0; featured.length < FEATURED_COUNT && perBrand.some((items) => items.length > round); round++) {
    for (const items of perBrand) if (items[round] && featured.length < FEATURED_COUNT) featured.push(items[round]);
  }

  const countries = entries(t.raw("partnership.countries" as never))
    .map(([id, item]) => ({ id, name: str(item, "name"), latitude: Number(str(item, "latitude")), longitude: Number(str(item, "longitude")) }))
    .filter((country) => country.name && Number.isFinite(country.latitude) && Number.isFinite(country.longitude));

  return (
    <>
      <BrandHero
        eyebrow={t("hero.eyebrow")}
        heading={t("hero.heading")}
        body={t("hero.description")}
        backgroundImage={t("hero.image")}
        headerBand
        primary={{ label: t("hero.primaryCta.label"), href: t("hero.primaryCta.href") }}
        secondary={{ label: t("hero.secondaryCta.label"), href: t("hero.secondaryCta.href") }}
      />

      <BrandPortfolio
        eyebrow={t("portfolio.eyebrow")}
        heading={t("portfolio.heading")}
        viewLabel={t("portfolio.viewBrandLabel")}
        emptyLabel={t("portfolio.emptyLabel")}
        allLabel={t("portfolio.tabs.all")}
        groups={groups}
      />

      <BrandMix
        eyebrow={t("mix.eyebrow")}
        heading={t("mix.heading")}
        image={t("mix.image")}
        imageAlt={t("mix.imageAlt")}
        items={entries(t.raw("mix.items" as never)).map(([id, item]) => ({
          id,
          icon: str(item, "icon"),
          title: str(item, "title"),
          body: str(item, "body"),
        }))}
      />

      <FeaturedProducts
        eyebrow={t("products.eyebrow")}
        heading={t("products.heading")}
        viewLabel={t("products.viewAll")}
        items={featured}
      />

      <BrandPartnership
        eyebrow={t("partnership.eyebrow")}
        heading={t("partnership.heading")}
        body={t("partnership.body")}
        globe={{
          countries,
          label: t("partnership.globeLabel"),
          pauseLabel: t("partnership.pauseLabel"),
          playLabel: t("partnership.playLabel"),
        }}
        stats={entries(t.raw("partnership.stats" as never)).map(([key, stat]) => ({
          key,
          value: str(stat, "value"),
          label: str(stat, "label"),
        }))}
      />

      <LatestNews namespace="tier1Brands.news" muted />

      <CenteredFaq data={t.raw("faq" as never) as MessageTree} />

      <CtaBand
        heading={t("cta.heading")}
        subtext={t("cta.subtext")}
        primaryCta={{ label: t("cta.primaryCta.label"), href: t("cta.primaryCta.href") }}
        secondaryCta={{ label: t("cta.secondaryCta.label"), href: t("cta.secondaryCta.href") }}
        image={{ src: t("cta.image") }}
      />
    </>
  );
}
