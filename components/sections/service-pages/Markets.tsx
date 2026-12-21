import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import RichText from "@/components/ui/RichText";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import type { BlockProps } from "@/components/sections/blocks/ContentBlocks";
import { cardBg, sectionBg, SectionButton } from "@/components/sections/service-pages/shared";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

/** Markets (Figma Template C, Revamping): heading with copy and a button at the right, then one card with a column per market. */
export default function Markets({ data, tone }: BlockProps) {
  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("flex flex-col", SECTION_GAP, SECTION_PADDING)}>
        <div className="flex flex-col gap-20 lg:flex-row lg:items-end lg:gap-64">
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} className="min-w-0 lg:flex-1" />
          <Reveal as="div" delay={cascade(2)} className="flex flex-col gap-40 lg:w-320 lg:shrink-0 lg:gap-32 min-[90rem]:w-360">
            <RichText text={str(data, "intro")} />
            <SectionButton data={data} />
          </Reveal>
        </div>
        <Reveal
          as="div"
          delay={cascade(1)}
          className={cn("flex flex-col divide-y divide-neutral-9 rounded-16 p-24 md:p-32 lg:flex-row lg:divide-x lg:divide-y-0 lg:p-40", cardBg(tone))}
        >
          {entries(data.items).map(([id, item]) => (
            <div key={id} className="flex min-w-0 flex-1 flex-col gap-12 py-24 first:pt-0 last:pb-0 md:py-32 lg:px-40 lg:py-0 lg:first:pl-0 lg:last:pr-0">
              <div className="flex items-center gap-12">
                {str(item, "image") ? <Image src={str(item, "image")} alt="" width={36} height={24} unoptimized className="h-24 w-36 shrink-0" /> : null}
                <h3 className="text-h5 font-semibold text-neutral-1 lg:text-h4">{str(item, "title")}</h3>
              </div>
              <RichText text={str(item, "description")} />
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
