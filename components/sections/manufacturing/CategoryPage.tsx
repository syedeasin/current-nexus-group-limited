import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import CollectionHero from "@/components/sections/manufacturing/CollectionHero";
import ProductGrid from "@/components/sections/manufacturing/ProductGrid";
import WhyChooseCategory from "@/components/sections/manufacturing/WhyChooseCategory";
import CtaBand from "@/components/sections/shared/CtaBand";
import type { ProductCategory } from "@/lib/data/manufacturing";
import { launchMetadata, pageTitle } from "@/lib/seo";

export async function categoryMetadata(category: ProductCategory): Promise<Metadata> {
  const [t, locale] = await Promise.all([getTranslations(category.namespace), getLocale()]);
  return launchMetadata({ title: pageTitle(t("meta.title")), description: t("meta.description") }, locale, `/manufacturing/${category.slug}`, t("banner.image"));
}

export default async function CategoryPage({ category }: { category: ProductCategory }) {
  const t = await getTranslations(category.namespace);

  return (
    <>
      <CollectionHero eyebrow={t("banner.eyebrow")} heading={t("banner.heading")} image={t("banner.image")} />
      <ProductGrid category={category} />
      <WhyChooseCategory category={category} />
      <CtaBand image={{ src: t("ctaImage") }} />
    </>
  );
}
