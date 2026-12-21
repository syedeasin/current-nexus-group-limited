import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import CollectionHero from "@/components/sections/manufacturing/CollectionHero";
import ProductGrid from "@/components/sections/manufacturing/ProductGrid";
import WhyChooseCategory from "@/components/sections/manufacturing/WhyChooseCategory";
import CtaBand from "@/components/sections/shared/CtaBand";
import type { ProductCategory } from "@/lib/data/manufacturing";
import { pageTitle } from "@/lib/seo";

export async function categoryMetadata(category: ProductCategory): Promise<Metadata> {
  const t = await getTranslations(`${category.namespace}.meta`);
  return { title: pageTitle(t("title")), description: t("description") };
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
