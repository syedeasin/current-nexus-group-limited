import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import { HERO_HEADER_OFFSET } from "@/src/layout/headerOffset";
import { HERO_HEADING_DELAY_MS } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

/**
 * Banner of the Solar Panels / BESS collection pages (Figma Template A):
 * 440px on phones, 460 on tablets, 588 from 1280, header included, with the
 * eyebrow and H1 pinned to the bottom.
 */
export default function CollectionHero({ eyebrow, heading, image }: { eyebrow: string; heading: string; image: string }) {
  return (
    <section
      aria-label={heading}
      data-hero-sentinel
      className={cn("relative flex min-h-440 w-full flex-col justify-end overflow-hidden bg-neutral-1 md:min-h-460 xl:min-h-588", HERO_HEADER_OFFSET)}
    >
      <Image src={image} alt="" aria-hidden="true" fill priority sizes="100vw" className="object-cover object-[70%_center] lg:object-center" />
      {/* Dark from the bottom on phones and tablets, from the bottom left on desktop. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,13,27,0.96)_0%,rgba(10,13,27,0.92)_20%,rgba(10,13,27,0.82)_35%,rgba(10,13,27,0.62)_48%,rgba(10,13,27,0.38)_60%,rgba(10,13,27,0.18)_72%,rgba(10,13,27,0.06)_85%,rgba(10,13,27,0)_100%)] lg:bg-[linear-gradient(to_top_right,rgba(10,13,27,0.98)_0%,rgba(10,13,27,0.95)_15%,rgba(10,13,27,0.88)_30%,rgba(10,13,27,0.78)_42%,rgba(10,13,27,0.64)_52%,rgba(10,13,27,0.46)_62%,rgba(10,13,27,0.28)_72%,rgba(10,13,27,0.14)_82%,rgba(10,13,27,0.05)_92%,rgba(10,13,27,0)_100%)]"
      />
      {/* Fade behind the transparent header. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,13,27,0.72)_0%,rgba(10,13,27,0.5)_12%,rgba(10,13,27,0.22)_25%,rgba(10,13,27,0)_38%)]"
      />
      <Container className="relative z-10 pt-120 pb-64 xl:pt-168 xl:pb-80">
        <div className="flex flex-col gap-8 lg:max-w-560 xl:max-w-760">
          <Reveal as="div" delay={0}>
            <SectionEyebrow label={eyebrow} tone="dark" />
          </Reveal>
          <TextReveal delay={HERO_HEADING_DELAY_MS}>
            <Heading level={1} size="h2" className="text-pretty text-white">
              {heading}
            </Heading>
          </TextReveal>
        </div>
      </Container>
    </section>
  );
}
