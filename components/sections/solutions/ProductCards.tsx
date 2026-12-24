import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ArrowLink from "@/components/ui/ArrowLink";
import RichText from "@/components/ui/RichText";
import SectionHeader from "@/components/sections/shared/SectionHeader";
import type { BlockProps } from "@/components/sections/blocks/types";
import { sectionBg } from "@/components/sections/service-pages/shared";
import { SOLUTION_PADDING } from "@/components/sections/solutions/styles";
import { cascade, stagger } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

function tags(text: string): string[] {
  return text
    .split(/\s*[,·]\s*/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

/**
 * Product entry cards with tag chips (Figma 08). `open` (Residential): the
 * product on a grey tile, copy below. `boxed` (Utilities, VPP): a bordered
 * white card, product on a soft grey gradient. `split` puts the heading left
 * and the intro right.
 */
export default function ProductCards({ data, tone, variant, split = false }: BlockProps & { variant: "open" | "boxed"; split?: boolean }) {
  const items = entries(data.items).filter(([, item]) => str(item, "title"));
  const heading = str(data, "heading");
  const boxed = variant === "boxed";

  return (
    <section aria-label={heading} className={cn("w-full", sectionBg(tone))}>
      <Container className={cn("flex flex-col gap-32 md:gap-40 xl:gap-48", SOLUTION_PADDING)}>
        {split ? (
          <div className="grid gap-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-end lg:gap-48 xl:gap-80">
            <SectionHeader eyebrow={str(data, "eyebrow")} heading={heading} />
            {str(data, "intro") ? (
              <Reveal as="div" delay={cascade(2)}>
                <RichText text={str(data, "intro")} className="font-normal tracking-normal text-neutral-4" />
              </Reveal>
            ) : null}
          </div>
        ) : (
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={heading} intro={str(data, "intro")} centered introClassName="max-w-760" introMaxExtraLines={0} />
        )}
        <ul className={cn("mx-auto grid w-full gap-16 md:grid-cols-2 lg:gap-20 xl:gap-24", items.length >= 3 && "xl:grid-cols-3", boxed && "max-w-1200")}>
          {items.map(([id, item], index) => (
            <Reveal
              key={id}
              as="li"
              delay={stagger(index, cascade(1))}
              className={cn("flex flex-col", boxed ? "overflow-hidden rounded-16 border border-neutral-10 bg-white" : "gap-16 md:gap-20")}
            >
              <div
                className={cn(
                  "relative w-full overflow-hidden",
                  boxed ? "aspect-[414/476] max-h-476 bg-[linear-gradient(180deg,#f8f8f8_0%,#eeeef2_100%)]" : "aspect-[335/268] rounded-16 bg-surface-2 md:aspect-[312/250] xl:aspect-[424/339]"
                )}
              >
                <Image src={str(item, "image")} alt={str(item, "imageAlt")} fill sizes="(min-width: 1280px) 424px, (min-width: 768px) 46vw, 90vw" className="object-contain p-24" />
              </div>
              <div className={cn("flex flex-1 flex-col gap-12", boxed && "p-24")}>
                <h3 className="text-[20px] leading-[28px] font-semibold tracking-[-0.8px] text-neutral-1 md:text-[24px] md:leading-[32px] md:tracking-[-1.3px]">{str(item, "title")}</h3>
                <RichText text={str(item, "description")} />
                {tags(str(item, "specs")).length > 0 ? (
                  <ul className="flex flex-wrap gap-8" aria-label={str(item, "title")}>
                    {tags(str(item, "specs")).map((tag) => (
                      <li key={tag} className={cn("rounded-full px-12 py-4 text-[13px] leading-[20px] font-medium text-neutral-2", boxed || tone === "muted" ? "bg-surface-2" : "bg-[#f1f1f3]")}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-auto pt-8">
                  <ArrowLink href={str(item, "href")} label={str(item, "linkLabel")} fallbackHref={str(item, "fallbackHref") || undefined} />
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
