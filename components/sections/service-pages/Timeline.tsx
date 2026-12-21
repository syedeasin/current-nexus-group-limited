import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import RichText, { CAPTION_TEXT } from "@/components/ui/RichText";
import SectionHeader, { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import type { BlockProps } from "@/components/sections/blocks/ContentBlocks";
import { sectionBg, SectionButton } from "@/components/sections/service-pages/shared";
import { cascade, stagger } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/** Development process (Figma Template C, ODM): heading and button beside a numbered timeline. */
export default function Timeline({ data, tone }: BlockProps) {
  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", sectionBg(tone))}>
      <Container
        className={cn(
          "grid gap-32 md:gap-40 lg:grid-cols-[minmax(0,428fr)_minmax(0,420fr)] lg:items-start lg:gap-48 xl:grid-cols-[minmax(0,516fr)_minmax(0,500fr)] xl:gap-64 min-[90rem]:grid-cols-[minmax(0,500fr)_minmax(0,620fr)] min-[90rem]:gap-80 min-[100rem]:grid-cols-[minmax(0,560fr)_minmax(0,680fr)]",
          SECTION_PADDING
        )}
      >
        <div className="flex flex-col gap-40">
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} />
          <Reveal as="div" delay={cascade(3)}>
            <SectionButton data={data} />
          </Reveal>
        </div>
        <ol>
          {entries(data.steps).map(([id, step], index) => (
            <Reveal key={id} as="li" delay={stagger(index, cascade(1))} className="group/step flex gap-16 md:gap-24">
              <span aria-hidden="true" className="flex w-40 shrink-0 flex-col items-center">
                <span className={cn(CAPTION_TEXT, "flex size-40 shrink-0 items-center justify-center rounded-full border-[1.5px] border-primary font-semibold text-primary tabular-nums")}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="w-1 flex-1 bg-neutral-9 group-last/step:hidden" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-8 pt-6 pb-32 group-last/step:pb-0">
                <h3 className="text-h5 font-semibold text-neutral-1">{str(step, "title")}</h3>
                <RichText text={str(step, "description")} />
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
