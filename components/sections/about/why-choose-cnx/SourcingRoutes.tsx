import { createElement } from "react";
import { getTranslations } from "next-intl/server";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import ArrowLink from "@/components/ui/ArrowLink";
import Reveal from "@/components/ui/Reveal";
import { BODY_TEXT } from "@/components/ui/RichText";
import { ArrowRight } from "@/components/icons/ArrowRight";
import AboutButtons from "@/components/sections/about/why-choose-cnx/AboutButtons";
import AboutHeader, { ABOUT_COLUMN } from "@/components/sections/about/why-choose-cnx/AboutHeader";
import { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { cascade, stagger } from "@/lib/motion/timing";
import { pageIcon } from "@/lib/page-content/icons";
import { bool, entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * About Us → "One Partner. Multiple Sourcing Routes.": the standard routes as
 * cards, and the featured one (PV revamping) as a gold band with a before and
 * after photo.
 */
export default async function SourcingRoutes() {
  const t = await getTranslations("about.whyChooseCnx.sourcingRoutes");
  const cards = entries(t.raw("cards" as never)).map(([id, card], index) => ({
    id,
    number: pad(index + 1),
    icon: str(card, "icon"),
    title: str(card, "title"),
    body: str(card, "body"),
    featured: bool(card, "featured"),
    featuredLabel: str(card, "featuredLabel"),
    linkLabel: str(card, "linkLabel"),
    linkHref: str(card, "linkHref"),
    photos: [
      { image: str(card, "beforeImage"), alt: str(card, "beforeImageAlt"), label: str(card, "beforeLabel") },
      { image: str(card, "image"), alt: str(card, "imageAlt"), label: str(card, "afterLabel") },
    ].filter((photo) => photo.image),
  }));
  const routes = cards.filter((card) => !card.featured);
  const featured = cards.find((card) => card.featured);

  return (
    <section aria-label={t("heading").replace(/\n/g, " ")} className="w-full bg-neutral-1">
      <Container className={SECTION_PADDING}>
        <div className={cn("flex flex-col gap-48 md:gap-64", ABOUT_COLUMN)}>
          <div className="grid gap-40 xl:grid-cols-[minmax(0,1fr)_492px] xl:gap-40 min-[90rem]:grid-cols-[minmax(0,1fr)_568px] min-[90rem]:gap-64">
            <div className="flex flex-col gap-28">
              <div className="flex flex-col gap-28">
                <AboutHeader eyebrow={t("eyebrow")} heading={t("heading")} dark />
                <Reveal as="div" delay={cascade(2)} className="flex flex-col gap-16 min-[90rem]:max-w-520">
                  <p className="text-pretty text-[16px] font-semibold leading-[22px] tracking-[-0.4px] text-white md:text-[17px] md:leading-[24px] lg:text-[18px] lg:leading-[25px] min-[90rem]:text-[20px] min-[90rem]:leading-[28px]">
                    {t("subheading")}
                  </p>
                  <p className={cn(BODY_TEXT, "text-pretty text-neutral-9 md:leading-[26px]")}>{t("body")}</p>
                </Reveal>
              </div>
              <Reveal as="div" delay={cascade(3)}>
                <AboutButtons
                  primary={{ label: t("primaryCta"), href: t("primaryCtaHref") }}
                  secondary={{ label: t("secondaryCta"), href: t("secondaryCtaHref") }}
                />
              </Reveal>
            </div>

            <ul className="flex flex-col gap-16">
              {routes.map((route, index) => (
                <Reveal
                  key={route.id}
                  as="li"
                  delay={stagger(index, cascade(2))}
                  className="flex items-start gap-16 rounded-[18px] border border-white/10 bg-white/5 p-20 md:items-center md:gap-20 md:p-24"
                >
                  <span aria-hidden="true" className="flex size-48 shrink-0 items-center justify-center rounded-[14px] bg-secondary text-neutral-1 md:size-56">
                    {createElement(pageIcon(route.icon), { size: 24, strokeWidth: 1.5 })}
                  </span>
                  <div className="flex min-w-0 flex-col gap-6">
                    <h3 className="text-[16px] font-semibold leading-[22px] tracking-[-0.4px] text-white md:text-[17px] md:leading-[24px] lg:text-[18px] min-[90rem]:text-[20px] min-[90rem]:leading-[28px]">
                      {route.number} · {route.title}
                    </h3>
                    <p className={cn(BODY_TEXT, "text-pretty text-neutral-9")}>{route.body}</p>
                    {route.linkLabel ? <ArrowLink href={route.linkHref} label={route.linkLabel} tone="dark" /> : null}
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          {featured ? (
            <Reveal as="div" delay={cascade(1)}>
              <div className="flex flex-col gap-28 rounded-24 border border-secondary bg-[linear-gradient(90deg,#14182a_0%,#383331_25%,#493f33_50%,#463c2f_75%,#2f2a27_100%)] p-20 md:gap-24 md:p-40 xl:flex-row xl:items-center xl:gap-40">
                <div className="flex flex-col gap-14 xl:min-w-0 xl:flex-1">
                  {featured.featuredLabel ? (
                    <p className="text-[12px] font-semibold uppercase leading-[20px] tracking-[1px] text-secondary">
                      {featured.number} · {featured.featuredLabel}
                    </p>
                  ) : null}
                  <h3 className="text-pretty text-[22px] font-semibold leading-[31px] tracking-[-0.9px] text-white md:text-[24px] md:leading-[34px] lg:text-[26px] lg:leading-[36px] min-[90rem]:text-[30px] min-[90rem]:leading-[42px] min-[90rem]:tracking-[-1.2px]">
                    {featured.title}
                  </h3>
                  <p className={cn(BODY_TEXT, "text-pretty text-neutral-9")}>{featured.body}</p>
                  <ArrowLink href={featured.linkHref} label={featured.linkLabel} tone="dark" className="text-secondary hover:text-white" />
                </div>
                {featured.photos.length > 0 ? (
                  <div className="flex items-start gap-10 md:gap-24 lg:gap-48 xl:shrink-0">
                    {featured.photos.map((photo, index) => (
                      <div key={photo.image} className="contents">
                        {index > 0 ? (
                          <span
                            aria-hidden="true"
                            className="mt-39 flex size-32 shrink-0 items-center justify-center rounded-full bg-secondary text-neutral-1 md:mt-76 md:size-48 xl:mt-48 min-[90rem]:mt-76"
                          >
                            <ArrowRight size={18} />
                          </span>
                        ) : null}
                        <figure className="flex min-w-0 flex-1 flex-col gap-12 xl:w-200 xl:flex-none min-[90rem]:w-240 min-[100rem]:w-260">
                          <div className="relative h-110 w-full overflow-hidden rounded-16 bg-neutral-2 md:h-200 xl:h-144 min-[90rem]:h-200">
                            <Image src={photo.image} alt={photo.alt} fill sizes="(min-width: 1280px) 360px, 50vw" className="object-cover" />
                          </div>
                          {photo.label ? <figcaption className="text-[13px] font-semibold leading-[21px] tracking-[-0.2px] text-neutral-9">{photo.label}</figcaption> : null}
                        </figure>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
