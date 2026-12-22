import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ScrollTimeline from "@/components/motion/ScrollTimeline";
import RichText from "@/components/ui/RichText";
import SectionHeader from "@/components/sections/shared/SectionHeader";
import type { BlockProps } from "@/components/sections/blocks/types";
import { cardBg, sectionBg, SectionButton } from "@/components/sections/service-pages/shared";
import { SOLUTION_PADDING } from "@/components/sections/solutions/styles";
import { cascade, stagger } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/**
 * Challenges / requirements as cards on a vertical timeline (Figma 08, C&I
 * 775:81486). Annotation: on scroll the gold line fills from step 01 down;
 * each number turns navy when the line reaches it, and the line always
 * touches every circle.
 */
export default function CardTimeline({ data, tone }: BlockProps) {
  const steps = entries(data.items).filter(([, item]) => str(item, "title"));
  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("flex flex-col items-center gap-40 lg:gap-56", SOLUTION_PADDING)}>
        <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} centered introClassName="max-w-760" />
        <ScrollTimeline className="flex w-full max-w-880 flex-col">
          {steps.map(([id, item], index) => (
            <Reveal key={id} as="li" delay={stagger(index, cascade(1))} className="group/step flex gap-16 md:gap-28">
              <span aria-hidden="true" className="flex w-36 shrink-0 flex-col items-center md:w-44">
                <span
                  data-timeline-dot
                  className="flex size-36 shrink-0 items-center justify-center rounded-full border border-secondary bg-white text-[13px] leading-[19px] font-semibold text-neutral-1 tabular-nums transition-colors duration-[var(--dur-slow)] ease-[var(--ease-out)] group-data-reached/step:border-neutral-1 group-data-reached/step:bg-neutral-1 group-data-reached/step:text-secondary motion-reduce:transition-none md:size-44 md:text-[14px] md:leading-[20px]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span data-timeline-line className="relative w-2 flex-1 bg-[#dbdbe3] group-last/step:hidden">
                  <span className="absolute inset-0 origin-top scale-y-(--fill,0) bg-secondary" />
                </span>
              </span>
              <div className="min-w-0 flex-1 pb-16 group-last/step:pb-0 md:pb-24">
                <div className={cn("flex flex-col gap-10 rounded-16 px-20 py-20 md:px-28 md:py-24", cardBg(tone))}>
                  <h3 className="text-[18px] leading-[26px] font-semibold tracking-[-0.5px] text-neutral-1 md:text-[20px] md:leading-[28px] md:tracking-[-0.8px]">
                    {str(item, "title")}
                  </h3>
                  <RichText text={str(item, "description")} className="text-[15px] leading-[24px] font-normal tracking-normal text-neutral-3 md:text-[16px] md:leading-[26px]" />
                </div>
              </div>
            </Reveal>
          ))}
        </ScrollTimeline>
        {str(data, "ctaLabel") ? (
          <Reveal as="div" delay={cascade(1)}>
            <SectionButton data={data} />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
