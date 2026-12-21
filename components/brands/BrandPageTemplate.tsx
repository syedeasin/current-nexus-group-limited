import { getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import CenteredFaq from "@/components/sections/technology/CenteredFaq";
import SectionHeader, { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import CtaBand from "@/components/sections/shared/CtaBand";
import BrandHero from "@/components/brands/BrandHero";
import BrandProducts from "@/components/brands/BrandProducts";
import BrandInquiryForm from "@/components/brands/BrandInquiryForm";
import { BrandAdvantages, BrandBuyers, BrandDocuments, BrandOverview, BrandProcurement } from "@/components/brands/BrandSections";
import { brandEntryHref } from "@/config/nav.config";
import { toAbsolute } from "@/lib/manufacturing/metadata";
import { cn } from "@/lib/utils";
import type { BrandContent } from "@/lib/brands/content";

interface BrandPageTemplateProps {
  name: string;
  slug: string;
  logo: string;
  locale: string;
  content: BrandContent;
}

/**
 * One Tier 1 brand landing page (Figma part 05): hero, overview, products,
 * advantages, buyer checklist, documents, procurement support, FAQ and the
 * inquiry form. Every section but the hero and the form can be switched off
 * per brand in the dashboard.
 */
export default async function BrandPageTemplate({ name, slug, logo, locale, content }: BrandPageTemplateProps) {
  const t = await getTranslations("tier1Brands.brandPage");
  const { overview, products, advantages, buyers, documents, procurement, faq } = content;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("breadcrumbHome"), item: toAbsolute(`/${locale}`) },
      { "@type": "ListItem", position: 2, name: t("breadcrumbBrands"), item: toAbsolute(`/${locale}/tier-1-brands`) },
      { "@type": "ListItem", position: 3, name, item: toAbsolute(`/${locale}${brandEntryHref(slug)}`) },
    ],
  };
  const productsJsonLd =
    !products.hidden && products.items.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: products.heading,
          itemListElement: products.items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Product",
              name: item.series,
              category: item.category || undefined,
              brand: { "@type": "Brand", name },
              ...(item.image ? { image: toAbsolute(item.image) } : {}),
            },
          })),
        }
      : null;

  return (
    <>
      {/* Serialised from DB fields with JSON.stringify only — same convention as ProductDetailPage. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {productsJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd) }} />
      ) : null}

      <BrandHero
        eyebrow={content.hero.eyebrow}
        heading={content.hero.heading}
        body={content.hero.body}
        backgroundImage={content.hero.backgroundImage}
        primary={{ label: content.hero.primaryLabel, href: content.hero.primaryHref }}
        secondary={{ label: content.hero.secondaryLabel, href: content.hero.secondaryHref }}
      />

      {!overview.hidden && overview.paragraphs.length > 0 ? <BrandOverview data={overview} logo={logo} caption={content.hero.eyebrow} /> : null}

      {!products.hidden && products.items.length > 0 ? (
        <section id="products" aria-label={products.heading} className="w-full scroll-mt-96 bg-surface-2">
          <Container className={cn("flex flex-col gap-56", SECTION_PADDING)}>
            <SectionHeader eyebrow={products.eyebrow} heading={products.heading} centered />
            <BrandProducts brandName={name} logo={logo} data={products} specsDialogLabel={t("specsDialogLabel")} />
          </Container>
        </section>
      ) : null}

      {!advantages.hidden && advantages.items.length > 0 ? <BrandAdvantages data={advantages} /> : null}

      {!buyers.hidden && buyers.items.length > 0 ? <BrandBuyers data={buyers} /> : null}

      {!documents.hidden ? <BrandDocuments data={documents} /> : null}

      {!procurement.hidden ? <BrandProcurement data={procurement} /> : null}

      {!faq.hidden ? (
        <CenteredFaq
          data={{
            eyebrow: faq.eyebrow,
            heading: faq.heading,
            items: Object.fromEntries(faq.items.map(({ id, question, answer }) => [id, { question, answer }])),
            cardCtaHref: "#inquiry",
          }}
        />
      ) : null}

      <BrandInquiryForm slug={slug} data={content.inquiry} />

      {/* The site-wide closing CTA every main-design page ends with (Pages → Homepage → Bottom call to action). */}
      <CtaBand />
    </>
  );
}
