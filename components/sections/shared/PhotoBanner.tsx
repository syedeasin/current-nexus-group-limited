import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import { HERO_HEADER_OFFSET } from "@/src/layout/headerOffset";
import { HERO_HEADING_DELAY_MS } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

/** Figma display size on inner pages: H2 up to 1280, 64/72 from 1440. */
export const PAGE_TITLE = "min-[90rem]:text-[64px] min-[90rem]:leading-[72px] min-[90rem]:tracking-[-3px]";

interface PhotoBannerProps {
  eyebrow: string;
  /** A line break is kept from 768 up; on phones the lines run together. */
  heading: string;
  image: string;
  imagePosition?: string;
}

/**
 * Figma "Photo banner" (part 06): a darkened photo that blurs towards its foot,
 * with a dot eyebrow and the page title pinned to the bottom. Heights include
 * the site header: 420 / 448 / 468 / 512 / 540 / 560.
 */
export default function PhotoBanner({ eyebrow, heading, image, imagePosition }: PhotoBannerProps) {
  return (
    <section
      aria-label={heading.replace(/\n/g, " ")}
      data-hero-sentinel
      className={cn(
        "relative flex min-h-420 w-full flex-col justify-end overflow-hidden bg-neutral-1 md:min-h-448 lg:min-h-468 xl:min-h-512 min-[90rem]:min-h-540 min-[100rem]:min-h-560",
        HERO_HEADER_OFFSET
      )}
    >
      {image ? (
        <Image src={image} alt="" aria-hidden="true" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: imagePosition || "center" }} />
      ) : null}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,13,27,0.85)_0%,rgba(10,13,27,0.6)_60%,rgba(10,13,27,0.4)_100%)] lg:bg-[linear-gradient(90deg,rgba(10,13,27,0.96)_0%,rgba(10,13,27,0.88)_30%,rgba(10,13,27,0.55)_60%,rgba(10,13,27,0.2)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[36%] bg-[linear-gradient(180deg,rgba(10,13,27,0.7)_0%,rgba(10,13,27,0)_100%)]" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[72%] bg-[linear-gradient(180deg,rgba(10,13,27,0)_0%,rgba(10,13,27,0.45)_55%,rgba(10,13,27,0.85)_100%)] backdrop-blur-[10px] [mask-image:linear-gradient(180deg,transparent_0%,#000_60%)]"
      />

      <Container className="relative z-10 pt-120 pb-48 md:pb-56 lg:pb-64 xl:pt-168 xl:pb-72 min-[90rem]:pb-80">
        <div className="flex flex-col gap-12">
          <Reveal as="div" delay={0}>
            <p className="flex items-center gap-8 text-[16px] font-medium uppercase leading-[24px] tracking-[-0.4px] text-[#8b94d6]">
              <span aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#7a83cc]/30">
                <span className="size-8 rounded-full bg-[#7a83cc]" />
              </span>
              {eyebrow}
            </p>
          </Reveal>
          <TextReveal delay={HERO_HEADING_DELAY_MS}>
            <Heading level={1} size="h2" className={cn("text-pretty text-white md:whitespace-pre-line", PAGE_TITLE)}>
              {heading}
            </Heading>
          </TextReveal>
        </div>
      </Container>
    </section>
  );
}
