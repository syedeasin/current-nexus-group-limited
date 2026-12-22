import { getLocale } from "next-intl/server";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ArrowLink from "@/components/ui/ArrowLink";
import RichText from "@/components/ui/RichText";
import SectionHeader from "@/components/sections/shared/SectionHeader";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "@/components/icons/ArrowRight";
import type { BlockProps } from "@/components/sections/blocks/types";
import { cardBg, sectionBg } from "@/components/sections/service-pages/shared";
import { caseRequirements, sectionCases } from "@/components/sections/solutions/caseStudies";
import { SOLUTION_PADDING } from "@/components/sections/solutions/styles";
import { CARD_IMAGE_ZOOM } from "@/lib/motion/interactions";
import { cascade, stagger } from "@/lib/motion/timing";
import { str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/**
 * Selected projects as wide rows: photo, location, title and requirements,
 * then CNX's supply scope and a link (Figma 08, Renewable Projects 775:84053).
 * The rows are the newest published Case Studies posts.
 */
export default async function ProjectRows({ data, tone }: BlockProps) {
  const cases = await sectionCases(await getLocale(), data);
  if (cases.length === 0) return null;
  const heading = str(data, "heading");

  return (
    <section aria-label={heading} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("flex flex-col gap-32 md:gap-40 lg:gap-56", SOLUTION_PADDING)}>
        <div className="grid gap-20 lg:grid-cols-2 lg:items-end lg:gap-48 xl:gap-80">
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={heading} />
          <Reveal as="div" delay={cascade(2)} className="flex flex-col items-start gap-20">
            {str(data, "intro") ? <RichText text={str(data, "intro")} className="font-normal tracking-normal" /> : null}
            <ArrowLink href={str(data, "linkHref")} label={str(data, "linkLabel")} />
          </Reveal>
        </div>
        <ul className="flex flex-col gap-16 md:gap-24">
          {cases.map((item, index) => {
            const requirements = caseRequirements(item);
            return (
              <Reveal
                key={item.href}
                as="li"
                delay={stagger(index, cascade(1))}
                className={cn(
                  "group grid gap-20 rounded-20 p-16 md:p-24 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-center lg:gap-32 xl:grid-cols-[260px_minmax(0,1fr)_260px] xl:gap-36 min-[90rem]:grid-cols-[300px_minmax(0,1fr)_260px] min-[90rem]:gap-40 min-[100rem]:grid-cols-[320px_minmax(0,1fr)_280px]",
                  cardBg(tone)
                )}
              >
                <div className="relative h-190 overflow-hidden rounded-[14px] bg-neutral-10 md:h-300 lg:row-span-2 lg:h-220 xl:row-span-1 xl:h-200 min-[90rem]:h-210 min-[100rem]:h-220">
                  {item.coverImage ? <Image src={item.coverImage} alt="" fill sizes="(min-width: 1024px) 320px, 100vw" className={cn("object-cover", CARD_IMAGE_ZOOM)} /> : null}
                </div>
                <div className="flex min-w-0 flex-col gap-8">
                  {item.details.location ? <p className="text-[14px] leading-[1.5] font-medium text-[#6b6e7b]">{item.details.location}</p> : null}
                  <h3 className="text-[18px] leading-[25px] font-semibold text-pretty text-neutral-1 xl:text-[21px] xl:leading-[29px] min-[100rem]:text-[22px] min-[100rem]:leading-[31px]">
                    {item.title}
                  </h3>
                  {requirements ? <p className="text-[15px] leading-[1.5] text-neutral-3">{requirements}</p> : null}
                </div>
                <div className="flex flex-col items-start gap-6">
                  {item.details.products ? (
                    <>
                      <p className="text-[12px] leading-[1.5] font-semibold text-[#6b6e7b] uppercase">{str(data, "scopeLabel")}</p>
                      <p className="text-[15px] leading-[1.5] font-medium text-neutral-1">{item.details.products}</p>
                    </>
                  ) : null}
                  <Link
                    href={item.href}
                    className="mt-4 inline-flex items-center gap-8 rounded-4 text-[16px] leading-[1.5] font-semibold text-primary transition-colors hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                  >
                    {str(data, "cardLinkLabel")}
                    <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-2 motion-reduce:transition-none" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
