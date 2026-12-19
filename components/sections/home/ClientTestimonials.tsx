import Image from "@/components/ui/Picture";
import { getLocale, getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/motion/ImageReveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import { ChevronRight } from "@/components/icons/ChevronRight";
import { Link } from "@/i18n/navigation";
import { cascade } from "@/lib/motion/timing";
import { getCaseStudyHighlight, type CaseStudyHighlight } from "@/lib/data/news";

const CARD_DELAY_MS = cascade(2);
/** The photo scales in first; its copy follows once that move has settled. */
const CONTENT_BASE_DELAY_MS = CARD_DELAY_MS + 200;
const CONTENT_STEP_MS = 80;

/**
 * Homepage → Client success story (Figma: Section / Client story). Shows a real
 * case study from News → Case Studies (the slug set in Pages → Homepage, else
 * the newest one): its quote, facts and results, with "View case study" opening
 * that case. The Pages copy (logo, quote, client, location, capacity) fills in
 * when no case is published yet; with no case the link is left out.
 *
 * Layout: below 1024px the photo card and the facts card stack; from 1024px the
 * facts sit as a glass panel on the right of the photo card.
 */
export default async function ClientTestimonials() {
  const t = await getTranslations("home.testimonials");
  let highlight: CaseStudyHighlight | null = null;
  try {
    highlight = await getCaseStudyHighlight(await getLocale(), t("caseSlug").trim() || undefined);
  } catch (error) {
    console.error("[testimonials] case study lookup failed", error);
  }
  const details = highlight?.details;
  const setHref = t("ctaHref").trim();
  const href = (setHref && setHref !== "/projects" ? setHref : "") || highlight?.href || "";

  const quote = details?.quote || t("quote").replace(/^"|"$/g, "");
  const author = details?.quoteAuthor ?? "";
  const role = details?.quoteRole ?? "";
  const clientName = details?.client || t("clientWordmark");
  const facts = [
    { label: t("clientLabel"), value: details?.client || t("clientName") },
    { label: t("locationLabel"), value: details?.location || t("location") },
    { label: t("capacityLabel"), value: details?.capacity || t("capacity") },
  ].filter((fact) => fact.value);
  const stats = (details?.stats ?? []).filter((stat) => stat.value && stat.label);
  const photo = t("photo") || highlight?.coverImage || "";

  return (
    <section aria-label={t("heading")} className="w-full bg-surface-2">
      <Container className="flex flex-col gap-48 pb-80 pt-64 xl:pb-120 xl:pt-80">
        <div className="flex w-full flex-col items-center gap-8">
          <Reveal as="div" delay={cascade(0)}>
            <SectionEyebrow label={t("eyebrow")} />
          </Reveal>
          <TextReveal delay={cascade(1)}>
            <Heading level={2} size="h2" className="text-center">
              {t("heading")}
            </Heading>
          </TextReveal>
        </div>

        <Reveal
          as="div"
          variant="fade"
          delay={CARD_DELAY_MS}
          className="relative flex w-full flex-col gap-16 min-[480px]:gap-20 lg:block lg:min-h-600"
        >
          {/* Photo card: story sits bottom-left; on desktop it fills the whole frame. */}
          <div className="relative flex min-h-[500px] w-full flex-col justify-end overflow-hidden rounded-16 bg-neutral-1 min-[480px]:min-h-[520px] lg:absolute lg:inset-0 lg:min-h-0">
            {photo && (
              <ImageReveal delay={CARD_DELAY_MS} className="absolute inset-0">
                <Image
                  src={photo}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(min-width: 1280px) 1320px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: "center 45%" }}
                />
              </ImageReveal>
            )}
            {/* Dark behind the copy: bottom-up on phones and tablets, left-to-right on desktop. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,13,27,0)_14.6%,rgba(10,13,27,0.74)_39.6%,rgba(10,13,27,0.9)_58.6%,rgba(10,13,27,0.95)_100%)] lg:bg-[linear-gradient(77.45deg,rgb(10,13,27)_1.4%,rgba(10,13,27,0.84)_43.7%,rgba(10,13,27,0.48)_57.8%,rgba(10,13,27,0.36)_67.2%,rgba(10,13,27,0.24)_76.6%,rgba(10,13,27,0.08)_86%,rgba(10,13,27,0)_95.4%),linear-gradient(180deg,rgba(10,13,27,0.15)_0%,rgba(10,13,27,0)_45%,rgba(10,13,27,0.6)_100%)]"
            />

            <Reveal
              variant="fade"
              delay={CONTENT_BASE_DELAY_MS}
              as="div"
              className="relative flex w-full max-w-[620px] flex-col gap-24 p-20 min-[480px]:p-40 lg:p-48 xl:p-64"
            >
              <div className="flex flex-col gap-24">
                <figure className="m-0 flex flex-col gap-20">
                  <blockquote className="m-0">
                    <p className="text-[18px] font-semibold leading-[26px] tracking-[-0.5px] text-white lg:text-h4">{quote}</p>
                  </blockquote>
                  {(author || role) && (
                    <figcaption className="flex flex-col gap-2">
                      {author && <span className="text-p3 font-semibold text-white">{author}</span>}
                      {role && <span className="text-p4 text-neutral-8">{role}</span>}
                    </figcaption>
                  )}
                </figure>

                <div className="flex items-center justify-between gap-16 border-t border-white pt-16 lg:pt-24">
                  <div className="flex min-w-0 items-center gap-10">
                    {t("logo") ? (
                      <Image src={t("logo")} alt="" aria-hidden="true" width={21} height={20} className="h-20 w-auto shrink-0" />
                    ) : null}
                    <span className="truncate text-p3 font-semibold tracking-[-0.5px] text-white">{clientName}</span>
                  </div>
                  {href ? (
                    <Link
                      href={href}
                      className="inline-flex shrink-0 items-center gap-8 rounded-4 p-4 text-p3 font-semibold tracking-[-0.5px] text-secondary underline underline-offset-4 transition-colors hover:text-secondary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                    >
                      {t("cta")}
                      <ChevronRight size={18} />
                    </Link>
                  ) : null}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Facts and results: solid card below the photo on phones and tablets, glass panel on the right on desktop. */}
          {(facts.length > 0 || stats.length > 0) && (
            <Reveal
              variant="fade"
              delay={CONTENT_BASE_DELAY_MS + CONTENT_STEP_MS}
              as="div"
              className="flex flex-col gap-24 rounded-16 bg-neutral-1 p-20 min-[480px]:p-28 lg:absolute lg:right-64 lg:top-64 lg:w-[320px] lg:rounded-12 lg:border lg:border-white/12 lg:bg-[#0a0d1bd1] lg:p-24 lg:backdrop-blur-[12px]"
            >
              {facts.length > 0 && (
                <dl className="flex flex-col">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-center justify-between gap-16 border-b border-white/12 py-12 last:border-b-0"
                    >
                      <dt className="text-p4 font-medium text-neutral-8">{fact.label}</dt>
                      <dd className="text-p3 font-semibold text-white">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {stats.length > 0 && (
                <dl className="grid grid-cols-1 min-[480px]:grid-cols-3 min-[480px]:gap-24 min-[480px]:border-t min-[480px]:border-white/12 min-[480px]:pt-20 lg:grid-cols-1 lg:gap-0 lg:border-t-0 lg:pt-0">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex flex-col gap-4 border-t border-white/12 py-16 min-[480px]:border-t-0 min-[480px]:py-0 lg:border-t lg:py-16"
                    >
                      <dt className="order-2 text-p4 font-medium text-neutral-9">{stat.label}</dt>
                      <dd className="order-1 text-[24px] font-semibold leading-[32px] tracking-[-1.3px] text-secondary min-[480px]:text-[28px] min-[480px]:leading-[36px] min-[480px]:tracking-[-1.5px]">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </Reveal>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
