import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import RichText, { BODY_TEXT, CAPTION_TEXT } from "@/components/ui/RichText";
import { ArrowLinkContent, arrowLinkClass } from "@/components/ui/ArrowLink";
import SectionHeader, { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { PHOTO_LEFT_GRID, SectionPhoto } from "@/components/brands/BrandSections";
import PartnerGlobe, { type GlobeCountry } from "@/components/brands/PartnerGlobe";
import PortfolioFilter, { type PortfolioTab } from "@/components/brands/PortfolioFilter";
import { Link } from "@/i18n/navigation";
import { CARD_IMAGE_ZOOM } from "@/lib/motion/interactions";
import { pageIcon } from "@/lib/page-content/icons";
import { cascade, stagger } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

/**
 * Sections of the Tier 1 brands collection page (Figma part 05). Copy:
 * Dashboard → Pages → Tier 1 Brands; brands and products: the published
 * brand pages.
 */

export function BrandPortfolio({
  eyebrow,
  heading,
  viewLabel,
  emptyLabel,
  allLabel,
  groups,
}: {
  eyebrow: string;
  heading: string;
  viewLabel: string;
  emptyLabel: string;
  allLabel: string;
  groups: PortfolioTab[];
}) {
  // "All" lists each brand once (a brand like CNX can lead two categories).
  const cards = groups.flatMap((group) => group.cards);
  const all = cards.filter((card, index) => cards.findIndex((other) => other.name === card.name) === index);
  const tabs = groups.length > 1 ? [{ id: "all", label: allLabel, cards: all }, ...groups] : groups;

  return (
    <section id="brands" aria-label={heading} className="w-full scroll-mt-96 bg-surface-2">
      <Container className={cn("flex flex-col gap-56", SECTION_PADDING, "xl:pb-140")}>
        <SectionHeader eyebrow={eyebrow} heading={heading} />
        {tabs.length === 0 ? <RichText text={emptyLabel} /> : <PortfolioFilter tabs={tabs} viewLabel={viewLabel} label={heading} />}
      </Container>
    </section>
  );
}

/** Why our brand mix: photo beside the reasons. */
export function BrandMix({
  eyebrow,
  heading,
  image,
  imageAlt,
  items,
}: {
  eyebrow: string;
  heading: string;
  image: string;
  imageAlt: string;
  items: { id: string; icon: string; title: string; body: string }[];
}) {
  return (
    <section aria-label={heading} className="w-full bg-white">
      <Container className={cn("flex flex-col gap-40", PHOTO_LEFT_GRID, SECTION_PADDING)}>
        <SectionPhoto src={image} alt={imageAlt} className="xl:h-full" />
        <div className="flex flex-col gap-40 xl:gap-48">
          <SectionHeader eyebrow={eyebrow} heading={heading} />
          <ul className="grid gap-32 md:grid-cols-2 md:gap-x-32 md:gap-y-40">
            {items.map((item, index) => {
              const Icon = pageIcon(item.icon);
              return (
                <Reveal key={item.id} as="li" delay={stagger(index, cascade(2))} className="flex flex-col gap-20 border-t border-neutral-9 pt-24">
                  <span className="flex size-44 items-center justify-center rounded-12 bg-surface-1 text-primary">
                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-8">
                    <h3 className="text-h5 font-semibold text-neutral-1">{item.title}</h3>
                    <p className={cn(BODY_TEXT, "text-pretty text-neutral-3")}>{item.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export interface FeaturedProduct {
  key: string;
  brand: string;
  logo: string;
  title: string;
  image: string;
  /** Space around the photo inside its tile; cut-outs and full-tile photos need different amounts. */
  imageClass: string;
  href: string;
}

/** Product display: one product from each of the first brands, linking to the brand page. */
export function FeaturedProducts({
  eyebrow,
  heading,
  viewLabel,
  items,
}: {
  eyebrow: string;
  heading: string;
  viewLabel: string;
  items: FeaturedProduct[];
}) {
  if (items.length === 0) return null;
  return (
    <section aria-label={heading} className="w-full bg-surface-2">
      <Container className={cn("flex flex-col gap-56", SECTION_PADDING)}>
        <SectionHeader eyebrow={eyebrow} heading={heading} centered />
        <ul className="grid gap-40 md:grid-cols-2 md:gap-24 xl:grid-cols-4">
          {items.map((item, index) => (
            <Reveal key={item.key} as="li" delay={stagger(index, cascade(2))} className="flex">
              <Link
                href={item.href}
                className="group group/link flex w-full flex-col gap-20 rounded-16 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
              >
                <span className="relative flex h-280 w-full items-center justify-center overflow-hidden rounded-16 bg-white">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt=""
                      aria-hidden="true"
                      fill
                      sizes="(min-width: 1280px) 312px, (min-width: 768px) 50vw, 92vw"
                      className={cn("object-contain", item.imageClass, CARD_IMAGE_ZOOM)}
                    />
                  ) : item.logo ? (
                    <Image src={item.logo} alt="" aria-hidden="true" width={160} height={32} className="h-32 w-auto max-w-[70%] object-contain opacity-50" />
                  ) : null}
                </span>
                <span className="flex flex-1 flex-col gap-4">
                  <span className={cn(CAPTION_TEXT, "text-neutral-4")}>{item.brand}</span>
                  <span className="text-h5 font-semibold text-pretty text-neutral-1">{item.title}</span>
                </span>
                <span className={arrowLinkClass({ size: "sm" })}>
                  <ArrowLinkContent label={viewLabel} />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** "20+" counts up to its number; text without a number is shown as written. */
function StatValue({ value }: { value: string }) {
  const match = /^(\d+)(\D*)$/.exec(value);
  return match ? <CountUp value={Number(match[1])} minDigits={match[1].length} suffix={match[2]} /> : value;
}

/** Global partnership: the reach figures beside the turning globe. */
export function BrandPartnership({
  eyebrow,
  heading,
  body,
  stats,
  globe,
}: {
  eyebrow: string;
  heading: string;
  body: string;
  stats: { key: string; value: string; label: string }[];
  globe: { countries: GlobeCountry[]; label: string; pauseLabel: string; playLabel: string };
}) {
  return (
    <section aria-label={heading} className="w-full bg-white">
      <Container
        className={cn(
          "grid items-center gap-40 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-48 xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-64 min-[90rem]:grid-cols-[minmax(0,1fr)_480px] min-[100rem]:grid-cols-[minmax(0,1fr)_520px] min-[100rem]:gap-80",
          SECTION_PADDING
        )}
      >
        <div className="flex flex-col gap-40">
          <SectionHeader eyebrow={eyebrow} heading={heading} intro={body} />
          <dl className="grid grid-cols-3 gap-x-16 min-[375px]:gap-x-32">
            {stats.map((stat, index) => (
              <Reveal
                key={stat.key}
                as="div"
                delay={stagger(index, cascade(3))}
                className="flex flex-col gap-4 relative before:absolute before:inset-y-0 before:-left-16 before:w-1 before:bg-neutral-9 first:before:hidden min-[375px]:before:-left-32 md:gap-8"
              >
                <dt className={cn(CAPTION_TEXT, "order-2 text-neutral-4 max-md:text-[12px] max-md:leading-[16px]")}>{stat.label}</dt>
                <dd className="order-1 text-h2 font-semibold text-neutral-1 tabular-nums">
                  <StatValue value={stat.value} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <Reveal variant="fade" delay={cascade(1)} className="relative mx-auto aspect-[520/425] w-full max-w-520">
          <PartnerGlobe {...globe} />
        </Reveal>
      </Container>
    </section>
  );
}
