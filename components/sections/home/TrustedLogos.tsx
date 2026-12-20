import { getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import LogoTicker from "@/components/sections/home/trusted-logos/LogoTicker";
import { entries, num, str } from "@/lib/page-content/read";

export default async function TrustedLogos() {
  const t = await getTranslations("home.trustedLogos");

  const logos = entries(t.raw("logos" as never))
    .map(([, logo]) => ({ name: str(logo, "name"), image: str(logo, "logo"), width: num(logo, "width", 120) }))
    .filter((logo) => logo.image);

  return (
    <section aria-label={t("title")} className="trusted-logos-section w-full bg-surface-2">
      <Container className="flex flex-col items-center gap-32">
        <Reveal as="div" className="w-full">
          {/* Figma H4: 20/28/-0.8 mobile, 22/30/-1.2 at 768, 24/32/-1.3 from 1024. */}
          <p className="w-full text-center text-[20px] font-semibold leading-[28px] tracking-[-0.8px] text-neutral-3 md:text-[22px] md:leading-[30px] md:tracking-[-1.2px] lg:text-[24px] lg:leading-[32px] lg:tracking-[-1.3px]">
            {t("title")}
          </p>
        </Reveal>
        <LogoTicker logos={logos} />
      </Container>
    </section>
  );
}
