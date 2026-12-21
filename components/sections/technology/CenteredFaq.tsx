import { CircleCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import FaqAccordion from "@/components/sections/home/faq/FaqAccordion";
import FaqJsonLd from "@/components/sections/blocks/FaqJsonLd";
import ProjectInquiryCard from "@/components/sections/shared/ProjectInquiryCard";
import SectionHeader, { SECTION_PADDING_TIGHT_TOP } from "@/components/sections/shared/SectionHeader";
import { BODY_TEXT } from "@/components/ui/RichText";
import { cascade, REVEAL_STEP_MS } from "@/lib/motion/timing";
import { entries, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";
import { cn } from "@/lib/utils";

/**
 * Centred FAQ (Figma Template B): intro and check chips, the accordion, then
 * the wide inquiry card. Intro, chips and card use the homepage FAQ copy.
 */
export default async function CenteredFaq({ data }: { data: MessageTree }) {
  const questions = entries(data.items)
    .map(([id, item]) => ({ id, question: str(item, "question"), answer: str(item, "answer") }))
    .filter((item) => item.question && item.answer);
  if (questions.length === 0) return null;
  const t = await getTranslations("home.faq.inquiry");
  const points = entries(t.raw("points" as never))
    .map(([id, point]) => ({ id, text: str(point, "text") }))
    .filter((point) => point.text);

  return (
    <section aria-label={str(data, "heading")} className="w-full bg-white">
      <FaqJsonLd questions={questions} />
      <Container className={cn("flex flex-col items-center gap-64", SECTION_PADDING_TIGHT_TOP)}>
        <div className="flex w-full flex-col items-center gap-20">
          <SectionHeader eyebrow={str(data, "eyebrow")} heading={str(data, "heading")} intro={t("description")} centered introClassName="max-w-720" />
          {points.length > 0 ? (
            <Reveal as="div" delay={cascade(3)} className="w-full">
              <ul className="flex flex-col gap-8 md:flex-row md:flex-wrap md:justify-center md:gap-12">
                {points.map((point) => (
                  <li key={point.id} className={cn(BODY_TEXT, "flex items-center gap-8 rounded-16 bg-surface-2 px-16 py-10 text-neutral-1 md:rounded-full md:py-8 md:pl-12")}>
                    <CircleCheck size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                    {point.text}
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>
        <div className="flex w-full max-w-880 flex-col gap-40 lg:gap-24">
          <FaqAccordion questions={questions} defaultOpenId={questions[0].id} baseDelay={cascade(1)} stepDelay={REVEAL_STEP_MS} staggerCapMs={400} />
          <Reveal as="div" delay={cascade(1)}>
            <ProjectInquiryCard wide ctaHref={str(data, "cardCtaHref") || undefined} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
