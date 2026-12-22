import { getTranslations } from "next-intl/server";
import { Grid2x2, Mail, PlugZap, SearchCheck } from "lucide-react";
import Container from "@/components/layout/Container";
import Button, { BUTTON_ICON_SIZE } from "@/components/ui/Button";
import ArrowLink from "@/components/ui/ArrowLink";
import Reveal from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { cascade, stagger } from "@/lib/motion/timing";
import { siteConfig } from "@/site.config";

const DIGIT = "text-[96px] font-bold leading-none text-primary md:text-[160px] xl:text-[200px] min-[90rem]:text-[220px]";

/**
 * Figma 09 · Utility / 404 Not found: lavender band with the "4 (unplugged 0) 4"
 * mark, heading, two actions and three tip cards. Sits between the site's
 * header and footer (app/[locale]/(marketing)/not-found.tsx).
 */
export default async function NotFoundView() {
  const t = await getTranslations("notFound");
  const tips = [
    { icon: SearchCheck, title: t("tips.address.title"), body: t("tips.address.body") },
    { icon: Grid2x2, title: t("tips.menu.title"), body: t("tips.menu.body") },
  ];

  return (
    <section aria-labelledby="not-found-heading" className="w-full bg-surface-1">
      <Container className="flex min-h-[560px] flex-col items-center gap-32 pt-64 pb-80 text-center md:gap-40 md:pt-96 md:pb-112 xl:min-h-[760px] xl:pt-120 xl:pb-140">
        <Reveal as="div">
          <div className="flex items-center gap-10 md:gap-16 xl:gap-20" aria-hidden="true">
          <span className={DIGIT}>4</span>
          <span className="flex size-[84px] items-center justify-center rounded-full border-[7px] border-dashed border-secondary bg-white md:size-[136px] md:border-[11px] xl:size-[180px] xl:border-[14px]">
            <PlugZap className="size-32 text-primary md:size-48 xl:size-64" strokeWidth={1.75} />
          </span>
          <span className={DIGIT}>4</span>
          </div>
        </Reveal>
        <Reveal as="div" delay={cascade(1)} className="flex flex-col items-center gap-12 md:gap-16">
          <h1
            id="not-found-heading"
            className="text-[36px] font-semibold leading-[44px] tracking-[-1.5px] text-neutral-1 md:text-[48px] md:leading-[56px] md:tracking-[-2px] xl:text-[64px] xl:leading-[72px] xl:tracking-[-1px]"
          >
            {t("heading")}
          </h1>
          <p className="max-w-640 text-pretty text-[16px] font-medium leading-[24px] tracking-[-0.5px] text-neutral-4 md:text-[18px] md:leading-[28px] xl:text-[20px] xl:leading-[32px] xl:tracking-[-0.1px]">
            {t("body")}
          </p>
        </Reveal>
        <Reveal as="div" delay={cascade(2)} className="flex w-full flex-col items-center gap-20 min-[481px]:w-auto min-[481px]:flex-row min-[481px]:gap-32">
          <Button href="/" size="xl" className="w-full whitespace-nowrap min-[481px]:w-fit">
            {t("home")}
            <ArrowRight size={BUTTON_ICON_SIZE} />
          </Button>
          <ArrowLink href="/contact" label={t("contact")} />
        </Reveal>
        <ul className="grid w-full max-w-1100 gap-16 text-left md:grid-cols-3 md:gap-20 xl:gap-24">
          {tips.map((tip, index) => (
            <Reveal key={tip.title} as="li" delay={stagger(index, cascade(3))} className="flex flex-col gap-12 rounded-20 bg-white p-24 xl:p-28">
              <span className="flex size-44 items-center justify-center rounded-12 bg-surface-1">
                <tip.icon className="size-22 text-primary" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2 className="text-[20px] font-semibold leading-[28px] tracking-[-0.1px] text-neutral-1">{tip.title}</h2>
              <p className="text-[14px] font-medium leading-[20px] text-neutral-4">{tip.body}</p>
            </Reveal>
          ))}
          <Reveal as="li" delay={stagger(2, cascade(3))} className="flex flex-col gap-12 rounded-20 bg-white p-24 xl:p-28">
            <span className="flex size-44 items-center justify-center rounded-12 bg-surface-1">
              <Mail className="size-22 text-primary" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h2 className="text-[20px] font-semibold leading-[28px] tracking-[-0.1px] text-neutral-1">{t("tips.team.title")}</h2>
            <p className="text-[14px] font-medium leading-[20px] text-neutral-4">
              {t("tips.team.body")}{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-neutral-1 underline-offset-2 hover:underline focus-visible:underline">
                {siteConfig.contact.email}
              </a>
            </p>
          </Reveal>
        </ul>
      </Container>
    </section>
  );
}
