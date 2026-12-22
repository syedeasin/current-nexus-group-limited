import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import RichText from "@/components/ui/RichText";
import SectionHeader from "@/components/sections/shared/SectionHeader";
import type { BlockTone } from "@/components/sections/blocks/types";
import { SectionButton } from "@/components/sections/service-pages/shared";
import { SOLUTION_PADDING_80 } from "@/components/sections/solutions/styles";
import { cascade, stagger } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

const SECTION: Record<BlockTone, string> = { white: "bg-white", muted: "bg-surface-2", dark: "bg-neutral-1" };
const CARD: Record<BlockTone, string> = {
  white: "bg-surface-2",
  muted: "bg-white",
  dark: "border border-white/10 bg-white/5",
};

/**
 * Photo beside four numbered cards in a 2 × 2 grid (Figma 08: Solutions
 * sourcing 764:2, Residential why 756:96621, Supply chain support 805:20160).
 * Photo on top from tablet down; cards single column at 1024 and on phones.
 */
export default function PhotoCards({ data, tone }: { data: MessageTree; tone: BlockTone }) {
  const dark = tone === "dark";
  const items = entries(data.items).filter(([, item]) => str(item, "title"));
  const image = str(data, "image");
  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", SECTION[tone])}>
      <Container className={cn("flex flex-col gap-32 md:gap-40 xl:gap-48", SOLUTION_PADDING_80)}>
        <div className="flex flex-col items-center gap-24 md:gap-28">
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} dark={dark} centered introClassName="max-w-720" />
          {str(data, "ctaLabel") ? (
            <Reveal as="div" delay={cascade(3)} className="w-full min-[481px]:w-fit">
              <SectionButton data={data} />
            </Reveal>
          ) : null}
        </div>
        <div className="flex flex-col gap-20 md:gap-24 lg:flex-row">
          {image ? (
            <Reveal
              variant="scale"
              delay={cascade(1)}
              className="relative aspect-[335/251] w-full shrink-0 overflow-hidden rounded-16 bg-neutral-10 md:aspect-[4/3] lg:aspect-auto lg:w-300 xl:w-344 min-[90rem]:w-384 min-[100rem]:w-424"
            >
              <Image src={image} alt={str(data, "imageAlt")} fill sizes="(min-width: 1024px) 424px, 100vw" className="object-cover" />
            </Reveal>
          ) : null}
          <ul className="grid flex-1 gap-16 md:grid-cols-2 md:gap-24 lg:grid-cols-1 lg:gap-20 xl:grid-cols-2 xl:gap-24">
            {items.map(([id, item], index) => (
              <Reveal key={id} as="li" delay={stagger(index, cascade(2))} className={cn("flex flex-col gap-12 rounded-16 p-24 xl:p-32", CARD[tone])}>
                <div className="flex flex-col gap-8">
                  <span className={cn("text-[24px] leading-[32px] font-semibold tracking-[-1.3px] tabular-nums", dark ? "text-secondary" : "text-neutral-4")}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={cn("text-[20px] leading-[28px] font-semibold tracking-[-0.8px] text-pretty md:text-[24px] md:leading-[32px] md:tracking-[-1.3px]", dark ? "text-white" : "text-neutral-1")}>
                    {str(item, "title")}
                  </h3>
                </div>
                <RichText text={str(item, "description")} className={dark ? "text-neutral-8" : undefined} />
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
