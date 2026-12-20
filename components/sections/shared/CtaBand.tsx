import Image from "@/components/ui/Picture";
import { Fragment, type ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { BODY_DELAY_MS, CTA_DELAY_MS } from "@/lib/motion/timing";

interface CtaLink {
  label: string;
  href: string;
}

interface CtaBandProps {
  heading?: string;
  /** Optional — sections that only want the heading can omit this. */
  subtext?: string;
  primaryCta?: CtaLink;
  /** Omit for the default secondary button; pass `null` explicitly for a single-button CTA. */
  secondaryCta?: CtaLink | null;
  /** Replaces the default trailing arrow with a leading icon (e.g. a download icon for a datasheet CTA). */
  primaryIcon?: ReactNode;
  image?: {
    src: string;
    /** Decorative full-bleed background — leave empty unless the photo carries real information. */
    alt?: string;
  };
}


export default async function CtaBand({
  heading,
  subtext,
  primaryCta,
  secondaryCta,
  primaryIcon,
  image,
}: CtaBandProps) {
  const t = await getTranslations("home.cta");

  const resolvedHeading = heading ?? t("heading");
  // A "\n" in the copy is a Figma line break from 768 up; on phones the lines
  // run together and wrap naturally (Figma 375 frame has no forced break).
  const headingLines = resolvedHeading.split("\n");
  const resolvedPrimary = primaryCta ?? { label: t("primaryCta.label"), href: t("primaryCta.href") };
  const resolvedSecondary =
    secondaryCta === undefined
      ? { label: t("secondaryCta.label"), href: t("secondaryCta.href") }
      : secondaryCta;
  const resolvedImage = image ?? { src: t("backgroundImage"), alt: "" };

  return (
    <section
      aria-label={headingLines.join(" ")}
      // Figma Section / CTA: 520 tall at 375, 560 at 768, 600 at 1024, 740 from 1280;
      // content pinned to the bottom with 48 / 64 / 64 / 80 below it.
      className="relative flex min-h-[520px] w-full flex-col items-center justify-end overflow-hidden bg-neutral-1 pt-40 pb-48 md:min-h-[560px] md:pb-64 lg:min-h-[600px] xl:min-h-[740px] xl:pb-80"
    >
      <Reveal variant="scale" as="div" className="absolute inset-0">
        <Image
          src={resolvedImage.src}
          alt={resolvedImage.alt ?? ""}
          aria-hidden={resolvedImage.alt ? undefined : "true"}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </Reveal>
      {/* Figma "Overlay" (node 419:1308): transparent → 86% → solid #0A0D1B. The
          end-stop equals Footer's bg-neutral-1, so the seam disappears. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,13,27,0) 15.444%, rgba(10,13,27,0.86) 72.236%, #0a0d1b 100%)",
        }}
      />
      <Container className="relative flex flex-col items-center gap-32">
        <div className="flex flex-col items-center gap-20">
          <TextReveal className="flex flex-col items-center">
            {/* Figma Web/Responsive/H2: 28/36/-1.5, 40/48/-2.2 from 768, 48/56/-2.5 from 1280. */}
            <Heading
              level={2}
              size="h2"
              className="max-w-846 text-center text-white"
            >
              {headingLines.map((line, index) => (
                <Fragment key={index}>
                  {/* Phone-only word space between lines. Drawn as generated content
                      (no text children) because TextReveal drops whitespace-only text. */}
                  {index > 0 ? <span aria-hidden="true" className="before:content-['_'] md:hidden" /> : null}
                  <span className="md:block">{line}</span>
                </Fragment>
              ))}
            </Heading>
          </TextReveal>
          {subtext ? (
            <Reveal as="div" delay={BODY_DELAY_MS}>
              <Text size="p2" className="max-w-736 text-center text-white">
                {subtext}
              </Text>
            </Reveal>
          ) : null}
        </div>
        <Reveal as="div" delay={CTA_DELAY_MS} className="flex w-full flex-col items-center gap-12 min-[481px]:w-auto min-[481px]:flex-row min-[481px]:gap-16">
          {/* Figma Button / Primary L + Button / Secondary L: 60px, 32px padding, 18/24/-0.5 label. */}
          <Button
            href={resolvedPrimary.href}
            size="xl"
            className="w-full tracking-[-0.5px]! min-[481px]:w-auto"
          >
            {primaryIcon ?? null}
            {resolvedPrimary.label}
            {primaryIcon ? null : <ArrowRight size={BUTTON_ICON_SIZE} aria-hidden="true" />}
          </Button>
          {resolvedSecondary ? (
            // Figma Button / Secondary (glass, node 492:1212): white 10% fill, white 45% border.
            <Button
              href={resolvedSecondary.href}
              size="xl"
              variant="secondary"
              className="w-full border-white/45 bg-white/10 tracking-[-0.5px]! backdrop-blur-none hover:bg-white/20 min-[481px]:w-auto"
            >
              {resolvedSecondary.label}
            </Button>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
