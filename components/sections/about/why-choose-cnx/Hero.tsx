import { getTranslations } from "next-intl/server";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import DotEyebrow from "@/components/ui/DotEyebrow";
import AboutButtons from "@/components/sections/about/why-choose-cnx/AboutButtons";
import { cascade } from "@/lib/motion/timing";
import { HERO_HEADER_OFFSET } from "@/src/layout/headerOffset";
import { cn } from "@/lib/utils";

/**
 * About Us banner (Figma part 07): a sunset photo band that fades into the dark
 * page colour with the title on it, then the intro and "Our promise" list below.
 */
export default async function WhyChooseCnxHero() {
  const t = await getTranslations("about.whyChooseCnx.hero");
  // "One partner. Flexible sourcing. Connected energy solutions." → three lines.
  const promises = t("tagline")
    .split(".")
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <section
      aria-label={t("heading")}
      data-hero-sentinel
      className={cn("w-full bg-neutral-1", HERO_HEADER_OFFSET)}
    >
      <div className="relative flex min-h-420 flex-col justify-end overflow-hidden md:min-h-460 lg:min-h-480 xl:min-h-540 min-[90rem]:min-h-560 min-[100rem]:min-h-580">
        <Image src={t("backgroundImage")} alt="" aria-hidden="true" fill priority sizes="100vw" className="object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,13,27,0.85)_0%,rgba(10,13,27,0.55)_18%,rgba(10,13,27,0)_40%),linear-gradient(180deg,rgba(10,13,27,0.2)_0%,rgba(10,13,27,0.35)_60%,#0a0d1b_100%)]"
        />
        <Container className="relative pt-120 pb-32 md:pb-48">
          <div className="flex flex-col gap-24 min-[100rem]:mx-auto min-[100rem]:max-w-1200">
            <Reveal as="div" delay={cascade(0)}>
              <DotEyebrow label={t("eyebrow")} tone="pale" />
            </Reveal>
            <TextReveal delay={cascade(1)}>
              <Heading
                level={1}
                size="h2"
                className="max-w-1000 text-pretty text-white max-md:text-[34px] max-md:leading-[40px] max-md:tracking-[-1.6px] md:text-[44px] md:leading-[52px] lg:max-w-720 lg:text-[48px] lg:leading-[56px] lg:tracking-[-2.4px] xl:max-w-1000 xl:text-[56px] xl:leading-[64px] xl:tracking-[-3px] min-[90rem]:text-[72px] min-[90rem]:leading-[82px] min-[90rem]:tracking-[-3.6px]"
              >
                {t("heading")}
              </Heading>
            </TextReveal>
          </div>
        </Container>
      </div>

      <Container className="pt-24 pb-56 md:pt-40 md:pb-72 xl:pb-88 min-[100rem]:pb-110">
        <div className="grid gap-40 lg:grid-cols-[minmax(0,500fr)_minmax(0,340fr)] lg:gap-56 xl:grid-cols-[minmax(0,620fr)_minmax(0,364fr)] xl:gap-96 min-[100rem]:mx-auto min-[100rem]:max-w-1200 min-[100rem]:grid-cols-[640px_440px] min-[100rem]:gap-120">
          <div className="flex flex-col gap-32">
            <Reveal as="div" delay={cascade(2)}>
              <p className="text-pretty text-[16px] leading-[22px] tracking-[-0.3px] text-neutral-9 md:text-[17px] md:leading-[24px] lg:text-[18px] lg:leading-[25px] min-[90rem]:text-[20px] min-[90rem]:leading-[28px]">
                {t("subtext")}
              </p>
            </Reveal>
            <Reveal as="div" delay={cascade(3)}>
              <AboutButtons
                primary={{ label: t("cta"), href: t("ctaHref") }}
                secondary={{ label: t("secondaryCta"), href: t("secondaryCtaHref") }}
              />
            </Reveal>
          </div>

          {promises.length > 0 ? (
            <Reveal as="div" delay={cascade(4)}>
              <DotEyebrow label={t("taglineLabel")} tone="muted" />
              <ol className="mt-12 border-t border-white">
                {promises.map((promise, index) => (
                  <li key={promise} className="flex items-center gap-20 border-b border-white py-20">
                    <span aria-hidden="true" className="w-20 shrink-0 text-[14px] font-semibold leading-[22px] text-secondary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[16px] font-medium leading-[22px] tracking-[-0.4px] text-white md:text-[17px] md:leading-[24px] lg:text-[18px] min-[90rem]:text-[20px] min-[90rem]:leading-[28px]">
                      {promise}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
