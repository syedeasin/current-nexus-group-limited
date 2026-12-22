import { CircleCheck } from "lucide-react";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import RichText from "@/components/ui/RichText";
import SectionHeader from "@/components/sections/shared/SectionHeader";
import type { BlockProps } from "@/components/sections/blocks/types";
import { sectionBg, SectionButton } from "@/components/sections/service-pages/shared";
import { SOLUTION_PADDING } from "@/components/sections/solutions/styles";
import { pageIcon } from "@/lib/page-content/icons";
import { cascade, stagger } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

/** Heading and copy left, an outlined list with icon tiles right (Figma 08, Project Financing 701:137992). */
export function IconListSplit({ data, tone }: BlockProps) {
  const items = entries(data.items).filter(([, item]) => str(item, "title"));
  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("grid gap-32 md:gap-40 lg:grid-cols-[minmax(0,360fr)_minmax(0,500fr)] lg:gap-48 xl:grid-cols-[minmax(0,454fr)_minmax(0,634fr)] xl:gap-80", SOLUTION_PADDING)}>
        <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} />
        <Reveal as="div" delay={cascade(2)}>
          <ul className="flex flex-col rounded-16 border border-neutral-10 bg-surface-2 px-20 md:px-32">
            {items.map(([id, item], index) => {
              const Icon = pageIcon(str(item, "icon"));
              return (
                <li key={id} className={cn("flex gap-16 py-24 md:gap-20 md:py-28", index > 0 && "border-t border-neutral-10")}>
                  <span aria-hidden="true" className="flex size-44 shrink-0 items-center justify-center rounded-12 bg-[#eaedf8] text-primary">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <div className="flex min-w-0 flex-col gap-8">
                    <h3 className="text-[18px] leading-[26px] font-semibold tracking-[-0.5px] text-neutral-1">{str(item, "title")}</h3>
                    <RichText text={str(item, "description")} className="text-[15px] leading-[23px]" />
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

/** Photo background, heading left, four navy cards with a gold number ring (Figma 08, Project Financing 701:138060). */
export function PhotoCardsBand({ data }: { data: MessageTree }) {
  const items = entries(data.items).filter(([, item]) => str(item, "title"));
  const image = str(data, "image");
  return (
    <section aria-label={str(data, "heading")} className="relative w-full overflow-hidden bg-neutral-1">
      {image ? <Image src={image} alt="" fill sizes="100vw" className="object-cover" /> : null}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,13,27,0.82)_0%,rgba(10,13,27,0.6)_50%,rgba(10,13,27,0.85)_100%)]" />
      <Container className={cn("relative flex flex-col gap-32 md:gap-40 xl:gap-48", SOLUTION_PADDING)}>
        <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} dark className="max-w-720" />
        <ul className="grid gap-16 md:grid-cols-2 md:gap-20 xl:gap-24 min-[90rem]:grid-cols-4">
          {items.map(([id, item], index) => (
            <Reveal key={id} as="li" delay={stagger(index, cascade(1))} className="flex flex-col gap-20 rounded-16 border border-white/20 bg-neutral-1/90 p-24 md:p-28">
              <span aria-hidden="true" className="flex size-40 items-center justify-center rounded-full border-[1.5px] border-secondary text-[13px] leading-[20px] font-semibold text-secondary tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[18px] leading-[26px] font-semibold tracking-[-0.5px] text-pretty text-white md:text-[20px] md:leading-[28px] md:tracking-[-0.8px]">{str(item, "title")}</h3>
              <RichText text={str(item, "description")} className="text-[15px] leading-[23px] text-neutral-8" />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Split header, then a white card of check items in two columns with a note under a rule, then the button (Figma 08, Project Financing 701:138196). */
export function ChecklistCard({ data, tone }: BlockProps) {
  const items = entries(data.items)
    .map(([id, item]) => ({ id, text: str(item, "text") }))
    .filter((item) => item.text);
  return (
    <section aria-label={str(data, "heading")} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("flex flex-col gap-32 md:gap-40", SOLUTION_PADDING)}>
        <div className="grid gap-20 lg:grid-cols-[minmax(0,600fr)_minmax(0,560fr)] lg:gap-48 xl:gap-80">
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} />
          {str(data, "intro") ? (
            <Reveal as="div" delay={cascade(2)} className="lg:pt-36">
              <RichText text={str(data, "intro")} />
            </Reveal>
          ) : null}
        </div>
        <Reveal as="div" delay={cascade(2)} className={cn("flex flex-col rounded-16 border border-neutral-10 p-24 md:p-40", tone === "muted" ? "bg-white" : "bg-surface-2")}>
          <ul className="grid gap-y-16 md:grid-cols-2 md:gap-x-48">
            {items.map((item) => (
              <li key={item.id} className="flex items-start gap-12 text-[15px] leading-[23px] font-medium text-neutral-2">
                <CircleCheck size={20} strokeWidth={1.75} aria-hidden="true" className="mt-2 shrink-0 text-secondary" />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
          {str(data, "note") ? (
            <div className="mt-28 border-t border-neutral-10 pt-24">
              <RichText text={str(data, "note")} className="max-w-760 text-[15px] leading-[23px]" />
            </div>
          ) : null}
        </Reveal>
        {str(data, "ctaLabel") ? (
          <Reveal as="div" delay={cascade(1)}>
            <SectionButton data={data} />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
