import { getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ManufacturingProductCard from "@/components/sections/manufacturing/ProductCard";
import { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import type { ProductCategory } from "@/lib/data/manufacturing";
import { stagger } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/** Product cards of a collection page, an editable list (Dashboard → Pages → Manufacturing → Product cards). */
export default async function ProductGrid({ category }: { category: ProductCategory }) {
  const t = await getTranslations(`${category.namespace}.products`);
  const products = entries(t.raw("items" as never));

  return (
    <section id="products" className="w-full scroll-mt-96 bg-white">
      <Container className={SECTION_PADDING}>
        {/* Four half-columns, so an odd last card can sit centred at one card's width. */}
        <ul className="grid grid-cols-1 gap-16 md:grid-cols-4 lg:gap-20 xl:gap-24">
          {products.map(([id, product], index) => (
            <Reveal
              key={id}
              as="li"
              delay={stagger(index % 2)}
              className={cn("md:col-span-2", products.length % 2 === 1 && index === products.length - 1 && "md:col-start-2")}
            >
              <ManufacturingProductCard
                href={str(product, "href") || `/manufacturing/${category.slug}`}
                image={str(product, "image")}
                title={str(product, "title")}
                description={str(product, "description")}
                learnMoreLabel={t("learnMoreLabel")}
              />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
