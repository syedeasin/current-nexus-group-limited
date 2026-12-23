import Image from "@/components/ui/Picture";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/motion/ImageReveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import StatsRow from "@/components/sections/home/about-cnx/StatsRow";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";

// Figma body copy: 16/24 Medium, -0.5 tracking, text/body.
const BODY = "text-p3 font-medium tracking-[-0.5px]";

export default async function AboutCnx() {
  const t = await getTranslations("home.about");
  const avatars = entries(t.raw("avatars" as never))
    .map(([, avatar]) => str(avatar, "photo"))
    .filter(Boolean);
  const ctaIcon = t("ctaIcon");

  return (
    <section aria-label={t("heading")} className="w-full bg-surface-2">
      {/* Figma "Section / About": 64px vertical padding up to 1024, 80px from 1280; 60px to the stats. */}
      <Container className="flex flex-col gap-60 py-64 xl:py-80">
        {/* Stacked with 48px between copy and image below 1024; side by side from 1024
            with a 48 / 64 / 80px gap at 1024 / 1280 / 1440+. */}
        <div className="flex flex-col gap-48 lg:flex-row lg:items-start lg:gap-48 xl:gap-64 min-[90rem]:gap-80">
          {/* Left column */}
          {/* The 1280 frame shows 16px between the copy and the button, 40px elsewhere. */}
          <div className="flex w-full min-w-0 flex-col gap-40 lg:flex-1 xl:max-[90rem]:gap-16">
            <div className="flex flex-col gap-16">
              <div className="flex flex-col gap-8">
                <Reveal as="div" delay={cascade(0)}>
                  <SectionEyebrow label={t("eyebrow")} />
                </Reveal>
                <TextReveal delay={cascade(1)}>
                  {/* The page h1 (launch SEO sheet, H00), styled as the Figma H2: 28/36/-1.5 mobile, 40/48/-2.2 at 768 and 1024, 48/56/-2.5 from 1280. */}
                  <Heading
                    level={1}
                    size="h2"
                    className="text-[28px] leading-[36px] tracking-[-1.5px] md:text-[40px] md:leading-[48px] md:tracking-[-2.2px] xl:text-[48px] xl:leading-[56px] xl:tracking-[-2.5px]"
                  >
                    {t("heading")}
                  </Heading>
                </TextReveal>
              </div>
              <div className="flex flex-col gap-12">
                <Reveal as="div" delay={cascade(2)}>
                  <p className={cn(BODY, "text-neutral-3 lg:max-w-[565px]")}>{t("paragraph1")}</p>
                </Reveal>
                <Reveal as="div" delay={cascade(3)}>
                  {/* Figma 1280 frame sets this paragraph 487px wide. */}
                  <p className={cn(BODY, "text-neutral-3 lg:max-w-[565px] xl:max-[1439px]:max-w-[487px]")}>
                    {t("paragraph2")}
                  </p>
                </Reveal>
              </div>
            </div>
            <Reveal as="div" delay={cascade(4)}>
              {/* Figma Button / Primary L: 60px tall, 32px sides, 18 Semibold -0.5, 20px arrow-right. */}
              <Button href={t("ctaHref")} size="xl" className="w-fit tracking-[-0.5px]">
                {t("cta")}
                {ctaIcon && (
                  <Image src={ctaIcon} alt="" aria-hidden width={BUTTON_ICON_SIZE} height={BUTTON_ICON_SIZE} />
                )}
              </Button>
            </Reveal>
          </div>

          {/* Right column: 47.75% of the row from 1024 (630 / 573 / 515 / 428 in the 1320 / 1200 / 1080 / 896 frames). */}
          <div className="relative w-full min-w-0 lg:w-[47.75%] lg:shrink-0">
            {/* Figma: 300px tall on mobile, 4:3 at 768 (640x480), 630:476 from 1024. */}
            <div className="relative h-300 w-full overflow-hidden rounded-16 md:aspect-[4/3] md:h-auto lg:aspect-[630/476]">
              <ImageReveal className="absolute inset-0">
                <Image
                  src={t("image")}
                  alt={t("imageAlt")}
                  fill
                  sizes="(min-width: 1024px) 630px, (min-width: 768px) 640px, 100vw"
                  className="object-cover"
                />
              </ImageReveal>
              <div className="about-cnx-scrim pointer-events-none absolute inset-0" />
              {/* Figma inset: 20 / 20 on mobile, 24 left / 40 bottom at 768, 40 / 40 from 1024. */}
              <Reveal
                variant="fade"
                delay={200}
                as="div"
                className="absolute bottom-20 left-20 flex w-[306px] max-w-[calc(100%-40px)] flex-col gap-12 md:bottom-40 md:left-24 lg:left-40"
              >
                <div className="flex items-center" aria-hidden="true">
                  {avatars.map((src, index) => (
                    <Reveal
                      key={`${src}-${index}`}
                      variant="fade"
                      delay={60 * index}
                      as="div"
                      className={cn(
                        "relative size-40 shrink-0 overflow-hidden rounded-full bg-white shadow-[0_0_0_1.5px_white]",
                        index > 0 && "-ml-12"
                      )}
                    >
                      <Image src={src} alt="" fill sizes="40px" className="object-cover" />
                    </Reveal>
                  ))}
                </div>
                <p className={cn(BODY, "text-white")}>
                  {t.rich("trustCard", {
                    strong: (chunks) => <span className="font-medium">{chunks}</span>,
                  })}
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        <StatsRow />
      </Container>
    </section>
  );
}
