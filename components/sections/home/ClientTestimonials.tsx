import { getLocale, getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Heading from "@/components/ui/Heading";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import ClientStoryCard from "@/components/sections/home/client-story/ClientStoryCard";
import { cascade } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import { getCaseStudyHighlight, type CaseStudyHighlight } from "@/lib/data/news";

const CARD_DELAY_MS = cascade(2);
/** The photo scales in first; its copy follows once that move has settled. */
const CONTENT_BASE_DELAY_MS = CARD_DELAY_MS + 200;
const CONTENT_STEP_MS = 80;

/**
 * Homepage → Client success story (Figma: Section / Client story). Shows a real
 * case study from News → Case Studies (the slug set in Pages → Homepage, else
 * the newest one): its facts and results, with "View case study" opening that
 * case. The quote comes from the Pages copy, else from the case. The other Pages
 * copy (logo, client, location, capacity, results, project photos) fills in what
 * the case does not have; with no case the link is left out. Layout per width: see ClientStoryCard.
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

  // The Pages quote is the edited homepage version, with highlighted phrases. The
  // case's own quote and its author are used together, only when that is empty.
  const pageQuote = t("quote").replace(/^"|"$/g, "").trim();
  const quote = pageQuote || details?.quote || "";
  const attribution = pageQuote ? null : details;
  const clientName = details?.client || t("clientName");
  const location = details?.location || t("location");
  const facts = [
    { label: t("clientLabel"), value: clientName },
    { label: t("locationLabel"), value: location },
    { label: t("capacityLabel"), value: details?.capacity || t("capacity") },
  ].filter((fact) => fact.value);

  const caseStats = (details?.stats ?? []).filter((stat) => stat.value && stat.label);
  const stats = caseStats.length
    ? caseStats.map((stat) => ({ label: stat.label, value: stat.value }))
    : entries(t.raw("stats" as never))
        .map(([, stat]) => ({ label: str(stat, "label"), value: str(stat, "value") }))
        .filter((stat) => stat.value && stat.label);

  const mainPhoto = t("photo") || highlight?.coverImage || "";
  const photos = [
    mainPhoto,
    ...entries(t.raw("gallery" as never)).map(([, photo]) => str(photo, "image")),
  ].filter(Boolean);
  const highlights = t("quoteHighlights")
    .split("|")
    .map((phrase) => phrase.trim())
    .filter(Boolean);

  return (
    <section aria-label={t("heading")} className="w-full bg-surface-2">
      <Container className="flex flex-col gap-48 pt-64 pb-80 lg:pb-96 xl:pt-80 xl:pb-120">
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

        <ClientStoryCard
          photos={photos}
          caption={[details?.client || t("clientWordmark"), location].filter(Boolean).join(", ")}
          quote={quote}
          highlights={highlights}
          author={attribution?.quoteAuthor ?? ""}
          role={attribution?.quoteRole ?? ""}
          clientName={details?.client || t("clientWordmark")}
          logo={t("logo")}
          href={href}
          cta={t("cta")}
          galleryLabel={t("galleryLabel")}
          photoLabels={photos.map((_, index) => t("photoLabel", { index: index + 1 }))}
          facts={facts}
          stats={stats}
          cardDelay={CARD_DELAY_MS}
          contentDelay={CONTENT_BASE_DELAY_MS}
          factsDelay={CONTENT_BASE_DELAY_MS + CONTENT_STEP_MS}
        />
      </Container>
    </section>
  );
}
