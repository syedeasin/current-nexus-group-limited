import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import RichText from "@/components/ui/RichText";
import SectionHeader from "@/components/sections/shared/SectionHeader";
import type { BlockProps } from "@/components/sections/blocks/types";
import { cardBg, sectionBg, SectionButton } from "@/components/sections/service-pages/shared";
import { SOLUTION_PADDING } from "@/components/sections/solutions/styles";
import { cascade, stagger } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/**
 * Four numbered cards in a row (Figma 08): Off-grid power requirements
 * (centred header, button under the cards) and Project Financing scope
 * (`left` header, outlined cards with a gold number ring). Two by two from
 * 768 to 1280, one column on phones.
 */
export default function NumberCards({ data, tone, left = false }: BlockProps & { left?: boolean }) {
  const items = entries(data.items).filter(([, item]) => str(item, "title"));
  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("flex flex-col gap-32 md:gap-40 xl:gap-48", SOLUTION_PADDING)}>
        <SectionHeader
          eyebrow={str(data, "eyebrow")}
          heading={str(data, "heading")}
          intro={str(data, "intro")}
          centered={!left}
          introClassName={left ? "max-w-640" : "max-w-760"}
        />
        <ul className={cn("grid gap-16 md:grid-cols-2 md:gap-20 xl:gap-24", items.length >= 4 && "min-[90rem]:grid-cols-4", left && "mx-auto w-full")}>
          {items.map(([id, item], index) => (
            <Reveal
              key={id}
              as="li"
              delay={stagger(index, cascade(1))}
              className={cn("flex flex-col gap-20 rounded-16 p-24 md:p-28 min-[90rem]:p-24", cardBg(tone), left && "border border-neutral-10 bg-surface-2")}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-40 items-center justify-center rounded-full text-[13px] leading-[20px] font-semibold text-neutral-1 tabular-nums",
                  left ? "border-[1.5px] border-secondary" : "border border-neutral-10 bg-white"
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-10">
                <h3 className="text-[18px] leading-[26px] font-semibold tracking-[-0.5px] text-pretty text-neutral-1 md:text-[20px] md:leading-[28px] md:tracking-[-0.8px]">{str(item, "title")}</h3>
                <RichText text={str(item, "description")} className="text-[15px] leading-[23px]" />
              </div>
            </Reveal>
          ))}
        </ul>
        {str(data, "ctaLabel") ? (
          <Reveal as="div" delay={cascade(1)} className={cn(!left && "flex justify-center")}>
            <SectionButton data={data} />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
