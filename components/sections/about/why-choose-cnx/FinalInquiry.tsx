import { getTranslations } from "next-intl/server";
import Image from "@/components/ui/Picture";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import { BODY_TEXT } from "@/components/ui/RichText";
import AboutButtons from "@/components/sections/about/why-choose-cnx/AboutButtons";
import { BODY_DELAY_MS, CTA_DELAY_MS } from "@/lib/motion/timing";
import { cn } from "@/lib/utils";

/**
 * About Us → closing call to action: the site-wide CTA band with an extra lead
 * line. The gradient ends in the footer's colour so the two run together.
 */
export default async function FinalInquiry() {
  const t = await getTranslations("about.whyChooseCnx.cta");

  return (
    <section
      aria-label={t("heading").replace(/\n/g, " ")}
      className="relative flex min-h-760 w-full flex-col items-center justify-end overflow-hidden bg-neutral-1 pt-288 pb-48 md:pt-200 md:pb-64"
    >
      <Reveal variant="scale" as="div" className="absolute inset-0">
        <Image src={t("image")} alt="" aria-hidden="true" fill sizes="(min-width: 1024px) 100vw, 180vw" className="object-cover" />
      </Reveal>
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,13,27,0)_10%,rgba(10,13,27,0.8)_55%,#0a0d1b_100%)]" />

      <Container className="relative flex flex-col items-center gap-40">
        <div className="flex flex-col items-center gap-24 text-center">
          <TextReveal className="flex flex-col items-center">
            <Heading level={2} size="h2" className="max-w-680 text-pretty text-white">
              {t("heading")}
            </Heading>
          </TextReveal>
          <Reveal as="div" delay={BODY_DELAY_MS} className="flex flex-col items-center gap-12">
            <p className="max-w-720 text-pretty text-[16px] font-medium leading-[25px] tracking-[-0.5px] text-white md:text-[18px] md:leading-[28px]">{t("lead")}</p>
            <p className={cn(BODY_TEXT, "max-w-700 text-pretty text-neutral-8")}>{t("subtext")}</p>
          </Reveal>
        </div>
        <Reveal as="div" delay={CTA_DELAY_MS} className="w-full">
          <AboutButtons
            size="xl"
            className="gap-16 md:justify-center"
            primary={{ label: t("primaryCta.label"), href: t("primaryCta.href") }}
            secondary={{ label: t("secondaryCta.label"), href: t("secondaryCta.href") }}
          />
        </Reveal>
      </Container>
    </section>
  );
}
