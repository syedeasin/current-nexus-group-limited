import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import RichText from "@/components/ui/RichText";
import SectionHeader, { SECTION_GAP, SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

/** Applications as photo and copy rows that swap sides (Figma Template B, TOPCon page). */
export default function ApplicationRows({ data }: { data: MessageTree }) {
  return (
    <section aria-label={str(data, "heading")} className="w-full bg-white">
      <Container className={cn("flex flex-col", SECTION_GAP, SECTION_PADDING)}>
        <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={str(data, "intro")} centered />
        <div className="flex flex-col gap-40 lg:gap-64">
          {entries(data.rows).map(([id, row], index) => (
            <article key={id} className="grid items-center gap-20 lg:grid-cols-2 lg:gap-48 xl:gap-80">
              <Reveal variant="scale" delay={cascade(1)} className={cn("relative aspect-[5/3] w-full overflow-hidden rounded-16 bg-surface-2", index % 2 === 1 && "lg:order-2")}>
                <Image src={str(row, "image")} alt={str(row, "imageAlt")} fill sizes="(min-width: 1280px) 620px, (min-width: 1024px) 424px, 90vw" className="object-cover" />
              </Reveal>
              <Reveal as="div" delay={cascade(2)} className="flex flex-col gap-12">
                <h3 className="text-h4 font-semibold text-pretty text-neutral-1">{str(row, "title")}</h3>
                <RichText text={str(row, "description")} className="lg:max-w-560" />
              </Reveal>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
