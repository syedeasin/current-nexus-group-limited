import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import RichText from "@/components/ui/RichText";
import SectionHeader, { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { cascade } from "@/lib/motion/timing";
import { str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

/** Technical documents: copy and a button beside a photo; `tall` is the HJT page's narrower, taller photo (Figma Template B). */
export default function Documents({ data, tall = false }: { data: MessageTree; tall?: boolean }) {
  const image = str(data, "image");
  return (
    <section aria-label={str(data, "heading")} className="w-full bg-surface-2">
      <Container className={cn("flex flex-col gap-32 md:gap-40 lg:flex-row lg:items-center lg:gap-48 xl:gap-80", SECTION_PADDING)}>
        <div className="flex min-w-0 flex-1 flex-col gap-20">
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} />
          <Reveal as="div" delay={cascade(2)}>
            <RichText text={str(data, "body")} className="gap-16" />
          </Reveal>
          {str(data, "ctaLabel") && str(data, "ctaHref") ? (
            <Reveal as="div" delay={cascade(3)} className="pt-20">
              <Button href={str(data, "ctaHref")} className="w-full min-[481px]:w-fit">
                {str(data, "ctaLabel")}
                <ArrowRight size={BUTTON_ICON_SIZE} />
              </Button>
            </Reveal>
          ) : null}
        </div>
        {image ? (
          <Reveal
            variant="scale"
            delay={cascade(2)}
            className={cn(
              "relative w-full shrink-0 overflow-hidden rounded-16 bg-white",
              tall ? "aspect-[480/564] lg:w-[38%] xl:w-[36.4%]" : "aspect-[520/502] lg:w-[40.2%] xl:w-[39.4%]"
            )}
          >
            <Image src={image} alt={str(data, "imageAlt")} fill sizes="(min-width: 1280px) 520px, (min-width: 1024px) 360px, 90vw" className="object-cover" />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
