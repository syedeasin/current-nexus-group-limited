import Image from "@/components/ui/Picture";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/motion/ImageReveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import { ChevronRight } from "@/components/icons/ChevronRight";
import StatsRow from "@/components/sections/home/about-cnx/StatsRow";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";

export default async function AboutCnx() {
  const t = await getTranslations("home.about");
  const avatars = entries(t.raw("avatars" as never))
    .map(([, avatar]) => str(avatar, "photo"))
    .filter(Boolean);

  return (
    <section aria-label={t("heading")} className="w-full bg-surface-2">
      <Container className="flex flex-col gap-60 py-64 xl:py-80">
        <div className="flex flex-col gap-48 lg:grid lg:grid-cols-[610fr_630fr] lg:items-start lg:gap-48 xl:gap-80">
          {/* Left column */}
          <div className="flex w-full min-w-0 flex-col gap-40">
            <div className="flex flex-col gap-16">
              <div className="flex flex-col gap-8">
                <Reveal as="div" delay={cascade(0)}>
                  <SectionEyebrow label={t("eyebrow")} />
                </Reveal>
                <TextReveal delay={cascade(1)}>
                  {/* Figma: 28px on mobile, 40px tablet, 48px desktop. */}
                  <Heading level={2} size="h2" className="text-h3 md:text-h2">
                    {t("heading")}
                  </Heading>
                </TextReveal>
              </div>
              <div className="flex flex-col gap-12">
                <Reveal as="div" delay={cascade(2)}>
                  <Text size="p3" weight="medium" className="max-w-[565px] text-neutral-3">
                    {t("paragraph1")}
                  </Text>
                </Reveal>
                <Reveal as="div" delay={cascade(3)}>
                  <Text size="p3" weight="medium" className="max-w-[565px] text-neutral-3">
                    {t("paragraph2")}
                  </Text>
                </Reveal>
              </div>
            </div>
            <Reveal as="div" delay={cascade(4)}>
              <Button href={t("ctaHref")} size="xl" className="w-fit">
                {t("cta")}
                <ChevronRight size={BUTTON_ICON_SIZE} boxed />
              </Button>
            </Reveal>
          </div>

          {/* Right column */}
          <div className="relative w-full min-w-0">
            {/* Figma: 300px tall on mobile, 4:3 from tablet (640x480 at 768), 630x476 on desktop. */}
            <div className="relative h-300 w-full overflow-hidden rounded-16 md:aspect-[4/3] md:h-auto lg:aspect-[630/476]">
              <ImageReveal className="absolute inset-0">
                <Image
                  src={t("image")}
                  alt={t("imageAlt")}
                  fill
                  sizes="(min-width: 1024px) 630px, 100vw"
                  className="object-cover"
                />
              </ImageReveal>
              <div className="about-cnx-scrim pointer-events-none absolute inset-0" />
              <Reveal
                variant="fade"
                delay={200}
                as="div"
                className="absolute bottom-20 left-20 flex w-[306px] max-w-[calc(100%-40px)] flex-col gap-12 min-[480px]:bottom-24 min-[480px]:left-24 lg:bottom-40 lg:left-40"
              >
                <div className="flex items-center" aria-hidden="true">
                  {avatars.map((src, index) => (
                    <Reveal
                      key={`${src}-${index}`}
                      variant="fade"
                      delay={60 * index}
                      as="div"
                      className={cn(
                        "relative size-40 shrink-0 overflow-hidden rounded-full ring-[1.5px] ring-white",
                        index > 0 && "-ml-12"
                      )}
                    >
                      <Image src={src} alt="" fill sizes="40px" className="object-cover" />
                    </Reveal>
                  ))}
                </div>
                <Text size="p3" weight="medium" className="text-white">
                  {t.rich("trustCard", {
                    strong: (chunks) => <span className="font-medium">{chunks}</span>,
                  })}
                </Text>
              </Reveal>
            </div>
          </div>
        </div>

        <StatsRow />
      </Container>
    </section>
  );
}
