import { getTranslations } from "next-intl/server";
import { MapPin } from "lucide-react";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import { BODY_TEXT } from "@/components/ui/RichText";
import AboutHeader, { ABOUT_COLUMN } from "@/components/sections/about/why-choose-cnx/AboutHeader";
import { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/** About Us → "Project case": one project on a large photo and its three figures. */
export default async function CaseStudy() {
  const t = await getTranslations("about.whyChooseCnx.caseStudy");
  const facts = entries(t.raw("facts" as never))
    .map(([id, fact]) => ({ id, value: str(fact, "value"), label: str(fact, "label") }))
    .filter((fact) => fact.value);

  return (
    <section aria-label={t("heading").replace(/\n/g, " ")} className="w-full bg-white">
      <Container className={SECTION_PADDING}>
        <div className={cn("flex flex-col gap-40 md:gap-56", ABOUT_COLUMN)}>
          <AboutHeader eyebrow={t("eyebrow")} heading={t("heading")} centered />
          <Reveal as="div" delay={cascade(2)}>
            <article className="relative flex min-h-520 flex-col justify-end overflow-hidden rounded-[28px] bg-neutral-1 p-20 md:min-h-480 md:p-32 lg:min-h-500 xl:min-h-520 min-[100rem]:min-h-560">
              <Image src={t("backgroundImage")} alt={t("backgroundImageAlt")} fill sizes="(min-width: 1280px) 1200px, 170vw" className="object-cover" />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[78%] backdrop-blur-[10px] [mask-image:linear-gradient(180deg,transparent_0%,#000_55%)] md:h-[70%]"
              />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[82%] bg-[linear-gradient(180deg,rgba(10,13,27,0)_0%,rgba(10,13,27,0.6)_46%,rgba(10,13,27,0.92)_100%)]" />
              {t("location") ? (
                <p className="absolute top-20 left-20 flex items-center gap-10 rounded-full border border-white bg-neutral-1 px-18 py-10 text-[13px] font-semibold leading-[21px] tracking-[-0.2px] text-white md:top-32 md:left-32">
                  <MapPin size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-secondary" />
                  {t("location")}
                </p>
              ) : null}
              <div className="relative flex max-w-700 flex-col gap-12 lg:max-xl:max-w-640">
                <h3 className="text-pretty text-[22px] font-semibold leading-[26px] tracking-[-0.9px] text-white md:text-[24px] md:leading-[28px] lg:text-[26px] lg:leading-[31px] xl:text-[28px] xl:leading-[33px] min-[90rem]:text-[32px] min-[90rem]:leading-[37px] min-[90rem]:tracking-[-1.4px]">
                  {t("title")}
                </h3>
                <p className={cn(BODY_TEXT, "text-pretty text-neutral-9")}>{t("body")}</p>
              </div>
            </article>
          </Reveal>

          {facts.length > 0 ? (
            <Reveal as="div" delay={cascade(1)}>
              <dl className="grid md:grid-cols-3">
                {facts.map((fact) => (
                  <div
                    key={fact.id}
                    className="flex flex-col gap-8 border-neutral-1 py-20 not-first:border-t first:pt-0 last:pb-0 md:border-neutral-10 md:py-0 md:not-first:border-t-0 md:not-first:border-l md:not-first:pl-24 md:not-last:pr-20 lg:not-first:pl-40"
                  >
                    <dt className={cn(BODY_TEXT, "order-2 text-pretty text-neutral-4")}>{fact.label}</dt>
                    <dd className="text-[36px] font-semibold leading-[41px] tracking-[-1.8px] text-neutral-1 md:text-[40px] md:leading-[50px] md:tracking-[-2px] lg:text-[48px] lg:leading-[55px] xl:text-[56px] xl:leading-[64px] xl:tracking-[-3px] min-[90rem]:text-[64px] min-[90rem]:leading-[73px]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
