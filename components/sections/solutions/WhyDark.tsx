import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/sections/shared/SectionHeader";
import WhyDarkList, { type WhyReason } from "@/components/sections/solutions/WhyDarkList";
import { pageIcon } from "@/lib/page-content/icons";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

/**
 * "Why choose CNX" on navy (Figma 08, C&I 775:81537, Off-grid 756:94761):
 * centred header, or heading left and intro right when there is an intro;
 * photo beside an accordion with numbers, or icons when the items have one.
 */
export default function WhyDark({ data }: { data: MessageTree }) {
  const reasons: WhyReason[] = entries(data.items)
    .filter(([, item]) => str(item, "title"))
    .map(([id, item], index) => {
      const icon = str(item, "icon");
      const Icon = icon ? pageIcon(icon) : null;
      return {
        id,
        title: str(item, "title"),
        description: str(item, "description"),
        marker: Icon ? <Icon size={28} strokeWidth={1.75} className="text-secondary" /> : String(index + 1).padStart(2, "0"),
      };
    });
  const intro = str(data, "intro");

  return (
    <section aria-label={str(data, "heading")} className="w-full bg-neutral-1">
      <Container className="flex flex-col gap-40 py-80 lg:gap-48 lg:py-96 xl:py-120">
        {intro ? (
          <div className="grid gap-20 lg:grid-cols-2 lg:items-end lg:gap-48 xl:gap-80 min-[90rem]:gap-120">
            <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} dark />
            <Reveal as="div" delay={cascade(2)}>
              <p className="max-w-600 text-[16px] leading-[24px] font-medium tracking-[-0.5px] text-neutral-9">{intro}</p>
            </Reveal>
          </div>
        ) : (
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} dark centered className={cn("mx-auto max-w-1040")} />
        )}
        <Reveal as="div" delay={cascade(3)}>
          <WhyDarkList reasons={reasons} image={str(data, "image")} imageAlt={str(data, "imageAlt")} />
        </Reveal>
      </Container>
    </section>
  );
}
