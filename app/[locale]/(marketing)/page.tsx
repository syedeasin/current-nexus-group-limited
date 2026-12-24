import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import {
  Hero,
  TrustedLogos,
  AboutCnx,
  EnergyEcosystem,
  PremiumSolutions,
  ApplicationScenes,
  ClientTestimonials,
  WhyChooseShowcase,
  LatestNews,
  Faq,
} from "@/components/sections/home";
import OrganizationJsonLd from "@/components/sections/shared/OrganizationJsonLd";
import CtaBand from "@/components/sections/shared/CtaBand";
import { launchMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getTranslations("home.meta"), getLocale()]);
  return launchMetadata(
    {
      // Absolute: the homepage title is the whole title, not "%s | CNX Energy".
      title: { absolute: t("title") },
      description: t("description"),
    },
    locale,
    "/"
  );
}

export default function Home() {
  return (
    <>
      <OrganizationJsonLd website />
      <Hero />
      <TrustedLogos />
      <AboutCnx />
      <EnergyEcosystem />
      <PremiumSolutions />
      <ApplicationScenes />
      <ClientTestimonials />
      <WhyChooseShowcase />
      <LatestNews />
      <Faq />
      <CtaBand />
    </>
  );
}
