import { createElement } from "react";
import { getTranslations } from "next-intl/server";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import ArrowLink from "@/components/ui/ArrowLink";
import Reveal from "@/components/ui/Reveal";
import { BODY_TEXT, toParagraphs } from "@/components/ui/RichText";
import AboutHeader, { ABOUT_COLUMN } from "@/components/sections/about/why-choose-cnx/AboutHeader";
import { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { cascade, stagger } from "@/lib/motion/timing";
import { pageIcon } from "@/lib/page-content/icons";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/** About Us → "Who we are": three capability photos, the story and "Our Business at a Glance". */
export default async function WhoWeAre() {
  const t = await getTranslations("about.whyChooseCnx.whoWeAre");
  const cards = entries(t.raw("cards" as never)).map(([id, card]) => ({
    id,
    icon: str(card, "icon"),
    title: str(card, "title"),
    image: str(card, "image"),
    imageAlt: str(card, "imageAlt"),
  }));
  const stats = entries(t.raw("stats" as never)).map(([id, stat]) => ({
    id,
    value: str(stat, "value"),
    suffix: str(stat, "suffix"),
    label: str(stat, "label"),
  }));

  return (
    <section aria-label={t("heading").replace(/\n/g, " ")} className="w-full bg-white">
      <Container className={SECTION_PADDING}>
        <div className={cn("flex flex-col gap-48 md:gap-64", ABOUT_COLUMN)}>
          <div className="flex flex-col items-center gap-20">
            <AboutHeader eyebrow={t("eyebrow")} heading={t("heading")} centered />
            <Reveal as="div" delay={cascade(2)} className="flex flex-col items-center gap-16">
              <p className="max-w-760 text-pretty text-center text-[16px] leading-[22px] tracking-[-0.3px] text-neutral-4 md:text-[17px] md:leading-[24px] lg:text-[18px] lg:leading-[25px] min-[90rem]:text-[20px] min-[90rem]:leading-[28px]">
                {t("lead")}
              </p>
              <ArrowLink href={t("ctaHref")} label={t("cta")} />
            </Reveal>
          </div>

          {cards.length > 0 ? (
            <ul className="grid gap-16 lg:grid-cols-3 lg:gap-24">
              {cards.map((card, index) => (
                <Reveal key={card.id} as="li" delay={stagger(index, cascade(2))} className="flex flex-col overflow-hidden rounded-24 bg-surface-2">
                  <div className="relative h-200 w-full bg-neutral-10 md:h-260">
                    {card.image ? <Image src={card.image} alt={card.imageAlt} fill sizes="(min-width: 1024px) 384px, 92vw" className="object-cover" /> : null}
                  </div>
                  <div className="flex flex-1 items-center gap-16 p-20 md:px-28 md:py-24">
                    <span aria-hidden="true" className="flex size-44 shrink-0 items-center justify-center rounded-12 border border-neutral-10 bg-white text-neutral-1">
                      {createElement(pageIcon(card.icon), { size: 20, strokeWidth: 1.5 })}
                    </span>
                    <h3 className="max-w-220 text-pretty text-[16px] font-semibold leading-[23px] tracking-[-0.4px] text-neutral-1 md:max-lg:max-w-none md:text-[17px] md:leading-[25px] xl:text-[18px] xl:leading-[26px]">
                      {card.title}
                    </h3>
                  </div>
                </Reveal>
              ))}
            </ul>
          ) : null}

          <Reveal as="div" delay={cascade(0)} className="grid gap-20 lg:grid-cols-2 lg:gap-64">
            {toParagraphs(t("body")).map((paragraph) => (
              <p key={paragraph} className={cn(BODY_TEXT, "text-pretty text-neutral-4 md:leading-[26px]")}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="flex flex-col gap-24">
            <Reveal as="div" delay={cascade(0)}>
              <h3 className="text-[16px] font-semibold leading-[20px] tracking-[-0.4px] text-neutral-1">{t("glanceTitle")}</h3>
            </Reveal>
            <Reveal as="div" delay={cascade(1)}>
              {/* 1px gaps over a grey ground draw the lines between the figures. */}
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-16 bg-neutral-10 lg:grid-cols-4 lg:rounded-20">
                {stats.map((stat) => (
                  <div key={stat.id} className="flex flex-col bg-surface-2 p-20 md:p-28 lg:p-32">
                    <dt className="order-2 mt-6">
                      <span className="block text-[15px] font-semibold leading-[24px] tracking-[-0.4px] text-neutral-1">{stat.suffix}</span>
                      <span className="block text-[14px] leading-[22px] tracking-[-0.2px] text-neutral-5">{stat.label}</span>
                    </dt>
                    <dd className="text-[28px] font-semibold leading-[32px] tracking-[-1.2px] text-neutral-1 md:text-[34px] md:leading-[39px] lg:text-[38px] lg:leading-[43px] xl:text-[42px] xl:leading-[48px] min-[90rem]:text-[48px] min-[90rem]:leading-[55px]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
