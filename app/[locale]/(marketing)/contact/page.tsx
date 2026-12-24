import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Building2, Clock3, Factory, Mail, MapPin, Phone } from "lucide-react";
import PageBanner from "@/components/sections/shared/PageBanner";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import DotEyebrow from "@/components/ui/DotEyebrow";
import { SECTION_PADDING } from "@/components/sections/shared/SectionHeader";
import { ABOUT_COLUMN } from "@/components/sections/about/why-choose-cnx/AboutHeader";
import OrganizationJsonLd from "@/components/sections/shared/OrganizationJsonLd";
import ContactForm from "@/components/sections/contact/ContactForm";
import { launchMetadata, pageTitle } from "@/lib/seo";
import { assertPageVisible } from "@/lib/page-visibility";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return launchMetadata({ title: pageTitle(t("meta.title")), description: t("meta.description") }, locale, "/contact", t("banner.image"));
}

export default async function ContactPage() {
  await assertPageVisible("/contact");
  const [t, footer] = await Promise.all([getTranslations("contact"), getTranslations("footer")]);

  // Office, email and phone are the site-wide contact details edited in
  // Pages → Footer → Contact info, so the footer and this page never disagree.
  const footerValue = (key: string) => (footer.has(`contact.${key}` as never) ? footer(`contact.${key}` as never) : "");
  const location = footerValue("location");
  const email = footerValue("email");
  const phone = footerValue("phone");

  // Factory + office addresses (revision 1022), edited in Pages → Contact →
  // Addresses. Without any, the single footer location is shown instead.
  const offices = entries(t.raw("offices" as never))
    .map(([id, office]) => ({
      id,
      label: str(office, "label"),
      name: str(office, "name"),
      address: str(office, "address"),
    }))
    .filter((office) => office.name || office.address);

  type Detail = { icon: typeof MapPin; label: string; value: string; note?: string; href?: string };
  const details = [
    ...(offices.length > 0
      ? offices.map((office, index): Detail => ({
          icon: index === 0 && /factory/i.test(office.label) ? Factory : offices.length > 1 ? Building2 : MapPin,
          label: office.label,
          value: office.name || office.address,
          note: office.name ? office.address : undefined,
        }))
      : [location && { icon: MapPin, label: t("details.locationLabel"), value: location }]),
    email && { icon: Mail, label: t("details.emailLabel"), value: email, href: `mailto:${email}` },
    phone && { icon: Phone, label: t("details.phoneLabel"), value: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
  ].filter((d): d is Detail => Boolean(d));

  return (
    <>
      <OrganizationJsonLd />
      <PageBanner
        eyebrowLabel={t("banner.eyebrow")}
        heading={t("banner.heading")}
        description={t("banner.description") || undefined}
        image={{ src: t("banner.image") }}
        containerClassName="min-h-596 justify-end pt-120 pb-168 xl:min-h-460 xl:pb-120"
      />

      <section aria-labelledby="contact-intro-heading" className="w-full bg-white">
        <Container className={SECTION_PADDING}>
          <div className={cn("grid gap-56 lg:grid-cols-[minmax(0,352fr)_minmax(0,496fr)] lg:gap-48 xl:grid-cols-[minmax(0,420fr)_minmax(0,596fr)] xl:gap-64 min-[100rem]:grid-cols-[480px_640px] min-[100rem]:gap-80", ABOUT_COLUMN)}>
            <div className="flex flex-col">
              <div className="flex flex-col gap-16">
                <Reveal as="div" delay={cascade(0)}>
                  <DotEyebrow label={t("intro.eyebrow")} />
                </Reveal>
                <TextReveal delay={cascade(1)}>
                  <Heading
                    level={2}
                    size="h2"
                    className="text-pretty text-neutral-1 max-md:text-[32px] max-md:leading-[36px] md:text-[40px] md:leading-[46px] lg:max-xl:text-[36px] lg:max-xl:leading-[41px] xl:text-[40px] xl:leading-[46px] min-[90rem]:text-[44px] min-[90rem]:leading-[50px]"
                  >
                    <span id="contact-intro-heading">{t("intro.heading")}</span>
                  </Heading>
                </TextReveal>
                <Reveal as="div" delay={cascade(2)}>
                  <p className="text-pretty text-[16px] leading-[26px] tracking-[-0.3px] text-neutral-4 md:text-[17px] md:leading-[27px]">{t("intro.description")}</p>
                </Reveal>
              </div>

              {details.length > 0 ? (
                <Reveal as="div" delay={cascade(3)} className="mt-32">
                  <ul className="divide-y divide-neutral-10 rounded-20 border border-neutral-10 bg-surface-2">
                    {details.map((detail) => (
                      <li key={detail.label} className="flex gap-16 p-20 md:px-24">
                        <span aria-hidden="true" className="flex size-44 shrink-0 items-center justify-center rounded-full border border-neutral-10 bg-white text-neutral-1">
                          <detail.icon size={20} strokeWidth={1.5} />
                        </span>
                        <div className="flex min-w-0 flex-col gap-4">
                          <span className="text-[13px] uppercase leading-[21px] tracking-[0.4px] text-neutral-5">{detail.label}</span>
                          {detail.href ? (
                            <a
                              href={detail.href}
                              className="rounded-4 text-[17px] font-semibold leading-[27px] tracking-[-0.5px] text-neutral-1 transition-colors duration-150 wrap-anywhere hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                            >
                              {detail.value}
                            </a>
                          ) : (
                            <span className="text-[17px] font-semibold leading-[27px] tracking-[-0.5px] text-neutral-1">{detail.value}</span>
                          )}
                          {detail.note ? <span className="text-pretty text-[14px] leading-[22px] tracking-[-0.2px] text-neutral-4">{detail.note}</span> : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}

              <p className="mt-32 flex items-start gap-8 text-[14px] leading-[22px] tracking-[-0.2px] text-neutral-5">
                <Clock3 size={16} strokeWidth={1.5} aria-hidden="true" className="mt-3 shrink-0" />
                {t("details.responseNote")}
              </p>
            </div>

            <Reveal as="div" delay={cascade(2)} className="relative self-start">
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
